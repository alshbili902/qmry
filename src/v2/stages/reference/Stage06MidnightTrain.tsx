"use client";

import React, { useState } from "react";
import { ArrowLeft, ArrowRight, Compass } from "lucide-react";
import { V2StageProps } from "./Stage01EclipseOpening";
import { qamariAudio } from "@/lib/audio-engine";
import { ShareTriggerButton } from "@/components/sharing/ShareTriggerButton";

const STATIONS = [
  {
    name: "محطة المطر",
    sky: "linear-gradient(180deg, #101929 0%, #1d2d42 60%, #161b26 100%)",
    hill: "#111926",
    accent: "#9ec5dc",
  },
  {
    name: "الوادي المضيء",
    sky: "linear-gradient(180deg, #141226 0%, #2b2345 60%, #191529 100%)",
    hill: "#141022",
    accent: "#e2b87c",
  },
  {
    name: "الجسر الحجري",
    sky: "linear-gradient(180deg, #0d1b24 0%, #1f3b47 60%, #101d24 100%)",
    hill: "#0c171d",
    accent: "#a5d4c8",
  },
  {
    name: "الفجر القريب",
    sky: "linear-gradient(180deg, #1b2238 0%, #634658 55%, #b57b66 100%)",
    hill: "#1c151c",
    accent: "#f3c59b",
  },
];

/**
 * STAGE 06 — MIDNIGHT TRAIN COMPARTMENT
 * Framed mahogany-and-brass train berth window with 4 switchable scenic stops.
 */
export function Stage06MidnightTrain({
  stage,
  onNext,
  onPrev,
  onOpenAtlas,
}: V2StageProps) {
  const [stationIdx, setStationIdx] = useState(0);
  const current = STATIONS[stationIdx];

  const selectStation = (idx: number) => {
    setStationIdx(idx);
    qamariAudio.playSfx("transition");
  };

  return (
    <section
      aria-label={stage.titleAr}
      className="relative flex min-h-dvh w-full flex-col justify-between bg-[#18100d] px-5 pt-24 pb-12 text-[#f6ead9] sm:px-12 lg:px-20"
    >
      <div className="mx-auto flex w-full max-w-5xl flex-1 flex-col justify-center gap-7">
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-1.5 text-start">
            <span className="text-xs font-medium text-[#e09f5a]">
              {stage.content.eyebrow}
            </span>
            <h2 className="font-poetic text-2xl text-[#f6ead9] sm:text-4xl">
              {stage.content.headline}
            </h2>
          </div>

          <ShareTriggerButton
            compact
            payload={{
              shareId: stage.id,
              category: stage.shareCategory,
              sourceScene: stage.worldId,
              eyebrow: stage.content.eyebrow,
              title: stage.titleAr,
              body: stage.content.bodyLines[stationIdx] ?? stage.content.bodyLines[0],
              closing: stage.content.whisper,
              sourceRoute: "/v2",
            }}
          />
        </div>

        {/* Framed Mahogany & Brass Carriage Window */}
        <div className="rounded-3xl border-4 border-[#4d3325] bg-[#241712] p-3 shadow-[0_24px_60px_rgba(0,0,0,0.65)] sm:p-4">
          <div
            className="relative h-56 w-full overflow-hidden rounded-2xl border border-[#e09f5a]/35 transition-all duration-700 sm:h-68"
            style={{ background: current.sky }}
          >
            {/* Passing Horizon Silhouette SVG */}
            <svg
              viewBox="0 0 800 260"
              preserveAspectRatio="none"
              className="absolute inset-0 h-full w-full"
              aria-hidden="true"
            >
              {/* Stars / Moon */}
              <circle cx="140" cy="54" r="22" fill={current.accent} opacity="0.82" />
              <circle cx="290" cy="40" r="1.8" fill="#fff8eb" opacity="0.8" />
              <circle cx="480" cy="62" r="2" fill="#fff8eb" opacity="0.7" />
              <circle cx="640" cy="34" r="1.6" fill="#fff8eb" opacity="0.75" />

              {/* Layered Distant Hills */}
              <path
                d="M0 190 Q160 120 340 175 T700 150 L800 175 L800 260 L0 260 Z"
                fill={current.hill}
                opacity="0.72"
              />
              <path
                d="M0 215 Q220 170 460 210 T800 195 L800 260 L0 260 Z"
                fill={current.hill}
              />

              {/* Tiny glowing village windows */}
              <rect x="210" y="198" width="4" height="5" fill={current.accent} opacity="0.8" />
              <rect x="220" y="200" width="4" height="5" fill={current.accent} opacity="0.6" />
              <rect x="540" y="196" width="5" height="5" fill={current.accent} opacity="0.75" />
            </svg>

            {/* Brass Window Reflection Mullion */}
            <div className="pointer-events-none absolute inset-x-0 top-1/2 h-px bg-[#e09f5a]/20" />
            <span className="absolute bottom-3 start-4 rounded-lg bg-[#18100d]/75 px-3 py-1 text-xs text-[#f6ead9] backdrop-blur-sm">
              {current.name}
            </span>
          </div>
        </div>

        {/* Ticket-Style Station Selector */}
        <div
          role="tablist"
          aria-label="محطات قطار منتصف الليل"
          className="grid grid-cols-2 gap-2.5 sm:grid-cols-4"
        >
          {STATIONS.map((st, idx) => {
            const active = idx === stationIdx;
            return (
              <button
                key={st.name}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => selectStation(idx)}
                className={`min-h-11 rounded-xl border px-3 text-xs transition-colors sm:text-sm ${
                  active
                    ? "border-[#e09f5a] bg-[#2e1e17] text-[#f6ead9]"
                    : "border-[#e09f5a]/22 bg-[#201511] text-[#a89180] hover:border-[#e09f5a]/50 hover:text-[#f6ead9]"
                }`}
              >
                {st.name}
              </button>
            );
          })}
        </div>

        {/* Active Station Poetic Vignette */}
        <div className="border-s-2 border-[#e09f5a]/55 ps-5 text-start">
          <p className="font-poetic text-xl leading-relaxed text-[#f6ead9] sm:text-2xl">
            {stage.content.bodyLines[stationIdx]}
          </p>
          <p className="mt-2 text-xs text-[#a89180]">{stage.content.whisper}</p>
        </div>
      </div>

      <footer className="mx-auto mt-8 flex w-full max-w-5xl items-center justify-between gap-3 border-t border-[#e09f5a]/20 pt-4">
        <button
          type="button"
          onClick={onPrev}
          className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-[#e09f5a]/30 px-4 text-xs text-[#f6ead9] hover:border-[#e09f5a] sm:text-sm"
        >
          <ArrowRight className="h-4 w-4" strokeWidth={1.6} />
          <span>السابق</span>
        </button>

        <button
          type="button"
          onClick={onOpenAtlas}
          className="inline-flex min-h-11 items-center gap-2 text-xs text-[#a89180] hover:text-[#f6ead9]"
        >
          <Compass className="h-4 w-4 text-[#e09f5a]" />
          <span>٠٦ / ١٠</span>
        </button>

        <button
          type="button"
          onClick={onNext}
          className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-[#e09f5a] px-5 text-xs font-medium text-[#18100d] hover:bg-[#ebb478] sm:text-sm"
        >
          <span>التالي: الزجاج المعشّق</span>
          <ArrowLeft className="h-4 w-4" strokeWidth={1.7} />
        </button>
      </footer>
    </section>
  );
}
