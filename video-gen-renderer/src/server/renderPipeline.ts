// src/server/renderPipeline.ts
// Pipeline complet :
// 1. Générer les fichiers audio (gTTS via Flask)
// 2. Lancer Remotion renderMedia()
// 3. Mettre à jour le job au fur et à mesure

import fs from "fs";
import path from "path";
import os from "os";
import { bundle } from "@remotion/bundler";
import { renderMedia, selectComposition } from "@remotion/renderer";
import type { Slide } from "../../../shared/types";
import { FPS, WIDTH, HEIGHT, SLIDE_DURATION_FRAMES } from "../design";
import { jobStore } from "./jobStore";
import { generateAudioFiles } from "./audioGenerator";

const OUTPUT_DIR = path.join(os.tmpdir(), "videogen-outputs");
fs.mkdirSync(OUTPUT_DIR, { recursive: true });

export async function runRenderPipeline(
  jobId: string,
  slides: Slide[],
  lang: string = "fr",
  format: "16:9" | "9:16" = "16:9",
): Promise<void> {
  const jobDir = path.join(os.tmpdir(), `videogen-job-${jobId}`);
  fs.mkdirSync(jobDir, { recursive: true });

  try {
    // ── Étape 1 : Génération audio ──────────────────────────────────
    jobStore.update(jobId, {
      status: "generating_audio",
      progress: 5,
      message: `Génération de la narration audio (${slides.length} slides)...`,
    });

    const slidesWithAudio = await generateAudioFiles(slides, jobDir, lang);

    jobStore.update(jobId, {
      progress: 25,
      message: "Audio généré. Démarrage du rendu vidéo...",
    });

    // ── Étape 2 : Bundle Remotion ───────────────────────────────────
    jobStore.update(jobId, {
      status: "rendering",
      progress: 30,
      message: "Bundling Remotion...",
    });

    // Chemin vers le point d'entrée Remotion
    const entryPoint = path.resolve(__dirname, "../Root.tsx");

    const bundleLocation = await bundle({
      entryPoint,
      // Webpack config optionnelle
      webpackOverride: (config: object) => config,
    });

    jobStore.update(jobId, {
      progress: 45,
      message: "Bundle prêt. Rendu des frames...",
    });

    // ── Étape 3 : Sélectionner la composition ───────────────────────
    const composition = await selectComposition({
      serveUrl: bundleLocation,
      id: "VideoGen",
      inputProps: { slides: slidesWithAudio, format },
    });

    // ── Étape 4 : Render ────────────────────────────────────────────
    const outputPath = path.join(OUTPUT_DIR, `${jobId}.mp4`);

    await renderMedia({
      composition,
      serveUrl: bundleLocation,
      codec: "h264",
      outputLocation: outputPath,
      inputProps: { slides: slidesWithAudio, format },
      browserExecutable:
        process.env.PUPPETEER_EXECUTABLE_PATH || "/usr/bin/google-chrome",
      onProgress: ({ progress }) => {
        const pct = Math.round(45 + progress * 50);
        jobStore.update(jobId, {
          progress: pct,
          message: `Rendu en cours... ${Math.round(progress * 100)}%`,
        });
      },
    });

    // ── Étape 5 : Succès ────────────────────────────────────────────
    jobStore.update(jobId, {
      status: "done",
      progress: 100,
      message: "Vidéo prête !",
      outputPath,
    });

    // Nettoyage du dossier temporaire du job (garder le .mp4)
    fs.rmSync(jobDir, { recursive: true, force: true });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err);
    console.error(`[Render ${jobId}] Erreur:`, msg);
    jobStore.update(jobId, {
      status: "error",
      progress: 0,
      message: "Erreur durant le rendu.",
      error: msg,
    });
    // Nettoyage
    fs.rmSync(jobDir, { recursive: true, force: true });
  }
}
