"use client";

import React, { useState } from "react";
import { ArrowLeft, ArrowRight, Compass } from "lucide-react";
import { V2StageProps } from "./Stage01EclipseOpening";
import { qamariAudio } from "@/lib/audio-engine";
import { ShareTriggerButton } from "@/components/sharing/ShareTriggerButton";

const GLASS_PETALS = [
  { color: "#3b6eb5", label: "اللازورد" },
  { color: "#d89c42", label: "العنبر" },
  { color: "#b5485b", label: "الياقوت" },
  { color: "#3a8c74", label: "الزمرد" },
  { color: "#5e74b8", label: "النيلج" },
  { color: "#c97a8c", label: "الورد" },
];

/**
 * STAGE 07 — ANDALUSIAN STAINED-GLASS ROSE WINDOW
 * Illuminating 6 leaded glass segments casts colored light and assembles
 * a 6-line original Arabic poem.
 */
export function Stage07StainedGlass({
  stage,
  onNext,
  onPrev,
  onOpenAtlas,
}: V2StageProps) {
  const [lit, setLit] = useState<number[]>([0]);

  const togglePetal = (idx: number) => {
    qamariAudio.playNote(349.23 + idx * 52);
    setLit((prev) => (prev.includes(idx) ? prev : [...prev, idx]));
  };

  const lightAll = () => {
    qamariAudio.playSfx("bloom");
    setLit([0, 1, 2, 3, 4, 5]);
  };

  return (
    <section
      aria-label={stage.titleAr}
      className="relative flex min-h-dvh w-full flex-col justify-between bg-[#11131a] px-5 pt-24 pb-12 text-[#f4efe4] sm:px-12 lg:px-20"
    >
      <div className="mx-auto grid w-full max-w-6xl flex-1 grid-cols-1 items-center gap-10 lg:grid-cols-12">
        {/* Interactive Architectural Rose Window */}
        <div className="flex flex-col items-center gap-5 lg:col-span-5">
          <div className="relative h-64 w-64 sm:h-72 sm:w-72">
            <svg viewBox="0 0 260 260" className="h-full w-full">
              <circle cx="130" cy="130" r="122" fill="#181b26" stroke="#e5a94c" strokeWidth="2" strokeOpacity="0.45" />
              {GLASS_PETALS.map((p, idx) => {
                const startDeg = idx * 60 - 90;
                const endDeg = startDeg + 56;
                const rOuter = 112;
                const rInner = 34;
                const sRad = (startDeg * Math.PI) / 180;
                const eRad = (endDeg * Math.PI) / 180;
                const x1 = 130 + rOuter * Math.cos(sRad);
                const y1 = 130 + rOuter * Math.sin(sRad);
                const x2 = 130 + rOuter * Math.cos(eRad);
                const y2 = 130 + rOuter * Math.sin(eRad);
                const x3 = 130 + rInner * Math.cos(eRad);
                const y3 = 130 + rInner * Math.sin(eRad);
                const x4 = 130 + rInner * Math.cos(sRad);
                const y4 = 130 + rInner * Math.sin(sRad);
                const isLit = lit.includes(idx);

                return (
                  <path
                    key={p.label}
                    d={`M ${x1} ${y1} A ${rOuter} ${rOuter} 0 0 1 ${x2} ${y2} L ${x3} ${y3} A ${rInner} ${rInner} 0 0 0 ${x4} ${y4} Z`}
                    fill={p.color}
                    fillOpacity={isLit ? 0.88 : 0.16}
                    stroke="#0d0f14"
                    strokeWidth="3"
                    onClick={() => togglePetal(idx)}
                    className="cursor-pointer transition-opacity duration-300 hover:opacity-95"
                  />
                );
              })}
              <circle cx="130" cy="130" r="24" fill="#e5a94c" fillOpacity={lit.length === 6 ? 0.9 : 0.25} />
            </svg>
          </div>

          <div className="flex flex-wrap justify-center gap-2">
            {GLASS_PETALS.map((p, idx) => (
              <button
                key={p.label}
                type="button"
                onClick={() => togglePetal(idx)}
                className="min-h-11 rounded-xl border px-3 text-xs transition-colors"
                style={{
                  borderColor: lit.includes(idx) ? p.color : "rgba(244,239,228,0.14)",
                  backgroundColor: lit.includes(idx) ? `${p.color}30` : "transparent",
                }}
              >
                {p.label}
              </button>
            ))}
            {lit.length < 6 && (
              <button
                type="button"
                onClick={lightAll}
                className="min-h-11 rounded-xl border border-[#e5a94c]/40 px-3 text-xs text-[#e5a94c]"
              >
                أضيئي الكل
              </button>
            )}
          </div>
        </div>

        {/* Assembled Arabic Light Poem */}
        <div className="space-y-6 text-start lg:col-span-7">
          <div className="flex items-center justify-between gap-3">
            <span className="text-xs font-medium text-[#e5a94c]">
              {stage.content.eyebrow}
            </span>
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

          <h2 className="font-poetic text-3xl text-[#f4efe4] sm:text-4xl">
            {stage.content.headline}
          </h2>

          <div className="space-y-3 border-s border-[#e5a94c]/35 ps-5">
            {stage.content.bodyLines.map((verse, idx) => {
              const isLit = lit.includes(idx);
              return (
                <p
                  key={idx}
                  className={`font-poetic text-xl transition-all duration-500 sm:text-2xl ${
                    isLit ? "text-[#f4efe4] opacity-100" : "text-[#9ea2b0]/30 opacity-45"
                  }`}
                >
                  {isLit ? verse : "— أضيئي الزجاج ليظهر البيت —"}
                </p>
              );
            })}
          </div>

          {lit.length === 6 && (
            <p className="font-handwritten text-2xl text-[#e5a94c]">
              {stage.content.whisper}
            </p>
          )}
        </div>
      </div>

      <footer className="mx-auto mt-8 flex w-full max-w-6xl items-center justify-between gap-3 border-t border-[#f4efe4]/12 pt-4">
        <button
          type="button"
          onClick={onPrev}
          className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-[#f4efe4]/20 px-4 text-xs text-[#f4efe4] hover:border-[#e5a94c] sm:text-sm"
        >
          <ArrowRight className="h-4 w-4" strokeWidth={1.6} />
          <span>السابق</span>
        </button>

        <button
          type="button"
          onClick={onOpenAtlas}
          className="inline-flex min-h-11 items-center gap-2 text-xs text-[#9ea2b0] hover:text-[#f4efe4]"
        >
          <Compass className="h-4 w-4 text-[#e5a94c]" />
          <span>٠٧ / ١٠</span>
        </button>

        <button
          type="button"
          onClick={onNext}
          className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-[#e5a94c] px-5 text-xs font-medium text-[#11131a] hover:bg-[#f0be6a] sm:text-sm"
        >
          <span>التالي: مرآة الضباب</span>
          <ArrowLeft className="h-4 w-4" strokeWidth={1.7} />
        </button>
      </footer>
    </section>
  );
}
