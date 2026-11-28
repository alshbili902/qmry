"use client";

import React, { useState } from "react";
import { ArrowLeft, ArrowRight, Compass, Music } from "lucide-react";
import { V2StageProps } from "./Stage01EclipseOpening";
import { qamariAudio } from "@/lib/audio-engine";
import { ShareTriggerButton } from "@/components/sharing/ShareTriggerButton";
import { toArabicDigits } from "@/lib/format-ar";

// D-Major Pentatonic Celestial Scale (Hz)
const HARP_FREQS = [293.66, 329.63, 369.99, 440.0, 493.88, 587.33, 659.25];

/**
 * STAGE 09 — SEVEN CELESTIAL HARP STRINGS
 * Matte obsidian architectural hall with 7 playable Web Audio golden strings.
 */
export function Stage09CelestialHarp({
  stage,
  onNext,
  onPrev,
  onOpenAtlas,
}: V2StageProps) {
  const [plucked, setPlucked] = useState<number[]>([]);
  const [activeString, setActiveString] = useState<number | null>(null);

  const pluck = (idx: number) => {
    qamariAudio.playNote(HARP_FREQS[idx] ?? 440);
    setActiveString(idx);
    setPlucked((prev) => (prev.includes(idx) ? prev : [...prev, idx]));
    window.setTimeout(() => {
      setActiveString((curr) => (curr === idx ? null : curr));
    }, 360);
  };

  const playGlissando = () => {
    HARP_FREQS.forEach((_, idx) => {
      window.setTimeout(() => pluck(idx), idx * 140);
    });
  };

  const latestIdx =
    activeString ?? (plucked.length > 0 ? plucked[plucked.length - 1] : null);

  return (
    <section
      aria-label={stage.titleAr}
      className="relative flex min-h-dvh w-full flex-col justify-between bg-[#09090d] px-5 pt-24 pb-12 text-[#f7f2e8] sm:px-12 lg:px-20"
    >
      <div className="mx-auto flex w-full max-w-5xl flex-1 flex-col justify-center gap-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-1.5 text-start">
            <span className="text-xs font-medium text-[#e2c17e]">
              {stage.content.eyebrow}
            </span>
            <h2 className="font-poetic text-2xl text-[#f7f2e8] sm:text-4xl">
              {stage.content.headline}
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={playGlissando}
              className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-[#e2c17e]/40 bg-[#15141c] px-4 text-xs text-[#e2c17e] hover:border-[#e2c17e]"
            >
              <Music className="h-4 w-4" strokeWidth={1.6} />
              <span>اعزفي اللحن كاملاً</span>
            </button>
            <ShareTriggerButton
              compact
              payload={{
                shareId: stage.id,
                category: stage.shareCategory,
                sourceScene: stage.worldId,
                eyebrow: stage.content.eyebrow,
                title: stage.titleAr,
                body: stage.content.bodyLines.join("\n"),
                closing: stage.content.whisper,
                sourceRoute: "/v2",
              }}
            />
          </div>
        </div>

        {/* 7 Vertical Golden Architectural Harp Strings */}
        <div className="grid h-60 grid-cols-7 gap-2 border-y border-[#e2c17e]/25 px-2 py-4 sm:h-68 sm:gap-4">
          {HARP_FREQS.map((_, idx) => {
            const isPlucked = plucked.includes(idx);
            const isVibrating = activeString === idx;
            return (
              <button
                key={idx}
                type="button"
                onClick={() => pluck(idx)}
                aria-label={`اعزفي الوتر رقم ${toArabicDigits(idx + 1)}`}
                className="group relative flex h-full w-full flex-col items-center justify-between py-2 focus-visible:outline-2"
              >
                <span className="tabular-nums text-xs text-[#96918a] group-hover:text-[#e2c17e]">
                  {toArabicDigits(idx + 1)}
                </span>

                <span
                  aria-hidden="true"
                  className={`block h-full w-[2px] transition-transform duration-150 ${
                    isVibrating
                      ? "scale-x-[2.4] bg-[#fff3d6]"
                      : isPlucked
                      ? "bg-[#e2c17e]"
                      : "bg-[#e2c17e]/35 group-hover:bg-[#e2c17e]/80"
                  }`}
                />

                <span
                  aria-hidden="true"
                  className={`h-2.5 w-2.5 rounded-full border ${
                    isPlucked
                      ? "border-[#e2c17e] bg-[#e2c17e]"
                      : "border-[#e2c17e]/40 bg-transparent"
                  }`}
                />
              </button>
            );
          })}
        </div>

        {/* Resonating Reason Display */}
        <div className="min-h-[92px] text-start">
          {latestIdx !== null ? (
            <div className="space-y-2 border-s-2 border-[#e2c17e] ps-5">
              <p className="font-poetic text-2xl text-[#f7f2e8] sm:text-3xl">
                {stage.content.bodyLines[latestIdx]}
              </p>
              {plucked.length === 7 && (
                <p className="font-handwritten text-xl text-[#e2c17e]">
                  {stage.content.whisper}
                </p>
              )}
            </div>
          ) : (
            <p className="text-sm text-[#96918a]">
              اضغطي على أي وترٍ ذهبي أعلاه لتسمعي نغمته وتقرئي سببه...
            </p>
          )}
        </div>
      </div>

      <footer className="mx-auto mt-8 flex w-full max-w-5xl items-center justify-between gap-3 border-t border-[#e2c17e]/20 pt-4">
        <button
          type="button"
          onClick={onPrev}
          className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-[#e2c17e]/30 px-4 text-xs text-[#f7f2e8] hover:border-[#e2c17e] sm:text-sm"
        >
          <ArrowRight className="h-4 w-4" strokeWidth={1.6} />
          <span>السابق</span>
        </button>

        <button
          type="button"
          onClick={onOpenAtlas}
          className="inline-flex min-h-11 items-center gap-2 text-xs text-[#96918a] hover:text-[#f7f2e8]"
        >
          <Compass className="h-4 w-4 text-[#e2c17e]" />
          <span>٠٩ / ١٠</span>
        </button>

        <button
          type="button"
          onClick={onNext}
          className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-[#e2c17e] px-5 text-xs font-medium text-[#09090d] hover:bg-[#efd296] sm:text-sm"
        >
          <span>التالي: خريطة قمري</span>
          <ArrowLeft className="h-4 w-4" strokeWidth={1.7} />
        </button>
      </footer>
    </section>
  );
}
