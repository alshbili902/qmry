"use client";

import React, { useState } from "react";
import { ArrowLeft, ArrowRight, Compass, Waves } from "lucide-react";
import { V2StageProps } from "./Stage01EclipseOpening";
import { qamariAudio } from "@/lib/audio-engine";
import { ShareTriggerButton } from "@/components/sharing/ShareTriggerButton";

/**
 * STAGE 05 — SILVER TIDE SHORELINE
 * Coastal midnight-teal horizon & wet sand where scrubbing the tide washes across
 * the shore to uncover 3 shoreline messages.
 */
export function Stage05SilverTide({
  stage,
  onNext,
  onPrev,
  onOpenAtlas,
}: V2StageProps) {
  const [tide, setTide] = useState(15);

  const handleTide = (val: number) => {
    setTide(val);
    if (val === 35 || val === 65 || val === 95) {
      qamariAudio.playNote(329.63 + val * 2);
    }
  };

  const revealedCount = tide >= 85 ? 3 : tide >= 55 ? 2 : tide >= 25 ? 1 : 0;

  return (
    <section
      aria-label={stage.titleAr}
      className="relative flex min-h-dvh w-full flex-col justify-between overflow-hidden bg-[#071a21] px-5 pt-24 pb-12 text-[#eef4f4] sm:px-12 lg:px-20"
    >
      {/* Dynamic Rising Coastal Tide Wave Layer */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-0 transition-[height] duration-300"
        style={{
          height: `${24 + tide * 0.45}%`,
          background:
            "linear-gradient(180deg, rgba(136,201,204,0.22) 0%, rgba(16,66,82,0.58) 28%, rgba(7,26,33,0.95) 100%)",
          borderTop: "1px solid rgba(136,201,204,0.45)",
        }}
      />

      <div className="relative z-10 mx-auto flex w-full max-w-4xl flex-1 flex-col justify-center gap-8">
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-2 text-start">
            <span className="inline-flex items-center gap-2 text-xs font-medium text-[#88c9cc]">
              <Waves className="h-4 w-4" strokeWidth={1.6} />
              <span>{stage.content.eyebrow}</span>
            </span>
            <h2 className="font-poetic text-3xl text-[#eef4f4] sm:text-4xl">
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
              body: stage.content.bodyLines.join("\n"),
              closing: stage.content.whisper,
              sourceRoute: "/v2",
            }}
          />
        </div>

        {/* Shoreline Etched Lines */}
        <div className="space-y-4">
          {stage.content.bodyLines.map((line, idx) => {
            const visible = idx < revealedCount;
            return (
              <div
                key={idx}
                className={`border-s-2 ps-5 transition-all duration-500 ${
                  visible
                    ? "border-[#88c9cc] opacity-100"
                    : "border-[#88c9cc]/15 opacity-30"
                }`}
              >
                <p className="font-poetic text-xl text-[#eef4f4] sm:text-2xl">
                  {visible ? line : "حرّكي المدّ ليكشف الموج هذا السطر..."}
                </p>
              </div>
            );
          })}
        </div>

        {revealedCount === 3 && (
          <p className="font-handwritten text-2xl text-[#88c9cc]">
            {stage.content.whisper}
          </p>
        )}

        {/* Thumb-Friendly Tide Control */}
        <div className="max-w-md space-y-3 pt-2">
          <div className="flex items-center justify-between text-xs text-[#88a7ad]">
            <span>ارتفاع المدّ الفضي</span>
            <span className="tabular-nums text-[#88c9cc]">{tide}%</span>
          </div>
          <input
            type="range"
            min={0}
            max={100}
            value={tide}
            onChange={(e) => handleTide(Number(e.target.value))}
            aria-label="التحكم في ارتفاع المدّ"
            className="qamari-slider w-full"
          />
        </div>
      </div>

      <footer className="relative z-10 mx-auto mt-8 flex w-full max-w-4xl items-center justify-between gap-3 border-t border-[#88c9cc]/20 pt-4">
        <button
          type="button"
          onClick={onPrev}
          className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-[#88c9cc]/30 px-4 text-xs text-[#eef4f4] hover:border-[#88c9cc] sm:text-sm"
        >
          <ArrowRight className="h-4 w-4" strokeWidth={1.6} />
          <span>السابق</span>
        </button>

        <button
          type="button"
          onClick={onOpenAtlas}
          className="inline-flex min-h-11 items-center gap-2 text-xs text-[#88a7ad] hover:text-[#eef4f4]"
        >
          <Compass className="h-4 w-4 text-[#88c9cc]" />
          <span>٠٥ / ١٠</span>
        </button>

        <button
          type="button"
          onClick={onNext}
          className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-[#88c9cc] px-5 text-xs font-medium text-[#071a21] hover:bg-[#a6dcde] sm:text-sm"
        >
          <span>التالي: قطار منتصف الليل</span>
          <ArrowLeft className="h-4 w-4" strokeWidth={1.7} />
        </button>
      </footer>
    </section>
  );
}
