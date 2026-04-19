// shared/types.ts
// Types partagés entre le frontend (front/) et le renderer (video-gen-renderer/).
// À importer avec un chemin relatif depuis chaque projet.
// Exemple front: import type { Slide } from '../../shared/types'
// Exemple renderer: import type { Slide } from '../../shared/types'

export type SlideType =
  | "title"
  | "concept"
  | "schema"
  | "quote"
  | "list"
  | "recap";
export type SlideColor = "yellow" | "blue" | "pink" | "green";

export interface BaseSlide {
  id: number;
  type: SlideType;
  icone?: string;
  narration?: string;
  couleur?: SlideColor;
  /** URL HTTP vers le .mp3 gTTS — ajouté côté renderer avant le rendu vidéo */
  audioFile?: string;
  /** Durée calculée dynamiquement selon l'audio (en frames) */
  durationInFrames?: number;
}

export interface TitleSlide extends BaseSlide {
  type: "title";
  titre: string;
  soustitre?: string;
}

export interface ConceptSlide extends BaseSlide {
  type: "concept";
  titre: string;
  texte: string;
  highlight?: string;
}

export interface SchemaSlide extends BaseSlide {
  type: "schema";
  titre: string;
  etapes: string[];
}

export interface QuoteSlide extends BaseSlide {
  type: "quote";
  citation: string;
  auteur?: string;
}

export interface ListSlide extends BaseSlide {
  type: "list";
  titre: string;
  items: string[];
}

export interface RecapSlide extends BaseSlide {
  type: "recap";
  titre: string;
  points: string[];
}

export type Slide =
  | TitleSlide
  | ConceptSlide
  | SchemaSlide
  | QuoteSlide
  | ListSlide
  | RecapSlide;

export type AspectRatio = "16:9" | "9:16";

export interface VideoProps {
  slides: Slide[];
  format?: AspectRatio;
}

export type AIProvider = "openrouter" | "groq";

export interface GenerationConfig {
  aiProvider: AIProvider;
  apiKey: string;
  groqApiKey?: string;
  model: string;
  groqModel?: string;
  ttsLang: string;
  format: AspectRatio;
}
