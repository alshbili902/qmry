export type ExperienceEngineType =
  | "envelope-letter"
  | "moon-revelation"
  | "constellation-puzzle"
  | "blooming-garden"
  | "mysterious-door"
  | "memory-frame"
  | "romantic-quiz"
  | "surprise-gift"
  | "poem-studio"
  | "future-letter"
  | "interactive-sky"
  | "music-room"
  | "poetic-timeline"
  | "secret-vault"
  | "story-library"
  | "wish-lantern"
  | "love-reason-card"
  | "romantic-game"
  | "question-mirror"
  | "eternal-finale";

export interface WorldVisualTheme {
  backdropGradient: string;
  accent: string;
  accentSoft: string;
  secondary: string;
  border: string;
  surface: string;
  backdropAsset?: string;
}

export interface WorldDefinition {
  index: number; // 1..20
  id: string; // e.g. "w01"
  slug: string;
  arabicNumber: string;
  nameAr: string;
  nameEn: string;
  taglineAr: string;
  descriptionAr: string;
  subcategories: [string, string, string, string, string];
  primaryEngine: ExperienceEngineType;
  secondaryEngines: ExperienceEngineType[];
  theme: WorldVisualTheme;
  experienceCount: number; // 50
}

export interface ExperienceInteractionData {
  promptAr: string;
  revealLabelAr: string;
  hiddenMessageAr: string;
  /** Used by quiz / story-library / question-mirror / dual choices */
  options?: {
    label: string;
    response: string;
    moodTag: string;
  }[];
  /** Used by blooming-garden / secret-vault / poetic-timeline */
  items?: {
    title: string;
    detail: string;
  }[];
  /** Used by poem-studio */
  stanzaChoices?: {
    opening: string[];
    middle: string[];
    closing: string[];
  };
  /** Used by music-room */
  notesHz?: number[];
  /** Used by romantic-game */
  gameVariant?: "star-catch" | "moon-memory" | "verse-complete";
  gameVerse?: {
    before: string;
    missing: string;
    distractors: string[];
    after: string;
  };
  /** Used by future-letter */
  futureEraLabel?: string;
  /** Used by love-reason-card */
  reasonNumber?: number;
  /** Deterministic ornament seed for SVG art */
  seed: number;
}

export interface ExperienceDefinition {
  /** Global sequential index 1..1000 */
  globalNumber: number;
  /** Unique route ID, e.g. "w01-e01" .. "w20-e50" */
  id: string;
  route: string; // "/experience/w01-e01"
  worldId: string;
  worldSlug: string;
  worldNameAr: string;
  worldIndex: number; // 1..20
  indexInWorld: number; // 1..50
  subcategory: string;
  titleAr: string;
  descriptionAr: string;
  conceptAr: string;
  engine: ExperienceEngineType;
  theme: WorldVisualTheme;
  backgroundAsset: string;
  content: {
    eyebrow: string;
    headline: string;
    subline: string;
    paragraphs: string[];
    closingWhisper: string;
  };
  interaction: ExperienceInteractionData;
  animation: {
    entrance: "fade-rise" | "iris-soft" | "curtain-calm" | "moon-drift";
    particleMood: "stars" | "petals" | "fireflies" | "gold-dust";
  };
  navigation: {
    prevId: string | null;
    nextId: string | null;
    worldRoute: string;
  };
}
