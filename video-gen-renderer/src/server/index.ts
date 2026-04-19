// src/server/index.ts
// Serveur Express — 4 routes :
//   POST /render         → lance un job de rendu
//   GET  /status/:jobId  → état du job (polling)
//   GET  /download/:jobId → télécharger le .mp4
//   GET  /health         → sanity check

import express from "express";
import cors from "cors";
import fs from "fs";
import path from "path";
import os from "os";
import { v4 as uuidv4 } from "uuid";
import type { Slide } from "../../../shared/types";
import { jobStore } from "./jobStore";
import { runRenderPipeline } from "./renderPipeline";

const app = express();
const PORT = process.env.PORT ?? 3001;

// Servir les dossiers temporaires des jobs (pour l'audio)
app.use("/audio", express.static(os.tmpdir()));

app.use(cors());
app.use(express.json({ limit: "5mb" }));

// ── Nettoyage automatique des vieux jobs (toutes les heures) ─────────
setInterval(() => jobStore.cleanup(), 60 * 60 * 1000);

// ─────────────────────────────────────────────────────────────────────
// POST /render
// Body: { slides: Slide[], lang?: string }
// Response: { jobId: string }
// ─────────────────────────────────────────────────────────────────────
import { z } from "zod";

const BaseSlideSchema = z.object({
  id: z.number().or(z.string()).transform(Number),
  icone: z.string().optional(),
  narration: z.string().optional(),
  couleur: z.enum(["yellow", "blue", "pink", "green"]).optional(),
  audioFile: z.string().optional(),
});

const SlideSchema = z.discriminatedUnion("type", [
  BaseSlideSchema.extend({
    type: z.literal("title"),
    titre: z.string(),
    soustitre: z.string().optional(),
  }),
  BaseSlideSchema.extend({
    type: z.literal("concept"),
    titre: z.string(),
    texte: z.string(),
    highlight: z.string().optional(),
  }),
  BaseSlideSchema.extend({
    type: z.literal("schema"),
    titre: z.string(),
    etapes: z.array(z.string()),
  }),
  BaseSlideSchema.extend({
    type: z.literal("quote"),
    citation: z.string(),
    auteur: z.string().optional(),
  }),
  BaseSlideSchema.extend({
    type: z.literal("list"),
    titre: z.string(),
    items: z.array(z.string()),
  }),
  BaseSlideSchema.extend({
    type: z.literal("recap"),
    titre: z.string(),
    points: z.array(z.string()),
  }),
]);

const RenderBodySchema = z.object({
  slides: z
    .array(SlideSchema)
    .min(1, "slides[] requis et non vide")
    .max(20, "Maximum 20 slides par vidéo"),
  lang: z.string().default("fr"),
  format: z.enum(["16:9", "9:16"]).default("16:9"),
});

app.post("/render", (req, res) => {
  const parseResult = RenderBodySchema.safeParse(req.body);

  if (!parseResult.success) {
    res
      .status(400)
      .json({ error: "Validation Error", details: parseResult.error.format() });
    return;
  }

  const { slides, lang, format } = parseResult.data;

  const jobId = uuidv4();
  jobStore.create(jobId);

  // Lancer le pipeline en arrière-plan (non-bloquant)
  runRenderPipeline(jobId, slides as Slide[], lang, format).catch(
    console.error,
  );

  res.status(202).json({ jobId });
});

// ─────────────────────────────────────────────────────────────────────
// GET /status/:jobId
// Response: { status, progress, message, error? }
// ─────────────────────────────────────────────────────────────────────
app.get("/status/:jobId", (req, res) => {
  const job = jobStore.get(req.params.jobId);

  if (!job) {
    res.status(404).json({ error: "Job introuvable" });
    return;
  }

  res.json({
    jobId: job.id,
    status: job.status,
    progress: job.progress,
    message: job.message,
    error: job.error,
  });
});

// ─────────────────────────────────────────────────────────────────────
// GET /download/:jobId
// Retourne le fichier .mp4 si le job est terminé
// ─────────────────────────────────────────────────────────────────────
app.get("/download/:jobId", (req, res) => {
  const job = jobStore.get(req.params.jobId);

  if (!job) {
    res.status(404).json({ error: "Job introuvable" });
    return;
  }

  if (job.status !== "done" || !job.outputPath) {
    res.status(400).json({
      error: "Vidéo pas encore prête",
      status: job.status,
    });
    return;
  }

  if (!fs.existsSync(job.outputPath)) {
    res.status(404).json({ error: "Fichier vidéo introuvable sur le serveur" });
    return;
  }

  const filename = `videogen-${req.params.jobId.slice(0, 8)}.mp4`;

  res.setHeader("Content-Type", "video/mp4");
  res.setHeader("Content-Disposition", `attachment; filename="${filename}"`);

  const stream = fs.createReadStream(job.outputPath);
  stream.pipe(res);

  // Supprimer le .mp4 après téléchargement (optionnel)
  stream.on("end", () => {
    fs.unlink(job.outputPath!, () => {});
    jobStore.update(job.id, { outputPath: undefined });
  });
});

// ─────────────────────────────────────────────────────────────────────
// GET /health
// ─────────────────────────────────────────────────────────────────────
app.get("/health", (_req, res) => {
  res.json({ status: "ok", version: "2.0.0" });
});

// ─────────────────────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`\n🎬 VideoGen Renderer démarré sur http://localhost:${PORT}`);
  console.log(`   POST /render        → lancer un job`);
  console.log(`   GET  /status/:id    → état du job`);
  console.log(`   GET  /download/:id  → télécharger le .mp4\n`);
});
