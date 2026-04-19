// src/hooks/useGroq.ts
import { useState } from "react";
import type { Slide, GenerationConfig } from "../../../shared/types";
import { SYSTEM_PROMPT, generateUserPrompt } from "../prompt";

export function useGroq() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const generate = async (
    markdown: string,
    config: GenerationConfig,
  ): Promise<Slide[] | null> => {
    setLoading(true);
    setError(null);

    try {
      if (!config.groqApiKey) {
        throw new Error("Clé API Groq non configurée");
      }

      const res = await fetch(
        "https://api.groq.com/openai/v1/chat/completions",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${config.groqApiKey}`,
          },
          body: JSON.stringify({
            model: config.groqModel || "mixtral-8x7b-32768",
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
        },
      );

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
