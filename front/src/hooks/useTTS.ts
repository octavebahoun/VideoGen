// src/hooks/useTTS.ts
import { useState, useRef, useCallback } from "react";
import { FLASK_BASE_URL } from "../config";

export function useTTS(lang: string) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const blobUrlRef = useRef<string | null>(null);

  const speak = useCallback(
    async (text: string | undefined): Promise<void> => {
      if (!text?.trim()) return;
      setLoading(true);
      setError(null);

      // Arrêter l'audio précédent
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
      if (blobUrlRef.current) {
        URL.revokeObjectURL(blobUrlRef.current);
        blobUrlRef.current = null;
      }

      try {
        const res = await fetch(`${FLASK_BASE_URL}/tts`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ text, lang }),
        });

        if (!res.ok) throw new Error(`TTS error ${res.status}`);

        const blob = await res.blob();
        const url = URL.createObjectURL(blob);
        blobUrlRef.current = url;

        const audio = new Audio(url);
        audioRef.current = audio;
        await audio.play();
      } catch (e: unknown) {
        const msg = e instanceof Error ? e.message : "Erreur TTS";
        setError(msg);
      } finally {
        setLoading(false);
      }
    },
    [lang],
  );

  const stop = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
  }, []);

  const download = useCallback(
    async (text: string, filename = "narration.mp3") => {
      try {
        const res = await fetch(`${FLASK_BASE_URL}/tts`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ text, lang }),
        });
        if (!res.ok) throw new Error(`TTS error ${res.status}`);
        const blob = await res.blob();
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = filename;
        a.click();
        URL.revokeObjectURL(url);
      } catch (e: unknown) {
        const msg = e instanceof Error ? e.message : "Erreur download TTS";
        setError(msg);
      }
    },
    [lang],
  );

  return { speak, stop, download, loading, error };
}
