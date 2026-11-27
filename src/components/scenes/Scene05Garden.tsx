"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Check, X } from "lucide-react";
import { GardenFlower, qamariConfig } from "@/config/qamari-content";
import { CINEMATIC_EASE, modalVariants } from "@/config/motion";
import { useExperience } from "@/context/experience-context";
import { CinematicButton } from "@/components/ui/CinematicButton";
import { ShareTriggerButton } from "@/components/sharing/ShareTriggerButton";
import { toArabicDigits } from "@/lib/format-ar";

const flowerPalette: Record<
  GardenFlower["hue"],
  { petal: string; core: string; ring: string }
> = {
  rose: { petal: "#d48a9b", core: "#f5dce2", ring: "rgba(212,138,155,0.45)" },
  champagne: { petal: "#dfc18a", core: "#fbf2df", ring: "rgba(223,193,138,0.45)" },
  blush: { petal: "#e0a2b2", core: "#fae8ed", ring: "rgba(224,162,178,0.45)" },
  moonlight: { petal: "#dce2f4", core: "#ffffff", ring: "rgba(220,226,244,0.45)" },
  amber: { petal: "#e5be82", core: "#fff3d6", ring: "rgba(229,190,130,0.45)" },
};

function LuminousRoseGlyph({
  hue,
  bloomed,
  styleVariant,
}: {
  hue: GardenFlower["hue"];
  bloomed: boolean;
  styleVariant: GardenFlower["bloomStyle"];
}) {
  const colors = flowerPalette[hue];
  const outerRotate =
    styleVariant === "unfurl"
      ? 18
      : styleVariant === "radiant"
      ? 36
      : styleVariant === "sway"
      ? -14
      : 0;

  return (
    <svg
      viewBox="0 0 64 64"
      className="h-11 w-11 transition-transform duration-300 group-hover:scale-110"
      aria-hidden="true"
    >
      <circle
        cx="32"
        cy="32"
        r={bloomed ? 27 : 23}
        fill={colors.ring}
        opacity={bloomed ? 0.3 : 0.16}
      />
      <g transform={`rotate(${outerRotate} 32 32)`}>
        <path
          d="M32 12 C38 18 42 25 32 33 C22 25 26 18 32 12 Z"
          fill={colors.petal}
          opacity="0.9"
        />
        <path
          d="M52 32 C46 38 39 42 31 32 C39 22 46 26 52 32 Z"
          fill={colors.petal}
          opacity="0.82"
        />
        <path
          d="M32 52 C26 46 22 39 32 31 C42 39 38 46 32 52 Z"
          fill={colors.petal}
          opacity="0.86"
        />
        <path
          d="M12 32 C18 26 25 22 33 32 C25 42 18 38 12 32 Z"
          fill={colors.petal}
          opacity="0.82"
        />
      </g>
      <circle cx="32" cy="32" r="7" fill={colors.core} />
      <circle
        cx="32"
        cy="32"
        r="29"
        fill="none"
        stroke={colors.petal}
        strokeOpacity={bloomed ? 0.72 : 0.35}
        strokeWidth="1"
      />
    </svg>
  );
}

/**
 * SCENE 05 — THE GARDEN OF DREAMS
 * Enchanted nocturnal moonlit garden painting paired with 5 uniquely positioned
 * luminous roses on desktop and an effortless botanical selector on small screens.
 */
export function Scene05Garden() {
  const {
    nextScene,
    discoveredFlowers,
    markFlowerDiscovered,
    playSfx,
    prefersReducedMotion,
  } = useExperience();

  const content = qamariConfig.scene05Garden;
  const [selectedFlower, setSelectedFlower] = useState<GardenFlower | null>(
    null
  );

  const handleTouchFlower = (flower: GardenFlower) => {
    playSfx("flowerReveal");
    markFlowerDiscovered(flower.id);
    setSelectedFlower(flower);
  };

  useEffect(() => {
    if (!selectedFlower) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedFlower(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selectedFlower]);

  return (
    <section
      aria-label={qamariConfig.scenes[4].title}
      className="relative flex min-h-dvh w-full flex-col justify-between overflow-hidden bg-void px-6 pt-24 pb-24 sm:px-12 lg:px-20"
    >
      {/* Bespoke Enchanted Moonlit Garden Painting (scaled slightly to crop edge bars cleanly) */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        <Image
          src={content.backgroundImage}
          alt="حديقة ليلية مضيئة بضوء القمر تتوسطها طريق حجرية محاطة بالورود الوردية وأقواس نباتية"
          fill
          priority
          sizes="100vw"
          className="scale-[1.12] object-cover object-center opacity-85"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#050712]/88 via-[#050712]/35 to-[#050712]/92"
        />
      </div>

      {/* Top Editorial Header */}
      <div className="relative z-20 mx-auto flex w-full max-w-6xl flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div className="max-w-xl space-y-2.5 text-start">
          <p className="text-xs font-medium text-champagne">
            {content.eyebrow}
          </p>
          <h2 className="font-poetic text-3xl font-normal text-ivory sm:text-4xl lg:text-[2.6rem]">
            {content.heading}
          </h2>
          <p className="text-sm text-mist sm:text-base">
            {content.instruction}
          </p>
        </div>

        <div className="inline-flex w-fit items-center gap-2 rounded-xl border border-hairline bg-indigo-night/75 px-4 py-2 text-xs text-mist backdrop-blur-md">
          <span>{content.discoveredCounterPrefix}</span>
          <span className="tabular-nums text-champagne">
            {toArabicDigits(discoveredFlowers.length)} /{" "}
            {toArabicDigits(content.flowers.length)}
          </span>
        </div>
      </div>

      {/* Interactive Garden Canvas (Spatial placement on md+ / Clean touch layout on mobile) */}
      <div className="relative z-20 mx-auto my-8 w-full max-w-6xl">
        {/* Desktop Spatial Luminous Garden */}
        <div className="relative hidden min-h-[360px] w-full md:block">
          {content.flowers.map((flower, idx) => {
            const isDiscovered = discoveredFlowers.includes(flower.id);
            const isSelected = selectedFlower?.id === flower.id;

            return (
              <motion.button
                key={flower.id}
                type="button"
                onClick={() => handleTouchFlower(flower)}
                aria-label={`${flower.name} — ${flower.whisperTitle}`}
                initial={{ opacity: 0, scale: prefersReducedMotion ? 1 : 0.85 }}
                animate={{ opacity: 1, scale: flower.scale }}
                transition={{
                  duration: 0.65,
                  delay: prefersReducedMotion ? 0 : idx * 0.1,
                  ease: CINEMATIC_EASE,
                }}
                style={{
                  left: `${flower.x}%`,
                  top: `${flower.y}%`,
                }}
                className="group absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-2 rounded-2xl p-2 focus-visible:outline-2"
              >
                <LuminousRoseGlyph
                  hue={flower.hue}
                  bloomed={isDiscovered || isSelected}
                  styleVariant={flower.bloomStyle}
                />
                <span
                  className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1 text-xs backdrop-blur-md transition-colors ${
                    isSelected || isDiscovered
                      ? "border-champagne/45 bg-[#0b1024]/90 text-ivory"
                      : "border-hairline bg-[#0b1024]/75 text-mist group-hover:border-champagne/40 group-hover:text-ivory"
                  }`}
                >
                  {isDiscovered && (
                    <Check
                      className="h-3 w-3 text-champagne"
                      strokeWidth={1.8}
                    />
                  )}
                  <span>{flower.name}</span>
                </span>
              </motion.button>
            );
          })}
        </div>

        {/* Mobile First-Class Touch Garden List */}
        <div className="grid grid-cols-1 gap-3 md:hidden">
          {content.flowers.map((flower) => {
            const isDiscovered = discoveredFlowers.includes(flower.id);
            return (
              <button
                key={flower.id}
                type="button"
                onClick={() => handleTouchFlower(flower)}
                className={`group flex min-h-16 items-center justify-between gap-4 rounded-2xl border px-4 py-3 text-start backdrop-blur-md transition-colors ${
                  isDiscovered
                    ? "border-champagne/40 bg-[#0b1024]/82"
                    : "border-hairline bg-[#0b1024]/72 hover:border-champagne/35"
                }`}
              >
                <div className="flex items-center gap-3.5">
                  <LuminousRoseGlyph
                    hue={flower.hue}
                    bloomed={isDiscovered}
                    styleVariant={flower.bloomStyle}
                  />
                  <div>
                    <div className="font-poetic text-lg text-ivory">
                      {flower.name}
                    </div>
                    <div className="text-xs text-mist">
                      {flower.whisperTitle}
                    </div>
                  </div>
                </div>

                {isDiscovered && (
                  <Check
                    className="h-4 w-4 shrink-0 text-champagne"
                    strokeWidth={1.8}
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Bottom CTA */}
      <div className="relative z-20 mx-auto flex w-full max-w-6xl justify-end border-t border-hairline pt-6">
        <CinematicButton variant="primary" withArrow onClick={nextScene}>
          {content.continueLabel}
        </CinematicButton>
      </div>

      {/* Flower Whisper Modal */}
      <AnimatePresence>
        {selectedFlower && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="flower-whisper-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
            onClick={() => setSelectedFlower(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#050712]/78 p-4 backdrop-blur-md sm:p-6"
          >
            <motion.div
              custom={prefersReducedMotion}
              variants={modalVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              onClick={(e) => e.stopPropagation()}
              className="surface-letter relative w-full max-w-lg rounded-2xl p-6 sm:p-8"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <LuminousRoseGlyph
                    hue={selectedFlower.hue}
                    bloomed
                    styleVariant={selectedFlower.bloomStyle}
                  />
                  <div>
                    <p className="text-xs text-champagne">
                      {selectedFlower.name}
                    </p>
                    <h3
                      id="flower-whisper-title"
                      className="font-poetic text-2xl font-normal text-ivory"
                    >
                      {selectedFlower.whisperTitle}
                    </h3>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedFlower(null)}
                  aria-label={content.closeMessageLabel}
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-hairline text-mist transition-colors hover:border-champagne/40 hover:text-ivory"
                >
                  <X className="h-4 w-4" strokeWidth={1.6} />
                </button>
              </div>

              <p className="font-poetic mt-6 border-s border-hairline-gold ps-5 text-xl leading-relaxed text-ivory sm:text-2xl">
                {selectedFlower.message}
              </p>

              <div className="mt-7 flex flex-wrap items-center justify-between gap-3">
                <ShareTriggerButton
                  payload={{
                    shareId: `garden-${selectedFlower.id}`,
                    category: "garden",
                    sourceScene: "garden",
                    eyebrow: `حديقة الأحلام · ${selectedFlower.whisperTitle}`,
                    title: selectedFlower.name,
                    body: selectedFlower.message,
                    closing: "همسة تفتّحت في ضوء القمر",
                    sourceRoute: "/",
                  }}
                />
                <CinematicButton
                  variant="secondary"
                  onClick={() => setSelectedFlower(null)}
                >
                  {content.closeMessageLabel}
                </CinematicButton>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
