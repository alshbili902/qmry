"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Mail, MailOpen, X } from "lucide-react";
import { HeartLetter, qamariConfig } from "@/config/qamari-content";
import { CINEMATIC_EASE, modalVariants } from "@/config/motion";
import { useExperience } from "@/context/experience-context";
import { TypewriterText } from "@/components/ui/TypewriterText";
import { CinematicButton } from "@/components/ui/CinematicButton";
import { LunarCrest } from "@/components/ui/LunarCrest";
import { ShareTriggerButton } from "@/components/sharing/ShareTriggerButton";
import { toArabicDigits } from "@/lib/format-ar";

const sealColors: Record<HeartLetter["accent"], string> = {
  gold: "border-[#dfc18a]/50 bg-[#dfc18a]/12 text-[#dfc18a]",
  rose: "border-[#d48a9b]/50 bg-[#d48a9b]/12 text-[#d48a9b]",
  ivory: "border-[#f5efe6]/40 bg-[#f5efe6]/10 text-[#f5efe6]",
};

/**
 * SCENE 04 — LETTERS FROM THE HEART
 * A quiet nocturnal study suspended in starlight holding 5 wax-sealed envelopes.
 * Opening an envelope triggers a parchment reveal with handwritten Arabic calligraphy
 * and cursive-safe typewriter animation while preserving read state on return.
 */
export function Scene04Letters() {
  const {
    nextScene,
    openedLetters,
    markLetterOpened,
    playSfx,
    prefersReducedMotion,
  } = useExperience();

  const content = qamariConfig.scene04Letters;
  const [activeLetter, setActiveLetter] = useState<HeartLetter | null>(null);
  const [skipTyping, setSkipTyping] = useState(false);

  const handleOpen = (letter: HeartLetter) => {
    playSfx("letterOpen");
    markLetterOpened(letter.id);
    setSkipTyping(prefersReducedMotion);
    setActiveLetter(letter);
  };

  const handleClose = () => {
    setActiveLetter(null);
  };

  useEffect(() => {
    if (!activeLetter) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") handleClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeLetter]);

  const combinedBody = activeLetter ? activeLetter.paragraphs.join("\n\n") : "";

  return (
    <section
      aria-label={qamariConfig.scenes[3].title}
      className="relative flex min-h-dvh w-full flex-col justify-center overflow-hidden bg-void px-6 pt-24 pb-24 sm:px-12 lg:px-20"
    >
      {/* Warm Candlelit Cosmic Study Wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            "radial-gradient(ellipse 72% 58% at 50% 24%, rgba(56, 38, 66, 0.34) 0%, rgba(11, 16, 36, 0.88) 54%, #050712 100%)",
        }}
      />

      <div className="relative z-20 mx-auto w-full max-w-5xl">
        {/* Header */}
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-xl space-y-3 text-start">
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

          <div className="text-xs text-slate-quiet">
            <span>قُرئ </span>
            <span className="tabular-nums text-champagne">
              {toArabicDigits(openedLetters.length)}
            </span>
            <span> من </span>
            <span className="tabular-nums">
              {toArabicDigits(content.letters.length)}
            </span>
          </div>
        </div>

        {/* Asymmetric Envelope Constellation (3 + 2 weighted composition) */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-6">
          {content.letters.map((letter, idx) => {
            const isRead = openedLetters.includes(letter.id);
            const spanClass =
              idx < 3 ? "lg:col-span-2" : "lg:col-span-3";

            return (
              <motion.button
                key={letter.id}
                type="button"
                onClick={() => handleOpen(letter)}
                initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.55,
                  delay: prefersReducedMotion ? 0 : idx * 0.08,
                  ease: CINEMATIC_EASE,
                }}
                className={`${spanClass} group relative flex min-h-[164px] flex-col justify-between overflow-hidden rounded-2xl border p-6 text-start transition-colors duration-200 active:scale-[0.99] ${
                  isRead
                    ? "border-hairline bg-indigo-night/55 hover:border-champagne/35"
                    : "border-hairline-gold bg-indigo-night/80 hover:border-champagne/65 hover:bg-surface-elevated"
                }`}
              >
                {/* Delicate SVG Envelope Flap Hairline */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 400 84"
                  preserveAspectRatio="none"
                  className="pointer-events-none absolute inset-x-0 top-0 h-16 w-full opacity-35 transition-opacity duration-300 group-hover:opacity-65"
                >
                  <path
                    d="M0 0 L200 68 L400 0"
                    fill="none"
                    stroke={letter.accent === "rose" ? "#d48a9b" : "#dfc18a"}
                    strokeWidth="1.1"
                  />
                </svg>

                {/* Top Meta & Wax Seal */}
                <div className="relative z-10 flex items-center justify-between gap-3">
                  <span className="tabular-nums text-xs text-champagne">
                    {letter.numberLabel}
                  </span>

                  <span
                    className={`flex h-9 w-9 items-center justify-center rounded-full border transition-colors ${sealColors[letter.accent]}`}
                  >
                    {isRead ? (
                      <MailOpen className="h-4 w-4" strokeWidth={1.5} />
                    ) : (
                      <Mail className="h-4 w-4" strokeWidth={1.5} />
                    )}
                  </span>
                </div>

                {/* Envelope Title & Subtitle */}
                <div className="relative z-10 mt-6 space-y-1.5">
                  <h3 className="font-poetic text-xl font-normal text-ivory transition-colors group-hover:text-champagne-soft sm:text-2xl">
                    {letter.title}
                  </h3>
                  <p className="text-xs text-mist sm:text-sm">
                    {letter.subtitle}
                  </p>
                </div>

                {/* Status Footnote */}
                <div className="relative z-10 mt-5 flex items-center gap-1.5 text-xs">
                  {isRead ? (
                    <span className="inline-flex items-center gap-1.5 text-slate-quiet">
                      <Check className="h-3.5 w-3.5 text-champagne/75" strokeWidth={1.6} />
                      <span>{content.readStatusLabel}</span>
                    </span>
                  ) : (
                    <span className="text-champagne">
                      {content.unreadStatusLabel}
                    </span>
                  )}
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* Scene Progression */}
        <div className="mt-10 flex justify-end border-t border-hairline pt-6">
          <CinematicButton variant="primary" withArrow onClick={nextScene}>
            {content.continueLabel}
          </CinematicButton>
        </div>
      </div>

      {/* Opened Handwritten-Style Letter Modal */}
      <AnimatePresence>
        {activeLetter && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="opened-letter-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={handleClose}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#050712]/82 p-4 backdrop-blur-md sm:p-6"
          >
            <motion.article
              custom={prefersReducedMotion}
              variants={modalVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              onClick={(e) => e.stopPropagation()}
              className="surface-letter relative max-h-[85dvh] w-full max-w-2xl overflow-y-auto rounded-2xl p-6 sm:p-10"
            >
              {/* Inner antique gold hairline border */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-3 rounded-xl border border-[#dfc18a]/[0.16]"
              />

              <div className="relative z-10">
                <div className="flex items-start justify-between gap-4 border-b border-hairline pb-5">
                  <div className="space-y-1.5">
                    <div className="inline-flex items-center gap-2 text-xs text-champagne">
                      <LunarCrest className="h-4 w-4" />
                      <span className="tabular-nums">
                        الرسالة {activeLetter.numberLabel}
                      </span>
                    </div>
                    <h3
                      id="opened-letter-title"
                      className="font-poetic text-2xl font-normal text-ivory sm:text-3xl"
                    >
                      {activeLetter.title}
                    </h3>
                  </div>

                  <button
                    type="button"
                    onClick={handleClose}
                    aria-label={content.closeLetterLabel}
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-hairline text-mist transition-colors hover:border-champagne/45 hover:text-ivory"
                  >
                    <X className="h-4 w-4" strokeWidth={1.6} />
                  </button>
                </div>

                {/* Handwritten Arabic Salutation */}
                <p className="font-handwritten mt-7 text-2xl text-champagne sm:text-3xl">
                  {activeLetter.salutation}
                </p>

                {/* Connected Arabic Typewriter Letter Body */}
                <div className="font-narrative mt-5 min-h-[132px] whitespace-pre-line text-base text-ivory/95 sm:text-lg">
                  <TypewriterText
                    key={`${activeLetter.id}-${skipTyping ? "full" : "type"}`}
                    text={combinedBody}
                    speedMs={24}
                    reducedMotion={skipTyping || prefersReducedMotion}
                  />
                </div>

                {/* Handwritten Closing */}
                <p className="font-handwritten mt-8 text-xl text-champagne-soft sm:text-2xl">
                  {activeLetter.closing}
                </p>

                <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-hairline pt-5">
                  {!skipTyping && !prefersReducedMotion ? (
                    <button
                      type="button"
                      onClick={() => setSkipTyping(true)}
                      className="inline-flex min-h-11 items-center px-2 text-xs text-slate-quiet transition-colors hover:text-ivory"
                    >
                      {qamariConfig.ui.skipRevealLabel}
                    </button>
                  ) : (
                    <span />
                  )}

                  <div className="flex flex-wrap items-center gap-2.5">
                    <ShareTriggerButton
                      payload={{
                        shareId: `letter-${activeLetter.id}`,
                        category: "letter",
                        sourceScene: "letters",
                        eyebrow: `رسالة من القلب · ${activeLetter.numberLabel}`,
                        title: activeLetter.title,
                        body: `${activeLetter.salutation}\n\n${activeLetter.paragraphs.join("\n\n")}`,
                        closing: activeLetter.closing,
                        sourceRoute: "/",
                      }}
                    />
                    <CinematicButton variant="secondary" onClick={handleClose}>
                      {content.closeLetterLabel}
                    </CinematicButton>
                  </div>
                </div>
              </div>
            </motion.article>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
