"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, RotateCcw } from "lucide-react";
import { qamariConfig, StoryChapter } from "@/config/qamari-content";
import { CINEMATIC_EASE } from "@/config/motion";
import { useExperience } from "@/context/experience-context";
import { TypewriterText } from "@/components/ui/TypewriterText";
import { CinematicButton } from "@/components/ui/CinematicButton";
import { ShareTriggerButton } from "@/components/sharing/ShareTriggerButton";

const atmosphereBackdrops: Record<StoryChapter["atmosphere"], string> = {
  cosmos:
    "radial-gradient(ellipse 75% 65% at 24% 28%, rgba(30, 38, 86, 0.58) 0%, rgba(11, 16, 36, 0.85) 55%, #050712 100%)",
  twilight:
    "radial-gradient(ellipse 70% 60% at 75% 24%, rgba(56, 34, 78, 0.52) 0%, rgba(14, 15, 36, 0.88) 58%, #050712 100%)",
  moonrise:
    "radial-gradient(ellipse 78% 68% at 50% 82%, rgba(92, 68, 52, 0.34) 0%, rgba(16, 20, 44, 0.88) 56%, #050712 100%)",
  constellation:
    "radial-gradient(ellipse 70% 65% at 35% 35%, rgba(74, 42, 62, 0.44) 0%, rgba(11, 16, 36, 0.9) 60%, #050712 100%)",
};

/**
 * SCENE 03 — THE STORY BEGINS
 * Interactive multi-chapter romantic narrative:
 * - Distinct atmospheric palette per chapter
 * - Natural Arabic cursive-safe text reveal
 * - Interactive choices that unveil tailored reflections
 * - Subtle RTL progress indicator + revisit & replay controls
 */
export function Scene03Story() {
  const { nextScene, playSfx, prefersReducedMotion } = useExperience();
  const content = qamariConfig.scene03Story;
  const chapters = content.chapters;

  const [chapterIdx, setChapterIdx] = useState(0);
  const [replayNonce, setReplayNonce] = useState(0);
  const [lineStep, setLineStep] = useState(prefersReducedMotion ? 2 : 0);
  const [selectedChoices, setSelectedChoices] = useState<
    Record<string, string>
  >({});

  const chapter = chapters[chapterIdx];
  const isFirst = chapterIdx === 0;
  const isLast = chapterIdx === chapters.length - 1;
  const chosenId = selectedChoices[chapter.id];
  const chosenObj = chapter.choices?.find((c) => c.id === chosenId);

  const selectChapter = (nextIdx: number) => {
    const clamped = Math.max(0, Math.min(chapters.length - 1, nextIdx));
    if (clamped === chapterIdx) return;
    playSfx("transition");
    setChapterIdx(clamped);
    setLineStep(prefersReducedMotion ? 2 : 0);
  };

  const handleReplayChapter = () => {
    setReplayNonce((n) => n + 1);
    setLineStep(prefersReducedMotion ? 2 : 0);
  };

  const handlePickChoice = (choiceId: string) => {
    playSfx("flowerReveal");
    setSelectedChoices((prev) => ({ ...prev, [chapter.id]: choiceId }));
  };

  return (
    <section
      aria-label={qamariConfig.scenes[2].title}
      className="relative flex min-h-dvh w-full flex-col justify-center overflow-hidden bg-void px-6 pt-24 pb-24 sm:px-12 lg:px-20"
    >
      {/* Dynamic Per-Chapter Atmospheric Backdrop */}
      <AnimatePresence mode="wait">
        <motion.div
          key={chapter.atmosphere}
          aria-hidden="true"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.9, ease: CINEMATIC_EASE }}
          className="pointer-events-none absolute inset-0 z-0"
          style={{ background: atmosphereBackdrops[chapter.atmosphere] }}
        />
      </AnimatePresence>

      {/* Delicate Orbital Arc Motif (geometrically centered regardless of RTL) */}
      <svg
        aria-hidden="true"
        viewBox="0 0 900 900"
        className="pointer-events-none absolute inset-0 z-0 m-auto h-[760px] w-[760px] opacity-[0.14]"
      >
        <circle
          cx="450"
          cy="450"
          r="340"
          fill="none"
          stroke="#dfc18a"
          strokeWidth="0.8"
          strokeDasharray="3 10"
        />
        <circle
          cx="450"
          cy="450"
          r="240"
          fill="none"
          stroke="#f5efe6"
          strokeWidth="0.6"
        />
      </svg>

      <div className="relative z-20 mx-auto w-full max-w-3xl">
        {/* Top Row: Eyebrow + Chapter Stepper */}
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-hairline pb-5">
          <div className="flex items-center gap-3">
            <span className="tabular-nums text-sm font-medium text-champagne">
              {chapter.numberLabel}
            </span>
            <span aria-hidden="true" className="h-3.5 w-[1px] bg-hairline" />
            <span className="text-xs text-mist">{content.eyebrow}</span>
          </div>

          {/* Interactive Chapter Progress Dots (RTL right-to-left order) */}
          <div
            role="tablist"
            aria-label={content.eyebrow}
            className="flex items-center gap-2"
          >
            {chapters.map((ch, idx) => {
              const active = idx === chapterIdx;
              return (
                <button
                  key={ch.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-label={`${ch.numberLabel} — ${ch.title}`}
                  onClick={() => selectChapter(idx)}
                  className="group flex h-11 items-center px-1.5"
                >
                  <span
                    className={`block h-[3px] rounded-full transition-[width,background-color] duration-300 ${
                      active
                        ? "w-10 bg-champagne"
                        : idx < chapterIdx
                        ? "w-5 bg-ivory/45 group-hover:bg-ivory/75"
                        : "w-5 bg-ivory/18 group-hover:bg-ivory/40"
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Chapter Body */}
        <AnimatePresence mode="wait">
          <motion.article
            key={`${chapter.id}-${replayNonce}`}
            initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: prefersReducedMotion ? 0 : -12 }}
            transition={{ duration: 0.55, ease: CINEMATIC_EASE }}
            className="space-y-8"
          >
            <h2 className="text-sm font-medium text-champagne">
              {chapter.title}
            </h2>

            {/* Poetic Narrative Lines */}
            <div className="min-h-[128px] space-y-5 sm:min-h-[148px]">
              <p className="font-poetic text-3xl font-normal text-ivory sm:text-4xl lg:text-[2.65rem]">
                <TypewriterText
                  text={chapter.lines[0]}
                  speedMs={qamariConfig.timing.typewriterCharMs}
                  reducedMotion={prefersReducedMotion}
                  onComplete={() => setLineStep((s) => Math.max(s, 1))}
                />
              </p>

              {chapter.lines[1] && (lineStep >= 1 || prefersReducedMotion) && (
                <p className="font-poetic text-2xl font-normal text-champagne-soft sm:text-3xl lg:text-4xl">
                  <TypewriterText
                    text={chapter.lines[1]}
                    speedMs={qamariConfig.timing.typewriterCharMs}
                    startDelayMs={260}
                    reducedMotion={prefersReducedMotion}
                    onComplete={() => setLineStep((s) => Math.max(s, 2))}
                  />
                </p>
              )}
            </div>

            {/* Interactive Choice Branch (if this chapter offers choices) */}
            {chapter.choices && chapter.choices.length > 0 && (
              <div className="space-y-4 pt-2">
                {chapter.choicePrompt && (
                  <p className="text-sm text-slate-quiet">
                    {chapter.choicePrompt}
                  </p>
                )}

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {chapter.choices.map((choice) => {
                    const isSelected = chosenId === choice.id;
                    return (
                      <button
                        key={choice.id}
                        type="button"
                        onClick={() => handlePickChoice(choice.id)}
                        className={`min-h-12 rounded-xl border px-5 py-3.5 text-start text-sm transition-colors duration-200 ${
                          isSelected
                            ? "border-champagne/60 bg-surface-elevated text-ivory"
                            : "border-hairline bg-indigo-night/55 text-mist hover:border-champagne/35 hover:text-ivory"
                        }`}
                      >
                        {choice.label}
                      </button>
                    );
                  })}
                </div>

                <AnimatePresence mode="wait">
                  {chosenObj && (
                    <motion.div
                      key={chosenObj.id}
                      initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: prefersReducedMotion ? 0 : -6 }}
                      transition={{ duration: 0.45, ease: CINEMATIC_EASE }}
                      className="rounded-2xl border border-hairline-gold bg-indigo-night/70 p-5"
                    >
                      <p className="font-narrative text-base text-ivory sm:text-lg">
                        {chosenObj.response}
                      </p>
                      <p className="mt-2 text-xs text-champagne">
                        {chosenObj.subline}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )}
          </motion.article>
        </AnimatePresence>

        {/* Chapter Controls */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-hairline pt-6">
          <div className="flex items-center gap-2">
            {!isFirst && (
              <button
                type="button"
                onClick={() => selectChapter(chapterIdx - 1)}
                className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-hairline bg-indigo-night/60 px-4 py-2 text-sm text-mist transition-colors hover:border-champagne/35 hover:text-ivory"
              >
                <ChevronRight className="h-4 w-4" strokeWidth={1.6} />
                <span>{content.prevChapterLabel}</span>
              </button>
            )}

            <button
              type="button"
              onClick={handleReplayChapter}
              className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-transparent px-3.5 py-2 text-xs text-slate-quiet transition-colors hover:text-ivory"
            >
              <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.6} />
              <span>{content.replayChapterLabel}</span>
            </button>

            <ShareTriggerButton
              payload={{
                shareId: `story-${chapter.id}`,
                category: "cosmic",
                sourceScene: "story",
                eyebrow: `${content.eyebrow} · ${chapter.numberLabel}`,
                title: chapter.title,
                body: chapter.lines.join("\n"),
                closing: chosenObj ? chosenObj.response : "من حكايتنا — إلى قمري",
                sourceRoute: "/",
              }}
            />
          </div>

          <div>
            {!isLast ? (
              <CinematicButton
                variant="secondary"
                onClick={() => selectChapter(chapterIdx + 1)}
              >
                <span className="inline-flex items-center gap-2">
                  <span>{content.nextChapterLabel}</span>
                  <ChevronLeft className="h-4 w-4" strokeWidth={1.6} />
                </span>
              </CinematicButton>
            ) : (
              <CinematicButton variant="primary" withArrow onClick={nextScene}>
                {content.continueToNextSceneLabel}
              </CinematicButton>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
