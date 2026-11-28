"use client";

import React, { useState } from "react";
import { ArrowLeft, ArrowRight, Compass } from "lucide-react";
import { V2StageProps } from "./Stage01EclipseOpening";
import { qamariAudio } from "@/lib/audio-engine";
import { ShareTriggerButton } from "@/components/sharing/ShareTriggerButton";

const TARGETS = [
  { angle: 60, label: "٦٠° · نجم الضحكة" },
  { angle: 180, label: "١٨٠° · مدار الأمان" },
  { angle: 300, label: "٣٠٠° · نجم التفرد" },
];

/**
 * STAGE 02 — THE BRASS ASTROLABE OBSERVATORY
 * Prussian ink & engraved antique brass layout where rotating the astrolabe rete
 * aligns three celestial azimuth targets to unlock each reading.
 */
export function Stage02BrassAstrolabe({
  stage,
  onNext,
  onPrev,
  onOpenAtlas,
}: V2StageProps) {
  const [angle, setAngle] = useState(0);
  const [unlocked, setUnlocked] = useState<number[]>([]);

  const handleAngle = (nextAngle: number) => {
    setAngle(nextAngle);
    TARGETS.forEach((t, idx) => {
      if (Math.abs(nextAngle - t.angle) <= 10 && !unlocked.includes(idx)) {
        qamariAudio.playNote(392 + idx * 88);
        setUnlocked((prev) => [...prev, idx]);
      }
    });
  };

  return (
    <section
      aria-label={stage.titleAr}
      className="relative flex min-h-dvh w-full flex-col justify-between bg-[#0a1622] px-5 pt-24 pb-12 text-[#f3ead8] sm:px-12 lg:px-20"
    >
      {/* Subtle architectural brass gridlines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #d4a459 1px, transparent 1px), linear-gradient(to bottom, #d4a459 1px, transparent 1px)",
          backgroundSize: "72px 72px",
        }}
      />

      <div className="relative z-10 mx-auto grid w-full max-w-6xl flex-1 grid-cols-1 items-center gap-10 lg:grid-cols-12">
        {/* Interactive Engraved Brass Astrolabe */}
        <div className="flex flex-col items-center gap-5 lg:col-span-5">
          <div className="relative h-64 w-64 sm:h-72 sm:w-72">
            <svg viewBox="0 0 260 260" className="h-full w-full" aria-hidden="true">
              <circle cx="130" cy="130" r="118" fill="#0d1d2d" stroke="#d4a459" strokeWidth="1.5" strokeOpacity="0.6" />
              <circle cx="130" cy="130" r="96" fill="none" stroke="#d4a459" strokeWidth="0.9" strokeDasharray="3 6" strokeOpacity="0.45" />
              <circle cx="130" cy="130" r="64" fill="none" stroke="#8ea3b5" strokeWidth="0.8" strokeOpacity="0.35" />

              {/* Target markers on outer rim */}
              {TARGETS.map((t, idx) => {
                const rad = ((t.angle - 90) * Math.PI) / 180;
                const x = 130 + Math.cos(rad) * 106;
                const y = 130 + Math.sin(rad) * 106;
                const isDone = unlocked.includes(idx);
                return (
                  <circle
                    key={t.angle}
                    cx={x}
                    cy={y}
                    r={isDone ? 6.5 : 4.5}
                    fill={isDone ? "#d4a459" : "#223b54"}
                    stroke="#d4a459"
                    strokeWidth="1.2"
                  />
                );
              })}

              {/* Rotating Brass Rete Pointer */}
              <g
                style={{
                  transform: `rotate(${angle}deg)`,
                  transformOrigin: "130px 130px",
                  transition: "transform 180ms ease-out",
                }}
              >
                <line x1="130" y1="130" x2="130" y2="24" stroke="#d4a459" strokeWidth="2.2" />
                <polygon points="130,18 125,30 135,30" fill="#f3ead8" />
                <circle cx="130" cy="130" r="8" fill="#d4a459" />
              </g>
            </svg>
          </div>

          <div className="w-full max-w-xs space-y-3">
            <div className="flex items-center justify-between text-xs text-[#8ea3b5]">
              <span>أديري قرص الأسطرلاب</span>
              <span className="tabular-nums text-[#d4a459]">{angle}°</span>
            </div>
            <input
              type="range"
              min={0}
              max={360}
              step={5}
              value={angle}
              onChange={(e) => handleAngle(Number(e.target.value))}
              aria-label="تدوير قرص الأسطرلاب"
              className="qamari-slider w-full"
            />
            <div className="grid grid-cols-3 gap-2">
              {TARGETS.map((t, idx) => {
                const isDone = unlocked.includes(idx);
                return (
                  <button
                    key={t.angle}
                    type="button"
                    onClick={() => handleAngle(t.angle)}
                    className={`min-h-11 rounded-xl border px-2 text-xs transition-colors ${
                      isDone
                        ? "border-[#d4a459] bg-[#162b40] text-[#f3ead8]"
                        : "border-[#d4a459]/30 bg-[#0d1c2b] text-[#8ea3b5] hover:border-[#d4a459]/70"
                    }`}
                  >
                    {t.angle}°
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Observatory Readings Column */}
        <div className="space-y-6 text-start lg:col-span-7">
          <div className="flex items-center justify-between gap-3">
            <span className="text-xs font-medium text-[#d4a459]">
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

          <h2 className="font-poetic text-3xl text-[#f3ead8] sm:text-4xl">
            {stage.content.headline}
          </h2>

          <div className="divide-y divide-[#d4a459]/20 border-y border-[#d4a459]/20">
            {stage.content.bodyLines.map((line, idx) => {
              const isUnlocked = unlocked.includes(idx);
              return (
                <div key={idx} className="py-4">
                  <div className="mb-1 flex items-center justify-between text-xs">
                    <span className="text-[#d4a459]">{TARGETS[idx]?.label}</span>
                    <span className="text-[#8ea3b5]">
                      {isUnlocked ? "تم الرصد" : "أديري القرص للرصد"}
                    </span>
                  </div>
                  <p
                    className={`font-narrative text-base transition-opacity duration-500 ${
                      isUnlocked ? "text-[#f3ead8] opacity-100" : "text-[#8ea3b5]/45 opacity-60"
                    }`}
                  >
                    {isUnlocked ? line : "اضبطي الأسطرلاب على الزاوية المحددة لقراءة هذا السطر..."}
                  </p>
                </div>
              );
            })}
          </div>

          {unlocked.length === 3 && (
            <p className="font-handwritten text-2xl text-[#d4a459]">
              {stage.content.whisper}
            </p>
          )}
        </div>
      </div>

      {/* Observatory Navigation Footer */}
      <footer className="relative z-10 mx-auto mt-8 flex w-full max-w-6xl items-center justify-between gap-3 border-t border-[#d4a459]/20 pt-4">
        <button
          type="button"
          onClick={onPrev}
          className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-[#d4a459]/30 px-4 text-xs text-[#f3ead8] hover:border-[#d4a459] sm:text-sm"
        >
          <ArrowRight className="h-4 w-4" strokeWidth={1.6} />
          <span>السابق</span>
        </button>

        <button
          type="button"
          onClick={onOpenAtlas}
          className="inline-flex min-h-11 items-center gap-2 text-xs text-[#8ea3b5] hover:text-[#f3ead8]"
        >
          <Compass className="h-4 w-4 text-[#d4a459]" />
          <span>٠٢ / ١٠</span>
        </button>

        <button
          type="button"
          onClick={onNext}
          className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-[#d4a459] px-5 text-xs font-medium text-[#0a1622] hover:bg-[#e5ba73] sm:text-sm"
        >
          <span>التالي: مكتب الرسائل</span>
          <ArrowLeft className="h-4 w-4" strokeWidth={1.7} />
        </button>
      </footer>
    </section>
  );
}
