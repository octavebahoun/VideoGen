// src/config.ts
export const OPENROUTER_MODELS = [
  {
    id: "nvidia/nemotron-3-super-120b-a12b:free",
    label: "Nvidia Nemotron 120B",
  },
  { id: "meta-llama/llama-3.3-70b-instruct", label: "Llama 3.3 70B" },
  {
    id: "cognitivecomputations/dolphin-mistral-24b-venice-edition:free",
    label: "Dolphin Mistral 24B",
  },
  { id: "qwen/qwen3-next-80b-a3b-instruct:free", label: "Qwen3 80B" },
  { id: "z-ai/glm-4.5-air:free", label: "GLM-4.5 Air" },
] as const;

export const GROQ_MODELS = [
  { id: "mixtral-8x7b-32768", label: "Mixtral 8x7B" },
  { id: "llama2-70b-4096", label: "Llama 2 70B" },
  { id: "llama-3.1-70b-versatile", label: "Llama 3.1 70B" },
  { id: "llama-3.1-405b-reasoning", label: "Llama 3.1 405B" },
  { id: "llama-3.3-70b-versatile", label: "Llama 3.3 70B" },
] as const;

export const TTS_LANGUAGES = [
  { id: "fr", label: "Français" },
  { id: "en", label: "English" },
  { id: "es", label: "Español" },
  { id: "de", label: "Deutsch" },
  { id: "it", label: "Italiano" },
] as const;

export const DEFAULT_PROVIDER = "openrouter" as const;
export const DEFAULT_MODEL = OPENROUTER_MODELS[0].id;
export const DEFAULT_GROQ_MODEL = GROQ_MODELS[0].id;
export const TTS_LANG = "fr";

// URLs injectées via variables d'environnement Vite (fallback sur localhost)
export const FLASK_BASE_URL =
  import.meta.env.VITE_FLASK_BASE_URL ?? "http://localhost:5000";
export const RENDERER_URL =
  import.meta.env.VITE_RENDERER_URL ?? "http://localhost:3001";

export const SLIDE_DURATION_MS = 10000;
