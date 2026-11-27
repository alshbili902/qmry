"use client";

import React, { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { RotateCcw } from "lucide-react";
import { qamariConfig } from "@/config/qamari-content";
import { CINEMATIC_EASE } from "@/config/motion";
import { useExperience } from "@/context/experience-context";
import { CinematicButton } from "@/components/ui/CinematicButton";
import { ShareTriggerButton } from "@/components/sharing/ShareTriggerButton";

interface HeartStarPoint {
  x: number;
  y: number;
  r: number;
}

/**
 * Generates coordinates along a graceful heart constellation path.
 */
const HEART_STARS: HeartStarPoint[] = [
  { x: 160, y: 215, r: 3.4 },
  { x: 112, y: 175, r: 2.6 },
  { x: 74, y: 132, r: 3.1 },
  { x: 64, y: 88, r: 2.8 },
  { x: 86, y: 54, r: 3.4 },
  { x: 126, y: 52, r: 2.7 },
  { x: 160, y: 84, r: 3.6 },
  { x: 194, y: 52, r: 2.7 },
  { x: 234, y: 54, r: 3.4 },
  { x: 256, y: 88, r: 2.8 },
  { x: 246, y: 132, r: 3.1 },
  { x: 208, y: 175, r: 2.6 },
  { x: 160, y: 215, r: 3.4 },
];

const HEART_POLYLINE = HEART_STARS.map((p) => `${p.x},${p.y}`).join(" ");

/**
 * SCENE 07 — THE FINAL SECRET / GIFT
 * Emotional climax of the experience:
 * - Handcrafted floating nocturnal gift box with champagne ribbon
 * - Opening releases golden particles & rose petals + draws a luminous heart constellation
 * - Reveals the heartfelt final Arabic letter, illuminated moon epilogue, and seamless replay
 */
export function Scene07FinalGift() {
  const {
    giftOpened,
    setGiftOpened,
    replayExperience,
    playSfx,
    prefersReducedMotion,
  } = useExperience();

  const content = qamariConfig.scene07FinalGift;
  const [burstActive, setBurstActive] = useState(false);

  const burstParticles = useMemo(
    () =>
      Array.from({ length: 24 }, (_, idx) => {
        const angle = (idx / 24) * Math.PI * 2;
        const distance = 90 + (idx % 4) * 34;
        return {
          id: idx,
          dx: Math.cos(angle) * distance,
          dy: Math.sin(angle) * distance - 24,
          isPetal: idx % 3 === 0,
          size: idx % 2 === 0 ? 7 : 5,
          delay: (idx % 6) * 0.04,
        };
      }),
    []
  );

  const handleOpenGift = () => {
    if (giftOpened) return;
    playSfx("giftOpen");
    setBurstActive(true);
    setGiftOpened(true);
  };

  return (
    <section
      aria-label={qamariConfig.scenes[qamariConfig.scenes.length - 1]?.title ?? "السر الأخير"}
      className="relative flex min-h-dvh w-full flex-col items-center justify-center overflow-hidden bg-void px-6 pt-24 pb-24 sm:px-12 lg:px-20"
    >
      {/* Celestial Climax Atmosphere */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 transition-opacity duration-1000"
        style={{
          background: giftOpened
            ? "radial-gradient(ellipse 76% 64% at 50% 34%, rgba(86, 48, 76, 0.34) 0%, rgba(16, 20, 44, 0.88) 52%, #050712 100%)"
            : "radial-gradient(ellipse 68% 58% at 50% 44%, rgba(36, 40, 82, 0.45) 0%, rgba(11, 16, 36, 0.9) 55%, #050712 100%)",
        }}
      />

      <div className="relative z-20 mx-auto w-full max-w-3xl text-center">
        <AnimatePresence mode="wait">
          {!giftOpened ? (
            /* STAGE A: Unopened Floating Gift Box */
            <motion.div
              key="gift-closed"
              initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: prefersReducedMotion ? 1 : 0.96 }}
              transition={{ duration: 0.6, ease: CINEMATIC_EASE }}
              className="flex flex-col items-center space-y-8"
            >
              <div className="space-y-3">
                <p className="text-xs font-medium text-champagne">
                  {content.eyebrow}
                </p>
                <p className="font-poetic text-2xl font-normal text-mist sm:text-3xl">
                  {content.openingLineOne}
                </p>
                <h2 className="font-poetic text-3xl font-normal text-ivory sm:text-4xl lg:text-5xl">
                  {content.openingLineTwo}
                </h2>
              </div>

              {/* Interactive Luminous Handcrafted Gift Box */}
              <div className="relative py-6">
                <motion.button
                  type="button"
                  onClick={handleOpenGift}
                  aria-label={content.openGiftAriaLabel}
                  whileHover={prefersReducedMotion ? undefined : { y: -4 }}
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
                  className="group relative flex flex-col items-center gap-5 rounded-3xl border border-hairline-gold bg-indigo-night/75 px-10 py-9 backdrop-blur-md transition-colors duration-300 hover:border-champagne/70 hover:bg-surface-elevated"
                >
                  {/* Custom Handcrafted Gift Box SVG */}
                  <svg
                    viewBox="0 0 180 180"
                    className="h-36 w-36 sm:h-40 sm:w-40"
                    aria-hidden="true"
                  >
                    <defs>
                      <radialGradient id="giftHalo" cx="0.5" cy="0.5" r="0.5">
                        <stop offset="0%" stopColor="#dfc18a" stopOpacity="0.28" />
                        <stop offset="100%" stopColor="#dfc18a" stopOpacity="0" />
                      </radialGradient>
                      <linearGradient id="boxBody" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#1b2042" />
                        <stop offset="100%" stopColor="#0d1127" />
                      </linearGradient>
                    </defs>

                    <circle cx="90" cy="96" r="78" fill="url(#giftHalo)" />

                    {/* Gift Box Base */}
                    <rect
                      x="36"
                      y="78"
                      width="108"
                      height="74"
                      rx="10"
                      fill="url(#boxBody)"
                      stroke="#dfc18a"
                      strokeOpacity="0.5"
                      strokeWidth="1.4"
                    />
                    {/* Vertical Satin Ribbon */}
                    <rect
                      x="81"
                      y="78"
                      width="18"
                      height="74"
                      fill="#dfc18a"
                      fillOpacity="0.86"
                    />

                    {/* Gift Box Lid (lifts subtly on hover) */}
                    <g className="transition-transform duration-300 group-hover:-translate-y-2">
                      <rect
                        x="28"
                        y="56"
                        width="124"
                        height="26"
                        rx="7"
                        fill="#1e2449"
                        stroke="#dfc18a"
                        strokeOpacity="0.65"
                        strokeWidth="1.4"
                      />
                      <rect
                        x="81"
                        y="56"
                        width="18"
                        height="26"
                        fill="#ead4aa"
                        fillOpacity="0.92"
                      />
                      {/* Champagne Ribbon Bow */}
                      <path
                        d="M90 56 C76 34 52 38 56 52 C60 60 78 58 90 56 Z"
                        fill="none"
                        stroke="#dfc18a"
                        strokeWidth="3.2"
                      />
                      <path
                        d="M90 56 C104 34 128 38 124 52 C120 60 102 58 90 56 Z"
                        fill="none"
                        stroke="#dfc18a"
                        strokeWidth="3.2"
                      />
                      <circle cx="90" cy="56" r="5" fill="#f5efe6" />
                    </g>
                  </svg>

                  <span className="inline-flex min-h-11 items-center rounded-xl bg-ivory px-7 py-2.5 text-sm font-medium text-void transition-colors group-hover:bg-champagne-soft sm:text-base">
                    {content.giftPrompt}
                  </span>
                </motion.button>
              </div>
            </motion.div>
          ) : (
            /* STAGE B: Opened Climax — Constellation + Final Message + Illuminated Moon + Replay */
            <motion.div
              key="gift-opened"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.9, ease: CINEMATIC_EASE }}
              className="relative flex flex-col items-center space-y-8"
            >
              {/* One-shot celebratory burst of golden motes & dusty-rose petals */}
              {burstActive && !prefersReducedMotion && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-24 left-1/2 z-0"
                >
                  {burstParticles.map((p) => (
                    <motion.span
                      key={p.id}
                      initial={{ x: 0, y: 0, opacity: 0.95, scale: 0.6 }}
                      animate={{ x: p.dx, y: p.dy, opacity: 0, scale: 1.15 }}
                      transition={{
                        duration: 1.85,
                        delay: p.delay,
                        ease: CINEMATIC_EASE,
                      }}
                      style={{
                        width: p.isPetal ? p.size * 1.5 : p.size,
                        height: p.size,
                        backgroundColor: p.isPetal ? "#d48a9b" : "#dfc18a",
                      }}
                      className="absolute block rounded-full"
                    />
                  ))}
                </div>
              )}

              {/* Luminous Heart-Shaped Star Constellation */}
              <div className="relative flex flex-col items-center">
                <svg
                  viewBox="0 0 320 240"
                  className="h-44 w-60 sm:h-52 sm:w-72"
                  aria-hidden="true"
                >
                  <defs>
                    <radialGradient id="heartCenterGlow" cx="0.5" cy="0.5" r="0.5">
                      <stop offset="0%" stopColor="#d48a9b" stopOpacity="0.22" />
                      <stop offset="60%" stopColor="#dfc18a" stopOpacity="0.08" />
                      <stop offset="100%" stopColor="#050712" stopOpacity="0" />
                    </radialGradient>
                  </defs>

                  <circle cx="160" cy="126" r="102" fill="url(#heartCenterGlow)" />

                  <motion.polyline
                    points={HEART_POLYLINE}
                    fill="none"
                    stroke="#dfc18a"
                    strokeOpacity="0.62"
                    strokeWidth="1.2"
                    initial={{ pathLength: prefersReducedMotion ? 1 : 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 2.1, ease: CINEMATIC_EASE }}
                  />

                  {HEART_STARS.slice(0, -1).map((star, idx) => (
                    <motion.circle
                      key={`${star.x}-${star.y}`}
                      cx={star.x}
                      cy={star.y}
                      r={star.r}
                      fill={idx % 3 === 0 ? "#dfc18a" : "#f5efe6"}
                      initial={{ opacity: prefersReducedMotion ? 1 : 0, scale: 0.4 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{
                        duration: 0.45,
                        delay: prefersReducedMotion ? 0 : 0.14 * idx,
                      }}
                    />
                  ))}
                </svg>
              </div>

              {/* Final Arabic Letter */}
              <motion.article
                initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 1.0,
                  delay: prefersReducedMotion ? 0 : 0.7,
                  ease: CINEMATIC_EASE,
                }}
                className="surface-letter w-full rounded-2xl p-7 text-start sm:p-10"
              >
                <h2 className="font-handwritten text-3xl text-champagne sm:text-4xl">
                  {content.finalSalutation}
                </h2>

                <div className="mt-6 space-y-6">
                  {content.finalParagraphs.map((paragraph, idx) => (
                    <p
                      key={idx}
                      className="font-poetic whitespace-pre-line text-xl leading-[1.9] text-ivory sm:text-2xl"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>

                <div className="mt-7 space-y-1.5 border-s border-hairline-gold ps-5">
                  {content.finalClosingLines.map((line, idx) => (
                    <p
                      key={idx}
                      className={`font-poetic text-2xl sm:text-3xl ${
                        idx === 0 ? "text-champagne" : "text-ivory"
                      }`}
                    >
                      {line}
                    </p>
                  ))}
                </div>
              </motion.article>

              {/* Illuminated Moon Finale & Epilogue */}
              <motion.div
                initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.9,
                  delay: prefersReducedMotion ? 0 : 1.35,
                  ease: CINEMATIC_EASE,
                }}
                className="flex flex-col items-center space-y-6 pt-2"
              >
                {/* Serene Illuminated Moon Emblem */}
                <svg
                  viewBox="0 0 120 120"
                  className="h-16 w-16"
                  aria-hidden="true"
                >
                  <defs>
                    <radialGradient id="epilogueMoon" cx="0.45" cy="0.45" r="0.55">
                      <stop offset="0%" stopColor="#faf4ea" />
                      <stop offset="68%" stopColor="#e5d4b6" />
                      <stop offset="100%" stopColor="#bfa47a" />
                    </radialGradient>
                  </defs>
                  <circle
                    cx="60"
                    cy="60"
                    r="44"
                    fill="#dfc18a"
                    fillOpacity="0.1"
                  />
                  <circle cx="60" cy="60" r="26" fill="url(#epilogueMoon)" />
                  <circle cx="22" cy="30" r="1.6" fill="#f5efe6" opacity="0.8" />
                  <circle cx="98" cy="34" r="1.4" fill="#dfc18a" opacity="0.85" />
                  <circle cx="94" cy="88" r="1.6" fill="#f5efe6" opacity="0.7" />
                </svg>

                <p className="font-poetic text-xl text-champagne-soft sm:text-2xl">
                  {content.epilogueLine}
                </p>

                <div className="flex flex-wrap items-center justify-center gap-3">
                  <ShareTriggerButton
                    label="شاركي الرسالة الختامية"
                    payload={{
                      shareId: "scene-final-gift",
                      category: "finale",
                      sourceScene: "final-gift",
                      eyebrow: content.eyebrow,
                      title: content.finalSalutation,
                      body: `${content.finalParagraphs.join("\n\n")}\n\n${content.finalClosingLines.join("\n")}`,
                      closing: content.epilogueLine,
                      sourceRoute: "/",
                    }}
                  />

                  <CinematicButton
                    variant="secondary"
                    onClick={replayExperience}
                  >
                    <span className="inline-flex items-center gap-2.5">
                      <RotateCcw className="h-4 w-4" strokeWidth={1.6} />
                      <span>{content.replayLabel}</span>
                    </span>
                  </CinematicButton>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
