export type ShareCategory =
  | "cosmic"
  | "garden"
  | "letter"
  | "memory"
  | "dreams"
  | "finale";

export type ExportScale = 2 | 3;

export type AdaptiveLayoutMode = "short-centered" | "balanced" | "editorial-long";

export interface SharePayload {
  /** Stable unique identifier resolvable at /share/[shareId] */
  shareId: string;
  /** Optional explicit category; auto-detected from sourceScene/worldSlug if omitted */
  category?: ShareCategory;
  /** Source scene or world identifier */
  sourceScene: string;
  worldSlug?: string;
  experienceId?: string;
  eyebrow?: string;
  title: string;
  body: string;
  closing?: string;
  /** Original image path (preserved accurately for memory exports) */
  imageSrc?: string;
  imageAlt?: string;
  /** Privacy safeguard: unpublished private memories cannot generate public links unless explicitly authorized */
  isPrivateMemory?: boolean;
  /** Optional return link into the source world/experience */
  sourceRoute?: string;
}

export interface ImageTemplateDefinition {
  id: string;
  category: ShareCategory;
  nameAr: string;
  variantLabelAr: string;
  exportWidth: number;
  minHeight: number;
  backgroundCss: string;
  accentColor: string;
  accentSoftColor: string;
  secondaryColor: string;
  textColor: string;
  mutedTextColor: string;
  borderColor: string;
  isLightStationery?: boolean;
}

export interface ResolvedShareDesign {
  category: ShareCategory;
  categoryLabelAr: string;
  template: ImageTemplateDefinition;
  availableTemplates: ImageTemplateDefinition[];
  layoutMode: AdaptiveLayoutMode;
  computedMinHeight: number;
  titleSizeClass: string;
  bodySizeClass: string;
}

export interface ActionFeedback {
  status: "idle" | "loading" | "success" | "fallback" | "error";
  message: string;
}
