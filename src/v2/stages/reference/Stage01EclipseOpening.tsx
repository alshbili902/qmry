"use client";

import React, { useState } from "react";
import { ArrowLeft, Compass, Sparkles } from "lucide-react";
import { StageBlueprint } from "@/v2/registry/uniqueness-engine";
import { qamariAudio } from "@/lib/audio-engine";
import { ShareTriggerButton } from "@/components/sharing/ShareTriggerButton";

export interface V2StageProps {
  stage: StageBlueprint;
  onNext: () => void;
  onPrev: () => void;
  onOpenAtlas: () => void;
}

/**
 * STAGE 01 — THE ECLIPSE OPENING
 * Obsidian cinema canvas where sliding the eclipse shadow off the procedural moon
 * awakens the experience and starts the soundtrack after explicit visitor gesture.
 */
export function Stage01EclipseOpening({
  stage,
  onNext,
  onOpenAtlas,
}: V2StageProps) {
  const [reveal, setReveal] = useState(18);
  const isAwakened = reveal >= 80;

  const handleRevealChange = (val: number) => {
    setReveal(val);
    if (val >= 80) {
      qamariAudio.playSfx("bloom");
    }
  };

  const handleEnter = async () => {
    await qamariAudio.startFromUserGesture();
    qamariAudio.playSfx("transition");
    onNext();
  };

  const shadowOffsetX = (reveal / 100) * 145;

  return (
    <section
      aria-label={stage.titleAr}
      className="relative flex min-h-dvh w-full flex-col justify-between overflow-hidden bg-[#06080f] px-6 pt-24 pb-12 text-[#f4efe6] sm:px-12 lg:px-20"
    >
      {/* Subtle lunar illumination wash controlled live by eclipse reveal */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-700"
        style={{
          opacity: 0.2 + (reveal / 100) * 0.7,
          background:
            "radial-gradient(circle at 26% 42%, rgba(223,193,138,0.22) 0%, rgba(16,22,42,0.72) 48%, #06080f 85%)",
        }}
      />

      <div className="relative z-10 mx-auto grid w-full max-w-6xl flex-1 grid-cols-1 items-center gap-12 lg:grid-cols-12">
        {/* Interactive Eclipse Disc (Left in RTL / Top on Mobile) */}
        <div className="flex flex-col items-center gap-6 lg:order-2 lg:col-span-5">
          <div className="relative flex h-64 w-64 items-center justify-center sm:h-72 sm:w-72">
            {/* Procedural Textured Full Moon */}
            <svg
              viewBox="0 0 240 240"
              className="h-full w-full overflow-visible"
              aria-hidden="true"
            >
              <defs>
                <radialGradient id="v2MoonSurface" cx="42%" cy="38%" r="60%">
                  <stop offset="0%" stopColor="#fdf8ee" />
                  <stop offset="58%" stopColor="#e5d5b7" />
                  <stop offset="100%" stopColor="#9c8a6c" />
                </radialGradient>
                <clipPath id="v2MoonClip">
                  <circle cx="120" cy="120" r="92" />
                </clipPath>
              </defs>

              <circle
                cx="120"
                cy="120"
                r="108"
                fill="none"
                stroke="#dfc18a"
                strokeOpacity={0.14 + (reveal / 100) * 0.35}
                strokeWidth="1"
                strokeDasharray="2 8"
              />
              <circle cx="120" cy="120" r="92" fill="url(#v2MoonSurface)" />

              {/* Subtle organic lunar maria */}
              <g clipPath="url(#v2MoonClip)" opacity="0.16" fill="#5e513e">
                <circle cx="92" cy="88" r="24" />
                <circle cx="146" cy="108" r="18" />
                <circle cx="110" cy="148" r="28" />
                <circle cx="152" cy="154" r="14" />
              </g>

              {/* Movable Eclipse Shadow */}
              <g clipPath="url(#v2MoonClip)">
                <circle
                  cx={120 + shadowOffsetX}
                  cy="120"
                  r="94"
                  fill="#06080f"
                />
              </g>
            </svg>
          </div>

          {/* Accessible Eclipse Control */}
          <div className="w-full max-w-xs space-y-3">
            <div className="flex items-center justify-between text-xs text-[#a2a5b4]">
              <span>أزيحي ظلّ الكسوف</span>
              <span className="tabular-nums text-[#dfc18a]">{reveal}%</span>
            </div>
            <input
              type="range"
              min={0}
              max={100}
              value={reveal}
              onChange={(e) => handleRevealChange(Number(e.target.value))}
              aria-label="إزاحة ظل الكسوف عن القمر"
              className="qamari-slider w-full"
            />
            {!isAwakened && (
              <button
                type="button"
                onClick={() => handleRevealChange(100)}
                className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border border-[#dfc18a]/35 bg-[#101423] px-4 text-xs text-[#ead4aa] transition-colors hover:border-[#dfc18a]"
              >
                <Sparkles className="h-4 w-4" strokeWidth={1.6} />
                <span>أزيحي الظلّ بلمسة واحدة</span>
              </button>
            )}
          </div>
        </div>

        {/* Editorial Arabic Invitation (Right in RTL) */}
        <div className="space-y-6 text-start lg:order-1 lg:col-span-7">
          <p className="text-xs font-medium text-[#dfc18a]">
            {stage.content.eyebrow}
          </p>

          <h1 className="font-poetic text-3xl leading-[1.45] text-[#f4efe6] sm:text-5xl">
            {stage.content.headline}
          </h1>

          <div className="max-w-xl space-y-3 border-s border-[#dfc18a]/35 ps-5">
            {stage.content.bodyLines.map((line, i) => (
              <p
                key={i}
                className="font-narrative text-base leading-relaxed text-[#c7c4d0] sm:text-lg"
              >
                {line}
              </p>
            ))}
          </div>

          {isAwakened && (
            <p className="font-handwritten text-2xl text-[#dfc18a] sm:text-3xl">
              {stage.content.whisper}
            </p>
          )}

          <div className="flex flex-wrap items-center gap-3 pt-4">
            <button
              type="button"
              onClick={() => void handleEnter()}
              className="inline-flex min-h-12 items-center gap-2.5 rounded-xl bg-[#f4efe6] px-6 text-sm font-medium text-[#06080f] transition-[background-color,transform] hover:bg-[#ead4aa] active:scale-[0.98]"
            >
              <span>{isAwakened ? "ابدئي الرحلة مع الموسيقى" : "تخطي البداية وادخلي"}</span>
              <ArrowLeft className="h-4 w-4" strokeWidth={1.7} />
            </button>

            <button
              type="button"
              onClick={onOpenAtlas}
              className="inline-flex min-h-12 items-center gap-2 rounded-xl border border-[#f4efe6]/15 px-5 text-sm text-[#c7c4d0] transition-colors hover:border-[#dfc18a]/50 hover:text-[#f4efe6]"
            >
              <Compass className="h-4 w-4 text-[#dfc18a]" strokeWidth={1.6} />
              <span>أطلس العوالم</span>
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
      </div>

      <footer className="relative z-10 mx-auto mt-8 flex w-full max-w-6xl items-center justify-between border-t border-[#f4efe6]/10 pt-4 text-xs text-[#8d91a0]">
        <span>المجموعة المرجعية · ٠١ / ١٠</span>
        <span>إلى قمري — الإصدار الثاني</span>
      </footer>
    </section>
  );
}
