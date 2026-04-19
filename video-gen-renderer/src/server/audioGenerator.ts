import os from "os";
import fs from "fs";
import path from "path";
import axios from "axios";
import type { Slide } from "../../../shared/types";

const FLASK_URL = process.env.FLASK_URL ?? "http://localhost:5000";
const RENDERER_PORT = process.env.PORT ?? 3001;

export async function generateAudioFiles(
  slides: Slide[],
  jobDir: string,
  lang: string = "fr",
): Promise<Slide[]> {
  // Créer le dossier audio du job
  const audioDir = path.join(jobDir, "audio");
  fs.mkdirSync(audioDir, { recursive: true });

  const slidesWithAudio: Slide[] = [];

  for (const slide of slides) {
    if (!slide.narration?.trim()) {
      slidesWithAudio.push(slide);
      continue;
    }

    const audioFile = path.join(audioDir, `slide-${slide.id}.mp3`);

    try {
      const response = await axios.post(
        `${FLASK_URL}/tts`,
        { text: slide.narration, lang },
        { responseType: "arraybuffer", timeout: 15000 },
      );

      fs.writeFileSync(audioFile, response.data);

      // Retourner une URL HTTP car Remotion/Puppeteer peut avoir des soucis avec file://
      // Le serveur Express sert os.tmpdir() sur /audio
      const relativePath = path.relative(os.tmpdir(), audioFile);
      const audioUrl = `http://localhost:${RENDERER_PORT}/audio/${relativePath}`;

      let durationInFrames = 150; // default 5 seconds
      try {
        const { getAudioDurationInSeconds } = require("@remotion/media-utils");
        const durationSec = await getAudioDurationInSeconds(
          `file://${audioFile}`,
        );
        // On ajoute environ 1 seconde de marge pour que ça respire
        durationInFrames = Math.ceil(durationSec * 30) + 30;
      } catch (err) {
        console.warn(
          `[Audio] Impossible de calculer la durée de slide ${slide.id}:`,
          err,
        );
      }

      slidesWithAudio.push({
        ...slide,
        audioFile: audioUrl,
        durationInFrames,
      });
    } catch (err) {
      console.warn(`[Audio] Échec TTS pour slide ${slide.id}:`, err);
      // Si le TTS échoue, on ajoute 5s par défaut pour pas casser la timeline
      slidesWithAudio.push({
        ...slide,
        durationInFrames: 150,
      });
    }
  }

  return slidesWithAudio;
}
