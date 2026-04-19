// src/hooks/useOpenRouter.ts
import { useState } from "react";
import type { Slide, GenerationConfig } from "../../../shared/types";

import { SYSTEM_PROMPT, generateUserPrompt } from "../prompt";
import { useGroq } from "./useGroq";

export function useOpenRouter() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const groqHook = useGroq();

  const generate = async (
    markdown: string,
    config: GenerationConfig,
  ): Promise<Slide[] | null> => {
    setLoading(true);
    setError(null);

    try {
      // Rediriger vers Groq si c'est le fournisseur sélectionné
      if (config.aiProvider === "groq") {
        const result = await groqHook.generate(markdown, config);
        setError(groqHook.error);
        return result;
      }

      // Sinon, utiliser OpenRouter par défaut
      const res = await fetch("https://openrouter.ai/api/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${config.apiKey}`,
          "HTTP-Referer": window.location.origin,
          "X-Title": "VideoGen",
        },
        body: JSON.stringify({
          model: config.model,
          messages: [
            { role: "system", content: SYSTEM_PROMPT },
            {
              role: "user",
              content: generateUserPrompt(markdown),
            },
          ],
          temperature: 0.3,
          max_tokens: 10000,
        }),
      });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error?.message || `Erreur ${res.status}`);
      }

      const data = await res.json();
      let content = data.choices?.[0]?.message?.content ?? "";

      // Nettoyer les blocs de code Markdown potentiels (```json ... ```)
      content = content
        .replace(/```json/g, "")
        .replace(/```/g, "")
        .trim();

      // Extraire le plus grand tableau JSON trouvé
      const jsonStart = content.indexOf("[");
      const jsonEnd = content.lastIndexOf("]");

      if (jsonStart === -1 || jsonEnd === -1) {
        throw new Error(
          "Le modèle n'a pas retourné un format JSON (tableau [ ]) valide.",
        );
      }

      const jsonString = content.substring(jsonStart, jsonEnd + 1);

      try {
        const slides: Slide[] = JSON.parse(jsonString);
        return slides;
      } catch (parseError) {
        console.error("JSON Parse Error:", parseError, jsonString);
        throw new Error(
          "Le format JSON retourné par l'IA est mal formé. Essayez de simplifier le texte ou de relancer.",
        );
      }
    } catch (e: unknown) {
      const msg = e instanceof Error ? e.message : "Erreur inconnue";
      setError(msg);
      return null;
    } finally {
      setLoading(false);
    }
  };

  return { generate, loading, error };
}
