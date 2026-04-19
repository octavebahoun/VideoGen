// front/src/hooks/useRender.ts
import { useState, useRef, useCallback } from "react";
import type { Slide } from "../../../shared/types";
import { RENDERER_URL } from "../config";

const POLL_INTERVAL_MS = 2000;

export type RenderStatus =
  | "idle"
  | "pending"
  | "generating_audio"
  | "rendering"
  | "done"
  | "error";

export interface RenderState {
  status: RenderStatus;
  progress: number;
  message: string;
  error?: string;
  jobId?: string;
}

export function useRender() {
  const [state, setState] = useState<RenderState>({
    status: "idle",
    progress: 0,
    message: "",
  });

  const pollRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const stopPolling = useCallback(() => {
    if (pollRef.current) {
      clearInterval(pollRef.current);
      pollRef.current = null;
    }
  }, []);

  const startRender = useCallback(
    async (slides: Slide[], lang = "fr", format = "16:9") => {
      setState({
        status: "pending",
        progress: 0,
        message: "Envoi du job au renderer...",
      });

      try {
        // 1. Lancer le job
        const res = await fetch(`${RENDERER_URL}/render`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ slides, lang, format }),
        });

        if (!res.ok) {
          const err = await res.json();
          throw new Error(err.error ?? `Erreur ${res.status}`);
        }

        const { jobId } = await res.json();
        setState((s) => ({
          ...s,
          jobId,
          message: "Job créé, génération audio...",
        }));

        // 2. Polling du statut
        pollRef.current = setInterval(async () => {
          try {
            const statusRes = await fetch(`${RENDERER_URL}/status/${jobId}`);
            if (!statusRes.ok) return;

            const data = await statusRes.json();

            setState({
              status: data.status,
              progress: data.progress,
              message: data.message,
              error: data.error,
              jobId,
            });

            if (data.status === "done" || data.status === "error") {
              stopPolling();
            }
          } catch (e) {
            console.warn("[Polling] Erreur réseau:", e);
          }
        }, POLL_INTERVAL_MS);
      } catch (e: unknown) {
        const msg = e instanceof Error ? e.message : "Erreur inconnue";
        setState({ status: "error", progress: 0, message: msg, error: msg });
        stopPolling();
      }
    },
    [stopPolling],
  );

  const downloadVideo = useCallback(async (jobId: string) => {
    const res = await fetch(`${RENDERER_URL}/download/${jobId}`);
    if (!res.ok) throw new Error("Téléchargement échoué");

    const blob = await res.blob();
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `videogen-${jobId.slice(0, 8)}.mp4`;
    a.click();
    URL.revokeObjectURL(url);
  }, []);

  const reset = useCallback(() => {
    stopPolling();
    setState({ status: "idle", progress: 0, message: "" });
  }, [stopPolling]);

  return { state, startRender, downloadVideo, reset };
}
