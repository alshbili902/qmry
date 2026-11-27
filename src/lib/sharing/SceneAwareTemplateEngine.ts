import {
  AdaptiveLayoutMode,
  ImageTemplateDefinition,
  ResolvedShareDesign,
  ShareCategory,
  SharePayload,
} from "@/lib/sharing/types";

export const SHARE_CATEGORY_LABELS: Record<ShareCategory, string> = {
  cosmic: "الكون والقمر",
  garden: "حديقة الأحلام",
  letter: "رسالة من القلب",
  memory: "إطار ذكرى",
  dreams: "أحلام وأمنيات",
  finale: "المفاجأة الختامية",
};

export const IMAGE_TEMPLATES: ImageTemplateDefinition[] = [
  // 1. COSMIC & GALAXY
  {
    id: "cosmic-nebula",
    category: "cosmic",
    nameAr: "سديم القمر",
    variantLabelAr: "ليلة كونية",
    exportWidth: 540,
    minHeight: 680,
    backgroundCss:
      "radial-gradient(ellipse 80% 65% at 22% 20%, rgba(74, 48, 128, 0.52) 0%, rgba(14, 20, 48, 0.94) 52%, #050712 100%)",
    accentColor: "#dfc18a",
    accentSoftColor: "#f5e3be",
    secondaryColor: "#a8b8f0",
    textColor: "#f5efe6",
    mutedTextColor: "#c7c0d4",
    borderColor: "rgba(223, 193, 138, 0.34)",
  },
  {
    id: "cosmic-silver-moon",
    category: "cosmic",
    nameAr: "ضياء الفضة",
    variantLabelAr: "قمر فضي",
    exportWidth: 540,
    minHeight: 680,
    backgroundCss:
      "radial-gradient(ellipse 74% 60% at 75% 18%, rgba(84, 96, 138, 0.48) 0%, rgba(11, 16, 36, 0.95) 54%, #050712 100%)",
    accentColor: "#dce2f4",
    accentSoftColor: "#ffffff",
    secondaryColor: "#dfc18a",
    textColor: "#f5efe6",
    mutedTextColor: "#c7c0d4",
    borderColor: "rgba(220, 226, 244, 0.3)",
  },

  // 2. ROMANTIC GARDEN
  {
    id: "garden-velvet-rose",
    category: "garden",
    nameAr: "بستان الورد",
    variantLabelAr: "وردي مخملي",
    exportWidth: 540,
    minHeight: 680,
    backgroundCss:
      "radial-gradient(ellipse 76% 62% at 50% 18%, rgba(124, 44, 72, 0.5) 0%, rgba(24, 14, 34, 0.95) 56%, #090612 100%)",
    accentColor: "#e6a1b2",
    accentSoftColor: "#fad7e0",
    secondaryColor: "#dfc18a",
    textColor: "#f8f1f3",
    mutedTextColor: "#d4bcc4",
    borderColor: "rgba(230, 161, 178, 0.36)",
  },
  {
    id: "garden-moonlit-petal",
    category: "garden",
    nameAr: "ندى الياسمين",
    variantLabelAr: "بستان ليلي",
    exportWidth: 540,
    minHeight: 680,
    backgroundCss:
      "radial-gradient(ellipse 78% 64% at 24% 22%, rgba(44, 82, 74, 0.44) 0%, rgba(20, 16, 34, 0.94) 56%, #070812 100%)",
    accentColor: "#dfc18a",
    accentSoftColor: "#f7e6c4",
    secondaryColor: "#e29eae",
    textColor: "#f5efe6",
    mutedTextColor: "#c8c4d2",
    borderColor: "rgba(223, 193, 138, 0.32)",
  },

  // 3. LOVE LETTERS (Parchment & Candlelight Stationery)
  {
    id: "letter-champagne-parchment",
    category: "letter",
    nameAr: "ورق الشمع",
    variantLabelAr: "مخطوطة دافئة",
    exportWidth: 540,
    minHeight: 700,
    backgroundCss:
      "linear-gradient(165deg, #f8f1e4 0%, #efe2cc 52%, #e6d4b8 100%)",
    accentColor: "#8c6533",
    accentSoftColor: "#6e4d23",
    secondaryColor: "#a25468",
    textColor: "#241b16",
    mutedTextColor: "#5e4e42",
    borderColor: "rgba(140, 101, 51, 0.34)",
    isLightStationery: true,
  },
  {
    id: "letter-midnight-ink",
    category: "letter",
    nameAr: "حبر المساء",
    variantLabelAr: "ورق ليلي",
    exportWidth: 540,
    minHeight: 700,
    backgroundCss:
      "linear-gradient(175deg, #1b172c 0%, #111326 58%, #090b18 100%)",
    accentColor: "#dfc18a",
    accentSoftColor: "#f3dfb8",
    secondaryColor: "#d48a9b",
    textColor: "#f5efe6",
    mutedTextColor: "#c7c0d4",
    borderColor: "rgba(223, 193, 138, 0.32)",
  },

  // 4. MEMORY & PHOTO EXPERIENCES
  {
    id: "memory-cinema-frame",
    category: "memory",
    nameAr: "إطار سينمائي",
    variantLabelAr: "معرض ليلي",
    exportWidth: 540,
    minHeight: 720,
    backgroundCss:
      "radial-gradient(ellipse 78% 64% at 50% 24%, rgba(54, 48, 86, 0.48) 0%, rgba(12, 16, 34, 0.96) 56%, #050712 100%)",
    accentColor: "#e6d0a6",
    accentSoftColor: "#faf0dc",
    secondaryColor: "#d48a9b",
    textColor: "#f5efe6",
    mutedTextColor: "#c7c0d4",
    borderColor: "rgba(230, 208, 166, 0.34)",
  },
  {
    id: "memory-warm-matte",
    category: "memory",
    nameAr: "إطار دافئ",
    variantLabelAr: "إضاءة هادئة",
    exportWidth: 540,
    minHeight: 720,
    backgroundCss:
      "linear-gradient(180deg, #191628 0%, #0e1122 55%, #070914 100%)",
    accentColor: "#dfc18a",
    accentSoftColor: "#f5e3be",
    secondaryColor: "#9ec4ec",
    textColor: "#f5efe6",
    mutedTextColor: "#c7c0d4",
    borderColor: "rgba(245, 239, 230, 0.2)",
  },

  // 5. DREAMS & WISHES
  {
    id: "dreams-lantern-sky",
    category: "dreams",
    nameAr: "سماء الأماني",
    variantLabelAr: "ضوء الفوانيس",
    exportWidth: 540,
    minHeight: 680,
    backgroundCss:
      "radial-gradient(ellipse 80% 62% at 50% 18%, rgba(132, 86, 46, 0.42) 0%, rgba(22, 20, 48, 0.94) 54%, #070918 100%)",
    accentColor: "#f0cc8d",
    accentSoftColor: "#fcf0d4",
    secondaryColor: "#b8c7f2",
    textColor: "#f7f2ea",
    mutedTextColor: "#cfc6d8",
    borderColor: "rgba(240, 204, 141, 0.34)",
  },
  {
    id: "dreams-twilight-cloud",
    category: "dreams",
    nameAr: "سحاب الخيال",
    variantLabelAr: "غسق حالم",
    exportWidth: 540,
    minHeight: 680,
    backgroundCss:
      "radial-gradient(ellipse 78% 64% at 70% 24%, rgba(84, 54, 120, 0.48) 0%, rgba(15, 20, 46, 0.94) 55%, #060816 100%)",
    accentColor: "#d3bcf4",
    accentSoftColor: "#efe4ff",
    secondaryColor: "#9ad6c3",
    textColor: "#f5efe6",
    mutedTextColor: "#c7c0d4",
    borderColor: "rgba(211, 188, 244, 0.3)",
  },

  // 6. FINAL SURPRISE & SPECIAL MESSAGES (Flagship Luxury Edition)
  {
    id: "finale-golden-moon",
    category: "finale",
    nameAr: "البدر الذهبي",
    variantLabelAr: "إصدار فاخر",
    exportWidth: 540,
    minHeight: 740,
    backgroundCss:
      "radial-gradient(ellipse 76% 56% at 50% 20%, rgba(152, 108, 52, 0.32) 0%, rgba(32, 20, 46, 0.9) 46%, #050610 100%)",
    accentColor: "#e8ca8e",
    accentSoftColor: "#fcf0d2",
    secondaryColor: "#d48a9b",
    textColor: "#faf4ea",
    mutedTextColor: "#d4c9d6",
    borderColor: "rgba(232, 202, 142, 0.46)",
  },
  {
    id: "finale-constellation-velvet",
    category: "finale",
    nameAr: "كوكبة القلب",
    variantLabelAr: "ليلة الخلود",
    exportWidth: 540,
    minHeight: 740,
    backgroundCss:
      "radial-gradient(ellipse 72% 58% at 50% 28%, rgba(124, 48, 76, 0.38) 0%, rgba(14, 16, 36, 0.94) 52%, #04060e 100%)",
    accentColor: "#e8ca8e",
    accentSoftColor: "#fae9c5",
    secondaryColor: "#e49eb0",
    textColor: "#faf4ea",
    mutedTextColor: "#d2c4d4",
    borderColor: "rgba(232, 202, 142, 0.42)",
  },
];

export function detectShareCategory(payload: SharePayload): ShareCategory {
  if (payload.category) return payload.category;

  const src = `${payload.sourceScene} ${payload.worldSlug ?? ""}`.toLowerCase();

  if (
    src.includes("finale") ||
    src.includes("gift") ||
    src.includes("surprise") ||
    src.includes("eternal")
  ) {
    return "finale";
  }
  if (
    src.includes("garden") ||
    src.includes("rose") ||
    src.includes("flower") ||
    src.includes("bloom")
  ) {
    return "garden";
  }
  if (
    src.includes("letter") ||
    src.includes("secret") ||
    src.includes("poetry") ||
    src.includes("reason")
  ) {
    return "letter";
  }
  if (src.includes("memory") || src.includes("moment") || payload.imageSrc) {
    return "memory";
  }
  if (
    src.includes("wish") ||
    src.includes("dream") ||
    src.includes("future") ||
    src.includes("fantasy") ||
    src.includes("question") ||
    src.includes("game") ||
    src.includes("music")
  ) {
    return "dreams";
  }

  return "cosmic";
}

export function getTemplatesForCategory(
  category: ShareCategory
): ImageTemplateDefinition[] {
  return IMAGE_TEMPLATES.filter((t) => t.category === category);
}

export function resolveShareDesign(
  payload: SharePayload,
  preferredTemplateId?: string
): ResolvedShareDesign {
  const category = detectShareCategory(payload);
  const availableTemplates = getTemplatesForCategory(category);
  const template =
    availableTemplates.find((t) => t.id === preferredTemplateId) ??
    availableTemplates[0] ??
    IMAGE_TEMPLATES[0];

  const bodyLen = payload.body.trim().length;
  const titleLen = payload.title.trim().length;

  let layoutMode: AdaptiveLayoutMode = "balanced";
  if (bodyLen <= 110 && !payload.imageSrc) {
    layoutMode = "short-centered";
  } else if (bodyLen > 260) {
    layoutMode = "editorial-long";
  }

  // Adaptive vertical height prevents clipping on long Arabic letters or final confessions
  const extraHeight =
    bodyLen > 260
      ? Math.min(340, Math.ceil((bodyLen - 220) * 0.65))
      : payload.imageSrc
      ? 70
      : 0;

  const computedMinHeight = template.minHeight + extraHeight;

  const titleSizeClass =
    titleLen > 34
      ? "text-2xl"
      : layoutMode === "short-centered"
      ? "text-3xl"
      : "text-[1.7rem]";

  const bodySizeClass =
    layoutMode === "short-centered"
      ? "text-2xl leading-[1.9]"
      : layoutMode === "editorial-long"
      ? "text-[1.02rem] leading-[1.95]"
      : "text-lg leading-[1.9]";

  return {
    category,
    categoryLabelAr: SHARE_CATEGORY_LABELS[category],
    template,
    availableTemplates,
    layoutMode,
    computedMinHeight,
    titleSizeClass,
    bodySizeClass,
  };
}
