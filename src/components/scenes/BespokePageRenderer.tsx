"use client";

import React, { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  MailOpen,
  Music,
  Sparkles,
} from "lucide-react";
import {
  BespokePageData,
  PagePaletteId,
} from "@/config/qamari-pages-100";
import { CINEMATIC_EASE } from "@/config/motion";
import { useExperience } from "@/context/experience-context";
import { qamariAudio } from "@/lib/audio-engine";
import { toArabicChapterNumber, toArabicDigits } from "@/lib/format-ar";
import { ShareTriggerButton } from "@/components/sharing/ShareTriggerButton";

interface PaletteTheme {
  bgStyle: string;
  accent: string;
  accentSoft: string;
  secondary: string;
  border: string;
  surface: string;
}

const PALETTES: Record<PagePaletteId, PaletteTheme> = {
  "midnight-gold": {
    bgStyle:
      "radial-gradient(ellipse 75% 60% at 24% 26%, rgba(44, 52, 108, 0.45) 0%, rgba(11, 16, 36, 0.9) 55%, #050712 100%)",
    accent: "#dfc18a",
    accentSoft: "#f0dbb4",
    secondary: "#d48a9b",
    border: "rgba(223, 193, 138, 0.28)",
    surface: "rgba(13, 18, 40, 0.78)",
  },
  "velvet-rose": {
    bgStyle:
      "radial-gradient(ellipse 72% 62% at 72% 28%, rgba(108, 46, 72, 0.42) 0%, rgba(19, 13, 34, 0.9) 56%, #050712 100%)",
    accent: "#e29eae",
    accentSoft: "#f5ccd6",
    secondary: "#dfc18a",
    border: "rgba(226, 158, 174, 0.28)",
    surface: "rgba(24, 15, 36, 0.78)",
  },
  "emerald-aurora": {
    bgStyle:
      "radial-gradient(ellipse 78% 64% at 32% 22%, rgba(28, 84, 78, 0.4) 0%, rgba(10, 22, 34, 0.9) 56%, #050712 100%)",
    accent: "#9ad6c3",
    accentSoft: "#c9ece0",
    secondary: "#dfc18a",
    border: "rgba(154, 214, 195, 0.26)",
    surface: "rgba(10, 24, 34, 0.78)",
  },
  "twilight-plum": {
    bgStyle:
      "radial-gradient(ellipse 76% 62% at 62% 30%, rgba(74, 42, 102, 0.45) 0%, rgba(16, 13, 38, 0.9) 56%, #050712 100%)",
    accent: "#c9b3e8",
    accentSoft: "#e4d7f7",
    secondary: "#dfc18a",
    border: "rgba(201, 179, 232, 0.28)",
    surface: "rgba(20, 15, 42, 0.78)",
  },
  "amber-lantern": {
    bgStyle:
      "radial-gradient(ellipse 74% 62% at 50% 24%, rgba(112, 74, 38, 0.38) 0%, rgba(18, 15, 30, 0.9) 55%, #050712 100%)",
    accent: "#e9c484",
    accentSoft: "#f8e2b8",
    secondary: "#d48a9b",
    border: "rgba(233, 196, 132, 0.3)",
    surface: "rgba(24, 18, 32, 0.78)",
  },
  "sapphire-sea": {
    bgStyle:
      "radial-gradient(ellipse 80% 62% at 28% 72%, rgba(28, 62, 114, 0.44) 0%, rgba(10, 18, 40, 0.9) 56%, #050712 100%)",
    accent: "#9ec4ec",
    accentSoft: "#cee2f7",
    secondary: "#dfc18a",
    border: "rgba(158, 196, 236, 0.26)",
    surface: "rgba(11, 20, 44, 0.78)",
  },
  "obsidian-silver": {
    bgStyle:
      "radial-gradient(ellipse 72% 58% at 50% 30%, rgba(74, 82, 108, 0.34) 0%, rgba(12, 15, 28, 0.92) 55%, #050712 100%)",
    accent: "#d8dce8",
    accentSoft: "#f3f5fa",
    secondary: "#dfc18a",
    border: "rgba(216, 220, 232, 0.24)",
    surface: "rgba(15, 18, 32, 0.8)",
  },
  "crimson-velvet": {
    bgStyle:
      "radial-gradient(ellipse 72% 62% at 35% 32%, rgba(114, 34, 54, 0.42) 0%, rgba(20, 11, 26, 0.92) 56%, #050712 100%)",
    accent: "#e395a6",
    accentSoft: "#f6cbd5",
    secondary: "#dfc18a",
    border: "rgba(227, 149, 166, 0.28)",
    surface: "rgba(26, 13, 28, 0.8)",
  },
  "indigo-mist": {
    bgStyle:
      "radial-gradient(ellipse 76% 64% at 68% 66%, rgba(44, 58, 118, 0.44) 0%, rgba(11, 16, 38, 0.9) 56%, #050712 100%)",
    accent: "#b4c3f0",
    accentSoft: "#dbe3fa",
    secondary: "#dfc18a",
    border: "rgba(180, 195, 240, 0.26)",
    surface: "rgba(13, 19, 44, 0.78)",
  },
  "moonlit-ivory": {
    bgStyle:
      "radial-gradient(ellipse 74% 60% at 50% 24%, rgba(122, 106, 86, 0.28) 0%, rgba(14, 17, 34, 0.92) 56%, #050712 100%)",
    accent: "#ece0cc",
    accentSoft: "#faf4ea",
    secondary: "#dfc18a",
    border: "rgba(236, 224, 204, 0.28)",
    surface: "rgba(18, 20, 36, 0.8)",
  },
};

const STYLE_LABELS: Record<BespokePageData["style"], string> = {
  "lunar-phase": "طور القمر",
  "star-constellation": "خريطة النجوم",
  "whisper-envelope": "ظرف همسة",
  "botanical-bloom": "زهرة ليلية",
  "mirror-water": "مرآة الماء",
  "lantern-sky": "فوانيس السماء",
  "dual-choice": "اختيار شاعري",
  "archway-window": "نافذة أندلسية",
  "hourglass-moment": "إسطرلاب اللحظة",
  "poetry-scroll": "مخطوطة قمرية",
  "aurora-veil": "شفق السماء",
  "music-box": "صندوق اللحن",
};

interface BespokePageRendererProps {
  page: BespokePageData;
}

export function BespokePageRenderer({ page }: BespokePageRendererProps) {
  const { nextScene, prevScene, playSfx, prefersReducedMotion } =
    useExperience();

  const theme = PALETTES[page.palette];
  const [revealed, setRevealed] = useState(false);

  // Interactive archetype states
  const [moonPhaseStep, setMoonPhaseStep] = useState(page.ornamentSeed % 4);
  const [litStars, setLitStars] = useState<number[]>([0]);
  const [releasedLanterns, setReleasedLanterns] = useState<number[]>([]);
  const [rippleCount, setRippleCount] = useState(0);
  const [selectedChoice, setSelectedChoice] = useState<number | null>(null);
  const [playedNotes, setPlayedNotes] = useState<number[]>([]);

  // Unique deterministic star coordinates for star-constellation pages
  const constellationStars = useMemo(() => {
    const seed = page.ornamentSeed;
    return [
      { x: 46 + (seed % 3) * 8, y: 128 - (seed % 4) * 10 },
      { x: 102 + (seed % 4) * 6, y: 58 + (seed % 3) * 12 },
      { x: 164 - (seed % 3) * 7, y: 92 - (seed % 4) * 8 },
      { x: 224 + (seed % 2) * 10, y: 50 + (seed % 4) * 10 },
      { x: 268 - (seed % 3) * 8, y: 132 - (seed % 3) * 12 },
    ];
  }, [page.ornamentSeed]);

  // Harmonic note palette for music-box pages (Dm9 / Fmaj9 scale)
  const musicNotes = useMemo(() => {
    const scales = [
      [293.66, 349.23, 440.0, 523.25],
      [329.63, 392.0, 440.0, 587.33],
      [261.63, 329.63, 392.0, 523.25],
      [293.66, 440.0, 523.25, 659.25],
    ];
    return scales[page.ornamentSeed % scales.length];
  }, [page.ornamentSeed]);

  const handleToggleStar = (idx: number) => {
    playSfx("flowerReveal");
    setLitStars((prev) => {
      const next = prev.includes(idx) ? prev : [...prev, idx];
      if (next.length >= 3) setRevealed(true);
      return next;
    });
  };

  const handleReleaseLantern = (idx: number) => {
    playSfx("transition");
    setReleasedLanterns((prev) =>
      prev.includes(idx) ? prev : [...prev, idx]
    );
    setRevealed(true);
  };

  const handlePlayMusicStar = (idx: number) => {
    qamariAudio.playNote(musicNotes[idx]);
    setPlayedNotes((prev) => {
      const next = prev.includes(idx) ? prev : [...prev, idx];
      if (next.length >= 2) setRevealed(true);
      return next;
    });
  };

  const isPenultimate = page.pageNumber === 99;
  const pageArabicNum = toArabicChapterNumber(page.pageNumber - 1);

  return (
    <section
      aria-label={`${page.pageNumber} — ${page.title}`}
      className="relative flex min-h-dvh w-full flex-col justify-between overflow-hidden bg-void px-5 pt-24 pb-24 sm:px-12 lg:px-20"
    >
      {/* Unique Atmospheric Backdrop per Page Palette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
        style={{ background: theme.bgStyle }}
      />

      {/* Aurora Ribbons (for aurora-veil archetype) */}
      {page.style === "aurora-veil" && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 overflow-hidden opacity-45"
        >
          <motion.div
            animate={
              prefersReducedMotion
                ? undefined
                : { x: ["-4%", "4%", "-4%"], opacity: [0.35, 0.58, 0.35] }
            }
            transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-24 inset-x-[-10%] h-80 rounded-full blur-3xl"
            style={{
              background: `linear-gradient(90deg, transparent, ${theme.accent}44, ${theme.secondary}33, transparent)`,
            }}
          />
        </div>
      )}

      {/* Top Metadata Strip */}
      <div className="relative z-20 mx-auto flex w-full max-w-5xl items-center justify-between gap-4 border-b border-hairline pb-4">
        <div className="flex items-center gap-3">
          <span
            className="tabular-nums text-sm font-medium"
            style={{ color: theme.accent }}
          >
            {pageArabicNum}
          </span>
          <span aria-hidden="true" className="h-3.5 w-[1px] bg-hairline" />
          <span className="text-xs text-mist">{page.eyebrow}</span>
        </div>

        <div className="flex items-center gap-2">
          <ShareTriggerButton
            compact
            payload={{
              shareId: `page-${page.pageNumber}`,
              sourceScene: page.style,
              eyebrow: page.eyebrow,
              title: page.title,
              body: `${page.mainLine}\n${page.secondLine}`,
              closing: page.whisper,
              sourceRoute: "/",
            }}
          />
          <span
            className="rounded-lg border px-2.5 py-1 text-xs"
            style={{
              borderColor: theme.border,
              color: theme.accentSoft,
              backgroundColor: theme.surface,
            }}
          >
            {STYLE_LABELS[page.style]}
          </span>
        </div>
      </div>

      {/* Main Custom Archetype Stage */}
      <div className="relative z-20 mx-auto my-8 w-full max-w-5xl">
        {/* 1. LUNAR PHASE ARCHETYPE */}
        {page.style === "lunar-phase" && (
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="space-y-6 text-start lg:col-span-7">
              <h2
                className="text-sm font-medium"
                style={{ color: theme.accent }}
              >
                {page.title}
              </h2>
              <p className="font-poetic text-3xl text-ivory sm:text-4xl lg:text-5xl">
                {page.mainLine}
              </p>
              <p
                className="font-poetic text-2xl sm:text-3xl"
                style={{ color: theme.accentSoft }}
              >
                {page.secondLine}
              </p>

              <div
                className="border-s ps-5 pt-1"
                style={{ borderColor: theme.border }}
              >
                <p className="font-narrative text-sm text-mist sm:text-base">
                  {page.whisper}
                </p>
              </div>
            </div>

            <div className="flex flex-col items-center lg:col-span-5">
              <button
                type="button"
                onClick={() => {
                  playSfx("transition");
                  setMoonPhaseStep((s) => (s + 1) % 4);
                  setRevealed(true);
                }}
                aria-label="تغيير طور القمر"
                className="group relative flex h-56 w-56 items-center justify-center rounded-full border transition-colors sm:h-64 sm:w-64"
                style={{
                  borderColor: theme.border,
                  backgroundColor: theme.surface,
                }}
              >
                <svg viewBox="0 0 220 220" className="h-48 w-48" aria-hidden="true">
                  <circle
                    cx="110"
                    cy="110"
                    r="96"
                    fill="none"
                    stroke={theme.accent}
                    strokeOpacity="0.22"
                    strokeDasharray="3 8"
                  />
                  <defs>
                    <mask id={`lunar-mask-${page.pageNumber}`}>
                      <rect width="220" height="220" fill="black" />
                      <circle cx="110" cy="110" r="64" fill="white" />
                      {moonPhaseStep === 0 && (
                        <circle cx="136" cy="102" r="56" fill="black" />
                      )}
                      {moonPhaseStep === 1 && (
                        <circle cx="152" cy="106" r="56" fill="black" />
                      )}
                      {moonPhaseStep === 2 && (
                        <circle cx="168" cy="110" r="50" fill="black" />
                      )}
                    </mask>
                  </defs>
                  <circle
                    cx="110"
                    cy="110"
                    r="64"
                    fill={theme.accentSoft}
                    mask={`url(#lunar-mask-${page.pageNumber})`}
                  />
                  <circle
                    cx="110"
                    cy="110"
                    r="64"
                    fill="none"
                    stroke={theme.accent}
                    strokeOpacity="0.35"
                  />
                </svg>
              </button>
              <span className="mt-3 text-xs text-slate-quiet">
                المسي القمر لتتغير إضاءة الطور
              </span>
            </div>
          </div>
        )}

        {/* 2. STAR CONSTELLATION ARCHETYPE */}
        {page.style === "star-constellation" && (
          <div className="space-y-8 text-center">
            <div className="mx-auto max-w-2xl space-y-3">
              <h2
                className="text-sm font-medium"
                style={{ color: theme.accent }}
              >
                {page.title}
              </h2>
              <p className="font-poetic text-3xl text-ivory sm:text-4xl">
                {page.mainLine}
              </p>
              <p
                className="font-poetic text-2xl sm:text-3xl"
                style={{ color: theme.accentSoft }}
              >
                {page.secondLine}
              </p>
            </div>

            <div
              className="mx-auto max-w-xl rounded-2xl border p-4 sm:p-6"
              style={{
                borderColor: theme.border,
                backgroundColor: theme.surface,
              }}
            >
              <svg
                viewBox="0 0 320 180"
                className="mx-auto h-44 w-full max-w-md"
                role="group"
                aria-label="خريطة نجوم تفاعلية"
              >
                {/* Lines between consecutive lit stars */}
                {constellationStars.map((star, idx) => {
                  const next = constellationStars[idx + 1];
                  if (
                    !next ||
                    !litStars.includes(idx) ||
                    !litStars.includes(idx + 1)
                  ) {
                    return null;
                  }
                  return (
                    <line
                      key={`line-${idx}`}
                      x1={star.x}
                      y1={star.y}
                      x2={next.x}
                      y2={next.y}
                      stroke={theme.accent}
                      strokeWidth="1.4"
                      strokeOpacity="0.78"
                    />
                  );
                })}

                {constellationStars.map((star, idx) => {
                  const isLit = litStars.includes(idx);
                  return (
                    <g
                      key={`star-${idx}`}
                      onClick={() => handleToggleStar(idx)}
                      className="cursor-pointer"
                    >
                      <circle cx={star.x} cy={star.y} r="20" fill="transparent" />
                      <circle
                        cx={star.x}
                        cy={star.y}
                        r={isLit ? 12 : 8}
                        fill={theme.accent}
                        fillOpacity={isLit ? 0.24 : 0.08}
                      />
                      <circle
                        cx={star.x}
                        cy={star.y}
                        r={isLit ? 4.8 : 3.2}
                        fill={isLit ? theme.accentSoft : "#8d879e"}
                      />
                    </g>
                  );
                })}
              </svg>

              <p className="mt-2 text-xs text-slate-quiet">
                المسي النجوم لتضيء ({toArabicDigits(litStars.length)} /{" "}
                {toArabicDigits(constellationStars.length)})
              </p>
            </div>

            <AnimatePresence>
              {revealed && (
                <motion.p
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="font-narrative mx-auto max-w-xl text-base text-mist"
                >
                  {page.whisper}
                </motion.p>
              )}
            </AnimatePresence>
          </div>
        )}

        {/* 3. WHISPER ENVELOPE ARCHETYPE */}
        {page.style === "whisper-envelope" && (
          <div className="mx-auto max-w-2xl space-y-6 text-center">
            <h2
              className="text-sm font-medium"
              style={{ color: theme.accent }}
            >
              {page.title}
            </h2>

            <div
              className="surface-letter relative overflow-hidden rounded-2xl p-7 text-start sm:p-10"
              style={{ borderColor: theme.border }}
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 600 90"
                preserveAspectRatio="none"
                className="pointer-events-none absolute inset-x-0 top-0 h-16 w-full opacity-35"
              >
                <path
                  d="M0 0 L300 76 L600 0"
                  fill="none"
                  stroke={theme.accent}
                  strokeWidth="1.2"
                />
              </svg>

              <div className="relative z-10 space-y-4 pt-4">
                <p className="font-poetic text-2xl text-ivory sm:text-3xl">
                  {page.mainLine}
                </p>
                <p
                  className="font-poetic text-xl sm:text-2xl"
                  style={{ color: theme.accentSoft }}
                >
                  {page.secondLine}
                </p>

                <div className="pt-4">
                  {!revealed ? (
                    <button
                      type="button"
                      onClick={() => {
                        playSfx("letterOpen");
                        setRevealed(true);
                      }}
                      className="inline-flex min-h-11 items-center gap-2.5 rounded-xl border px-5 py-2.5 text-sm transition-colors"
                      style={{
                        borderColor: theme.border,
                        color: theme.accentSoft,
                        backgroundColor: theme.surface,
                      }}
                    >
                      <MailOpen className="h-4 w-4" strokeWidth={1.6} />
                      <span>افتحي ختم الرسالة</span>
                    </button>
                  ) : (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, ease: CINEMATIC_EASE }}
                      className="border-t border-hairline pt-5"
                    >
                      <p
                        className="font-handwritten text-2xl sm:text-3xl"
                        style={{ color: theme.accent }}
                      >
                        {page.whisper}
                      </p>
                    </motion.div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 4. BOTANICAL BLOOM ARCHETYPE */}
        {page.style === "botanical-bloom" && (
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="flex flex-col items-center lg:col-span-5">
              <button
                type="button"
                onClick={() => {
                  playSfx("flowerReveal");
                  setRevealed((r) => !r);
                }}
                aria-label="تفتيح الزهرة الليلية"
                className="flex h-60 w-60 items-center justify-center rounded-full border transition-colors"
                style={{
                  borderColor: theme.border,
                  backgroundColor: theme.surface,
                }}
              >
                <svg
                  viewBox="0 0 180 180"
                  className="h-44 w-44 transition-transform duration-700"
                  style={{
                    transform: revealed
                      ? `scale(1.12) rotate(${12 + page.ornamentSeed * 3}deg)`
                      : "scale(0.95)",
                  }}
                  aria-hidden="true"
                >
                  {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
                    <path
                      key={angle}
                      d="M90 26 C104 46 108 66 90 90 C72 66 76 46 90 26 Z"
                      fill={angle % 90 === 0 ? theme.accent : theme.secondary}
                      fillOpacity={revealed ? 0.85 : 0.45}
                      transform={`rotate(${angle} 90 90)`}
                    />
                  ))}
                  <circle cx="90" cy="90" r="14" fill={theme.accentSoft} />
                </svg>
              </button>
              <span className="mt-3 text-xs text-slate-quiet">
                {revealed ? "تفتّحت الزهرة لكِ" : "المسي الزهرة لتتفتح"}
              </span>
            </div>

            <div className="space-y-5 text-start lg:col-span-7">
              <h2
                className="text-sm font-medium"
                style={{ color: theme.accent }}
              >
                {page.title}
              </h2>
              <p className="font-poetic text-3xl text-ivory sm:text-4xl">
                {page.mainLine}
              </p>
              <p
                className="font-poetic text-2xl sm:text-3xl"
                style={{ color: theme.accentSoft }}
              >
                {page.secondLine}
              </p>
              <AnimatePresence>
                {revealed && (
                  <motion.p
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="font-narrative rounded-xl border p-4 text-base text-ivory"
                    style={{
                      borderColor: theme.border,
                      backgroundColor: theme.surface,
                    }}
                  >
                    {page.whisper}
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
          </div>
        )}

        {/* 5. MIRROR WATER ARCHETYPE */}
        {page.style === "mirror-water" && (
          <div className="mx-auto max-w-3xl space-y-6 text-center">
            <h2
              className="text-sm font-medium"
              style={{ color: theme.accent }}
            >
              {page.title}
            </h2>
            <p className="font-poetic text-3xl text-ivory sm:text-4xl lg:text-5xl">
              {page.mainLine}
            </p>
            <p
              className="font-poetic text-2xl sm:text-3xl"
              style={{ color: theme.accentSoft }}
            >
              {page.secondLine}
            </p>

            {/* Horizon Line + Interactive Rippling Reflection */}
            <button
              type="button"
              onClick={() => {
                playSfx("transition");
                setRippleCount((c) => c + 1);
                setRevealed(true);
              }}
              aria-label="لمس صفحة الماء"
              className="relative mt-6 block w-full overflow-hidden rounded-2xl border py-8 transition-colors"
              style={{
                borderColor: theme.border,
                background: `linear-gradient(180deg, ${theme.surface} 0%, rgba(5,7,18,0.95) 100%)`,
              }}
            >
              <div
                className="mx-auto mb-5 h-[1px] w-3/4"
                style={{
                  background: `linear-gradient(90deg, transparent, ${theme.accent}, transparent)`,
                }}
              />
              <p className="font-poetic select-none text-xl opacity-35 blur-[1px]">
                {page.secondLine}
              </p>
              <motion.div
                key={rippleCount}
                initial={{ scale: 0.4, opacity: 0.7 }}
                animate={{ scale: 1.8, opacity: 0 }}
                transition={{ duration: 1.3, ease: "easeOut" }}
                className="pointer-events-none mx-auto mt-3 h-5 w-24 rounded-full border"
                style={{ borderColor: theme.accent }}
              />
              <span className="mt-2 block text-xs text-slate-quiet">
                المسي صفحة الماء لترين تموّج الضوء
              </span>
            </button>

            <p className="font-narrative text-sm text-mist sm:text-base">
              {page.whisper}
            </p>
          </div>
        )}

        {/* 6. LANTERN SKY ARCHETYPE */}
        {page.style === "lantern-sky" && (
          <div className="mx-auto max-w-3xl space-y-7 text-center">
            <div className="space-y-3">
              <h2
                className="text-sm font-medium"
                style={{ color: theme.accent }}
              >
                {page.title}
              </h2>
              <p className="font-poetic text-3xl text-ivory sm:text-4xl">
                {page.mainLine}
              </p>
              <p
                className="font-poetic text-2xl sm:text-3xl"
                style={{ color: theme.accentSoft }}
              >
                {page.secondLine}
              </p>
            </div>

            <div className="flex items-end justify-center gap-6 py-4 sm:gap-10">
              {[0, 1, 2].map((idx) => {
                const isReleased = releasedLanterns.includes(idx);
                return (
                  <motion.button
                    key={idx}
                    type="button"
                    onClick={() => handleReleaseLantern(idx)}
                    animate={
                      isReleased && !prefersReducedMotion
                        ? { y: -26, opacity: 0.95 }
                        : { y: 0, opacity: 0.85 }
                    }
                    transition={{ duration: 1.1, ease: CINEMATIC_EASE }}
                    aria-label={`إطلاق الفانوس ${toArabicDigits(idx + 1)}`}
                    className="flex flex-col items-center gap-2 rounded-2xl p-2"
                  >
                    <svg viewBox="0 0 80 100" className="h-24 w-20" aria-hidden="true">
                      <path
                        d="M22 22 C28 10 52 10 58 22 L64 72 C56 84 24 84 16 72 Z"
                        fill={isReleased ? theme.accent : theme.surface}
                        fillOpacity={isReleased ? 0.88 : 0.7}
                        stroke={theme.accentSoft}
                        strokeWidth="1.5"
                      />
                      <ellipse
                        cx="40"
                        cy="62"
                        rx="11"
                        ry="14"
                        fill={theme.accentSoft}
                        opacity={isReleased ? 0.95 : 0.45}
                      />
                    </svg>
                    <span className="text-xs text-mist">
                      {isReleased ? "ارتفع" : "أطلقيه"}
                    </span>
                  </motion.button>
                );
              })}
            </div>

            <p className="font-narrative text-sm text-mist sm:text-base">
              {page.whisper}
            </p>
          </div>
        )}

        {/* 7. DUAL CHOICE ARCHETYPE */}
        {page.style === "dual-choice" && (
          <div className="mx-auto max-w-3xl space-y-7 text-start">
            <div className="space-y-3">
              <h2
                className="text-sm font-medium"
                style={{ color: theme.accent }}
              >
                {page.title}
              </h2>
              <p className="font-poetic text-3xl text-ivory sm:text-4xl">
                {page.mainLine}
              </p>
              <p
                className="font-poetic text-2xl sm:text-3xl"
                style={{ color: theme.accentSoft }}
              >
                {page.secondLine}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              {(
                page.choices ?? [
                  {
                    label: "هدوء الليل وضوء القمر",
                    reply: page.whisper,
                  },
                  {
                    label: "دفء النجوم في السماء",
                    reply: page.whisper,
                  },
                ]
              ).map((choice, idx) => {
                const active = selectedChoice === idx;
                return (
                  <button
                    key={choice.label}
                    type="button"
                    onClick={() => {
                      playSfx("flowerReveal");
                      setSelectedChoice(idx);
                      setRevealed(true);
                    }}
                    className="flex min-h-14 items-center justify-between gap-3 rounded-xl border px-5 py-4 text-start text-sm transition-colors sm:text-base"
                    style={{
                      borderColor: active
                        ? theme.accent
                        : "rgba(245,239,230,0.12)",
                      backgroundColor: active
                        ? theme.surface
                        : "rgba(11,16,36,0.55)",
                      color: active ? "#f5efe6" : "#c7c0d4",
                    }}
                  >
                    <span>{choice.label}</span>
                    {active && (
                      <Check
                        className="h-4 w-4 shrink-0"
                        style={{ color: theme.accent }}
                      />
                    )}
                  </button>
                );
              })}
            </div>

            <AnimatePresence mode="wait">
              {selectedChoice !== null && (
                <motion.div
                  key={selectedChoice}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="rounded-2xl border p-5 sm:p-6"
                  style={{
                    borderColor: theme.border,
                    backgroundColor: theme.surface,
                  }}
                >
                  <p className="font-narrative text-base text-ivory sm:text-lg">
                    {(page.choices?.[selectedChoice]?.reply ?? page.whisper)}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )}

        {/* 8. ARCHWAY WINDOW ARCHETYPE */}
        {page.style === "archway-window" && (
          <div className="mx-auto max-w-xl text-center">
            <div
              className="relative overflow-hidden rounded-t-[220px] rounded-b-2xl border px-6 pt-16 pb-10 sm:px-12 sm:pt-20"
              style={{
                borderColor: theme.border,
                backgroundColor: theme.surface,
              }}
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-3 rounded-t-[208px] rounded-b-xl border border-[#f5efe6]/[0.08]"
              />
              <div className="relative z-10 space-y-5">
                <h2
                  className="text-xs font-medium"
                  style={{ color: theme.accent }}
                >
                  {page.title}
                </h2>
                <p className="font-poetic text-2xl text-ivory sm:text-4xl">
                  {page.mainLine}
                </p>
                <p
                  className="font-poetic text-xl sm:text-2xl"
                  style={{ color: theme.accentSoft }}
                >
                  {page.secondLine}
                </p>
                <div className="pt-3">
                  <p className="font-narrative text-sm text-mist">
                    {page.whisper}
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 9. HOURGLASS / ASTROLABE MOMENT ARCHETYPE */}
        {page.style === "hourglass-moment" && (
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="space-y-5 text-start lg:col-span-7">
              <h2
                className="text-sm font-medium"
                style={{ color: theme.accent }}
              >
                {page.title}
              </h2>
              <p className="font-poetic text-3xl text-ivory sm:text-4xl">
                {page.mainLine}
              </p>
              <p
                className="font-poetic text-2xl sm:text-3xl"
                style={{ color: theme.accentSoft }}
              >
                {page.secondLine}
              </p>
              <p className="font-narrative pt-2 text-sm text-mist sm:text-base">
                {page.whisper}
              </p>
            </div>

            <div className="flex justify-center lg:col-span-5">
              <button
                type="button"
                onClick={() => {
                  playSfx("transition");
                  setRevealed((r) => !r);
                }}
                aria-label="تدوير الإسطرلاب"
                className="relative flex h-56 w-56 items-center justify-center rounded-full border"
                style={{
                  borderColor: theme.border,
                  backgroundColor: theme.surface,
                }}
              >
                <svg
                  viewBox="0 0 220 220"
                  className="h-48 w-48 transition-transform duration-1000"
                  style={{
                    transform: revealed ? "rotate(45deg)" : "rotate(0deg)",
                  }}
                  aria-hidden="true"
                >
                  <circle
                    cx="110"
                    cy="110"
                    r="94"
                    fill="none"
                    stroke={theme.accent}
                    strokeOpacity="0.4"
                  />
                  <circle
                    cx="110"
                    cy="110"
                    r="66"
                    fill="none"
                    stroke={theme.accentSoft}
                    strokeOpacity="0.22"
                    strokeDasharray="4 7"
                  />
                  <line
                    x1="110"
                    y1="16"
                    x2="110"
                    y2="204"
                    stroke={theme.accent}
                    strokeOpacity="0.24"
                  />
                  <line
                    x1="16"
                    y1="110"
                    x2="204"
                    y2="110"
                    stroke={theme.accent}
                    strokeOpacity="0.24"
                  />
                  <circle cx="110" cy="110" r="8" fill={theme.accentSoft} />
                  <circle cx="110" cy="44" r="4" fill={theme.accent} />
                </svg>
              </button>
            </div>
          </div>
        )}

        {/* 10. POETRY SCROLL ARCHETYPE */}
        {page.style === "poetry-scroll" && (
          <div className="mx-auto max-w-3xl space-y-7 text-start">
            <div
              className="border-s-2 ps-6 sm:ps-10"
              style={{ borderColor: theme.accent }}
            >
              <p
                className="mb-3 text-xs font-medium"
                style={{ color: theme.accent }}
              >
                {page.title}
              </p>
              <blockquote className="space-y-4">
                <p className="font-poetic text-3xl text-ivory sm:text-4xl lg:text-5xl">
                  «{page.mainLine}»
                </p>
                <p
                  className="font-poetic text-2xl sm:text-3xl"
                  style={{ color: theme.accentSoft }}
                >
                  {page.secondLine}
                </p>
              </blockquote>

              <div className="mt-7">
                {!revealed ? (
                  <button
                    type="button"
                    onClick={() => {
                      playSfx("letterOpen");
                      setRevealed(true);
                    }}
                    className="inline-flex min-h-11 items-center gap-2 rounded-xl border px-4 py-2 text-xs transition-colors"
                    style={{
                      borderColor: theme.border,
                      color: theme.accentSoft,
                    }}
                  >
                    <Sparkles className="h-3.5 w-3.5" strokeWidth={1.6} />
                    <span>اقرئي الهامش</span>
                  </button>
                ) : (
                  <motion.p
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="font-handwritten text-2xl"
                    style={{ color: theme.accent }}
                  >
                    {page.whisper}
                  </motion.p>
                )}
              </div>
            </div>
          </div>
        )}

        {/* 11. AURORA VEIL ARCHETYPE */}
        {page.style === "aurora-veil" && (
          <div className="mx-auto max-w-4xl space-y-6 text-start">
            <span
              className="inline-block text-xs font-medium"
              style={{ color: theme.accent }}
            >
              {page.title}
            </span>
            <p className="font-poetic text-3xl text-ivory sm:text-5xl">
              {page.mainLine}
            </p>
            <p
              className="font-poetic text-2xl sm:text-3xl"
              style={{ color: theme.accentSoft }}
            >
              {page.secondLine}
            </p>
            <div
              className="mt-6 rounded-2xl border p-6 backdrop-blur-md"
              style={{
                borderColor: theme.border,
                backgroundColor: theme.surface,
              }}
            >
              <p className="font-narrative text-base text-mist sm:text-lg">
                {page.whisper}
              </p>
            </div>
          </div>
        )}

        {/* 12. MUSIC BOX ARCHETYPE */}
        {page.style === "music-box" && (
          <div className="mx-auto max-w-3xl space-y-8 text-center">
            <div className="space-y-3">
              <h2
                className="text-sm font-medium"
                style={{ color: theme.accent }}
              >
                {page.title}
              </h2>
              <p className="font-poetic text-3xl text-ivory sm:text-4xl">
                {page.mainLine}
              </p>
              <p
                className="font-poetic text-2xl sm:text-3xl"
                style={{ color: theme.accentSoft }}
              >
                {page.secondLine}
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-4">
              {musicNotes.map((_freq, idx) => {
                const played = playedNotes.includes(idx);
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => handlePlayMusicStar(idx)}
                    aria-label={`عزف النغمة ${toArabicDigits(idx + 1)}`}
                    className="flex h-16 w-16 flex-col items-center justify-center gap-1 rounded-2xl border transition-transform active:scale-95 sm:h-20 sm:w-20"
                    style={{
                      borderColor: played ? theme.accent : theme.border,
                      backgroundColor: played
                        ? theme.surface
                        : "rgba(11,16,36,0.55)",
                      color: played ? theme.accentSoft : "#c7c0d4",
                    }}
                  >
                    <Music className="h-5 w-5" strokeWidth={1.6} />
                    <span className="tabular-nums text-xs">
                      {toArabicDigits(idx + 1)}
                    </span>
                  </button>
                );
              })}
            </div>

            <p className="font-narrative text-sm text-mist sm:text-base">
              {revealed ? page.whisper : "المسي النغمات للاستماع إلى لحن الصفحة"}
            </p>
          </div>
        )}
      </div>

      {/* Bottom Seamless Page Controls */}
      <div className="relative z-20 mx-auto flex w-full max-w-5xl items-center justify-between gap-4 border-t border-hairline pt-5">
        <button
          type="button"
          onClick={prevScene}
          className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-hairline bg-indigo-night/70 px-4 py-2 text-sm text-mist transition-colors hover:border-champagne/45 hover:text-ivory"
        >
          <ArrowRight className="h-4 w-4" strokeWidth={1.6} />
          <span>السابق</span>
        </button>

        <span className="tabular-nums text-xs text-slate-quiet">
          {pageArabicNum} / ١٠٠
        </span>

        <button
          type="button"
          onClick={nextScene}
          className="inline-flex min-h-12 items-center gap-2.5 rounded-xl bg-ivory px-6 py-2.5 text-sm font-medium text-void transition-colors hover:bg-champagne-soft sm:text-base"
        >
          <span>{isPenultimate ? "افتحي الصفحة المئة" : "الصفحة التالية"}</span>
          <ArrowLeft className="h-4 w-4" strokeWidth={1.6} />
        </button>
      </div>
    </section>
  );
}
