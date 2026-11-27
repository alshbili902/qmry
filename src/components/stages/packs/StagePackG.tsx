"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Camera,
  Calendar,
  Flame,
  Hourglass,
  Leaf,
  Lightbulb,
  Radio,
  Scroll,
  Search,
  Sparkles,
  Trees,
} from "lucide-react";
import { StageRendererProps, StageShell } from "@/components/stages/StageShell";
import { qamariAudio } from "@/lib/audio-engine";
import { toArabicDigits } from "@/lib/format-ar";

/**
 * STAGE PACK G — Stages 80 through 91 (12 Completely Distinct Worlds & Mechanics)
 */
export function StagePackG({ page }: StageRendererProps) {
  const n = page.pageNumber;

  const [dimmedLights, setDimmedLights] = useState<number[]>([]);
  const [leavesHung, setLeavesHung] = useState(0);
  const [butterfliesFree, setButterfliesFree] = useState(false);
  const [photoDev, setPhotoDev] = useState(15);
  const [fireStoked, setFireStoked] = useState(1);
  const [loupePart, setLoupePart] = useState(0);
  const [hourglassFlipped, setHourglassFlipped] = useState(false);
  const [mirrorWiped, setMirrorWiped] = useState(false);
  const [trailPick, setTrailPick] = useState<number | null>(null);
  const [morseCount, setMorseCount] = useState(0);
  const [scrollWidth, setScrollWidth] = useState(30);
  const [seasonIdx, setSeasonIdx] = useState(0);

  switch (n) {
    // ── STAGE 80: Dimming Theater Footlights ──
    case 80:
      return (
        <StageShell
          page={page}
          conceptTag="أضواء المسرح الخافتة"
          backdropCss="radial-gradient(ellipse at 50% 25%, #232c52 0%, #050712 68%)"
          accentColor="#b4c3f0"
        >
          <div className="mx-auto max-w-2xl space-y-6 text-center">
            <h2 className="font-poetic text-3xl text-ivory sm:text-4xl">{page.title}</h2>
            <div className="flex justify-center gap-4">
              {[0, 1, 2].map((l) => {
                const off = dimmedLights.includes(l);
                return (
                  <button
                    key={l}
                    type="button"
                    onClick={() => {
                      qamariAudio.playSfx("transition");
                      setDimmedLights((p) => (p.includes(l) ? p : [...p, l]));
                    }}
                    className={`flex h-14 w-14 items-center justify-center rounded-full border ${
                      off ? "border-hairline bg-void text-slate-quiet" : "border-champagne bg-champagne/25 text-champagne"
                    }`}
                    aria-label={`تخفيف المصباح ${toArabicDigits(l + 1)}`}
                  >
                    <Lightbulb className="h-5 w-5" />
                  </button>
                );
              })}
            </div>
            <p className="font-poetic text-2xl text-ivory">{page.mainLine}</p>
            {dimmedLights.length === 3 && <p className="font-handwritten text-2xl text-champagne">{page.whisper}</p>}
          </div>
        </StageShell>
      );

    // ── STAGE 81: Golden Gratitude Tree ──
    case 81:
      return (
        <StageShell
          page={page}
          conceptTag="شجرة الامتنان الذهبية"
          backdropCss="radial-gradient(circle at 50% 35%, #292a4c 0%, #060812 68%)"
          accentColor="#dfc18a"
        >
          <div className="mx-auto max-w-xl space-y-6 text-center">
            <h2 className="font-poetic text-3xl text-ivory sm:text-4xl">{page.title}</h2>
            <div className="flex flex-col items-center gap-4 rounded-3xl border border-hairline-gold bg-[#0b0f22] p-8">
              <div className="flex gap-3">
                {[0, 1, 2].map((i) => (
                  <Leaf
                    key={i}
                    className={`h-9 w-9 transition-all ${leavesHung > i ? "scale-110 text-champagne" : "text-slate-quiet opacity-30"}`}
                  />
                ))}
              </div>
              <button
                type="button"
                onClick={() => {
                  qamariAudio.playSfx("flowerReveal");
                  setLeavesHung((l) => Math.min(3, l + 1));
                }}
                className="min-h-11 rounded-xl border border-champagne/40 bg-[#141a34] px-5 text-xs text-ivory"
              >
                علّقي ورقة امتنان ذهبية ({toArabicDigits(leavesHung)} / ٣)
              </button>
            </div>
            <p className="font-poetic text-2xl text-ivory">{page.mainLine}</p>
            {leavesHung === 3 && <p className="font-handwritten text-2xl text-champagne">{page.whisper}</p>}
          </div>
        </StageShell>
      );

    // ── STAGE 82: Butterfly Sanctuary Release ──
    case 82:
      return (
        <StageShell
          page={page}
          conceptTag="ملاذ الفراشات المضيئة"
          backdropCss="radial-gradient(circle at 50% 40%, #4b2136 0%, #0b0712 68%)"
          accentColor="#e29eae"
        >
          <div className="mx-auto max-w-2xl space-y-6 text-center">
            <h2 className="font-poetic text-3xl text-ivory sm:text-4xl">{page.title}</h2>
            <button
              type="button"
              onClick={() => {
                qamariAudio.playSfx("flowerReveal");
                setButterfliesFree(true);
              }}
              className="relative mx-auto flex h-44 w-full items-center justify-center overflow-hidden rounded-3xl border border-rose-velvet/35 bg-[#160b18]"
            >
              {butterfliesFree ? (
                <div className="flex gap-8">
                  {[0, 1, 2].map((b) => (
                    <motion.span
                      key={b}
                      animate={{ y: [-12, 12, -12], rotate: [-8, 8, -8] }}
                      transition={{ duration: 2.2 + b * 0.4, repeat: Infinity }}
                      className="text-3xl text-[#f5ccd6]"
                    >
                      ❦
                    </motion.span>
                  ))}
                </div>
              ) : (
                <span className="text-xs text-mist">المسي الغصن لإطلاق الفراشات المضيئة</span>
              )}
            </button>
            <p className="font-poetic text-2xl text-ivory">{page.mainLine}</p>
            {butterfliesFree && <p className="font-handwritten text-2xl text-champagne">{page.whisper}</p>}
          </div>
        </StageShell>
      );

    // ── STAGE 83: Polaroid Moonlight Darkroom Developer ──
    case 83:
      return (
        <StageShell
          page={page}
          conceptTag="غرفة تحميض القمر"
          backdropCss="radial-gradient(circle at 50% 35%, #47321a 0%, #0c0912 68%)"
          accentColor="#e9c484"
        >
          <div className="mx-auto max-w-md space-y-6 text-center">
            <h2 className="font-poetic text-3xl text-ivory sm:text-4xl">{page.title}</h2>
            <div className="rounded-xl border border-[#f5efe6]/25 bg-[#f5efe6]/10 p-4 pb-10">
              <div className="flex h-48 flex-col items-center justify-center rounded-lg bg-[#090b16] p-5">
                <Camera className="mb-3 h-6 w-6 text-[#e9c484]" />
                <p
                  className="font-poetic text-xl text-ivory transition-opacity"
                  style={{ opacity: photoDev / 100 }}
                >
                  {page.mainLine}
                </p>
                {photoDev >= 85 && (
                  <p className="font-handwritten mt-3 text-xl text-[#e9c484]">{page.whisper}</p>
                )}
              </div>
            </div>
            <input
              type="range"
              min={15}
              max={100}
              value={photoDev}
              onChange={(e) => setPhotoDev(Number(e.target.value))}
              aria-label="تحميض الصورة في ضوء القمر"
              className="qamari-slider w-full"
            />
          </div>
        </StageShell>
      );

    // ── STAGE 84: Cozy Stone Fireplace Hearth ──
    case 84:
      return (
        <StageShell
          page={page}
          conceptTag="مدفأة السكون"
          backdropCss={`radial-gradient(circle at 50% 70%, rgba(212,110,58,${0.14 + fireStoked * 0.08}) 0%, #0b0b14 68%)`}
          accentColor="#e9c484"
        >
          <div className="mx-auto max-w-xl space-y-6 text-center">
            <h2 className="font-poetic text-3xl text-ivory sm:text-4xl">{page.title}</h2>
            <button
              type="button"
              onClick={() => {
                qamariAudio.playSfx("transition");
                setFireStoked((f) => Math.min(3, f + 1));
              }}
              className="mx-auto flex h-40 w-52 flex-col items-center justify-center gap-2 rounded-t-[4rem] rounded-b-xl border border-[#e9c484]/40 bg-[#171115]"
            >
              <Flame className="text-[#f0cb8b] transition-transform" size={28 + fireStoked * 10} />
              <span className="text-xs text-mist">أذكي دفء المدفأة ({toArabicDigits(fireStoked)} / ٣)</span>
            </button>
            <p className="font-poetic text-2xl text-ivory">{page.mainLine}</p>
            {fireStoked === 3 && <p className="font-handwritten text-2xl text-[#e9c484]">{page.whisper}</p>}
          </div>
        </StageShell>
      );

    // ── STAGE 85: Watchmaker's Magnifying Loupe ──
    case 85: {
      const parts = [
        { label: "الترس الذهبي", note: page.mainLine },
        { label: "عقرب الثواني", note: page.secondLine },
        { label: "قلب الساعة", note: page.whisper },
      ];
      return (
        <StageShell
          page={page}
          conceptTag="عدسة صانع الساعات"
          backdropCss="radial-gradient(circle at 45% 35%, #342152 0%, #0a0814 68%)"
          accentColor="#c9b3e8"
        >
          <div className="mx-auto max-w-2xl space-y-6 text-center">
            <h2 className="font-poetic text-3xl text-ivory sm:text-4xl">{page.title}</h2>
            <div className="flex flex-wrap justify-center gap-2.5">
              {parts.map((pt, i) => (
                <button
                  key={pt.label}
                  type="button"
                  onClick={() => {
                    qamariAudio.playNote(349.23 + i * 70);
                    setLoupePart(i);
                  }}
                  className={`inline-flex min-h-11 items-center gap-2 rounded-xl border px-4 text-xs ${
                    loupePart === i ? "border-[#c9b3e8] bg-[#211638] text-ivory" : "border-hairline text-mist"
                  }`}
                >
                  <Search className="h-3.5 w-3.5" />
                  <span>{pt.label}</span>
                </button>
              ))}
            </div>
            <div className="rounded-3xl border border-[#c9b3e8]/30 bg-[#120e20] p-8">
              <p className="font-poetic text-2xl text-ivory">{parts[loupePart].note}</p>
            </div>
          </div>
        </StageShell>
      );
    }

    // ── STAGE 86: Flipping Cosmic Hourglass ──
    case 86:
      return (
        <StageShell
          page={page}
          conceptTag="ساعة الرمل الكونية"
          backdropCss="radial-gradient(circle at 50% 40%, #262e54 0%, #070914 68%)"
          accentColor="#dfc18a"
        >
          <div className="mx-auto max-w-xl space-y-6 text-center">
            <h2 className="font-poetic text-3xl text-ivory sm:text-4xl">{page.title}</h2>
            <button
              type="button"
              onClick={() => {
                qamariAudio.playSfx("transition");
                setHourglassFlipped((f) => !f);
              }}
              className="mx-auto flex h-40 w-40 items-center justify-center rounded-full border border-champagne/45 bg-[#0e1328]"
            >
              <Hourglass
                className="h-14 w-14 text-champagne transition-transform duration-700"
                style={{ transform: hourglassFlipped ? "rotate(180deg)" : "rotate(0deg)" }}
                strokeWidth={1.3}
              />
            </button>
            <p className="font-poetic text-2xl text-ivory">{page.mainLine}</p>
            {hourglassFlipped && <p className="font-handwritten text-2xl text-champagne">{page.whisper}</p>}
          </div>
        </StageShell>
      );

    // ── STAGE 87: Mysterious Antique Silver Mirror ──
    case 87:
      return (
        <StageShell
          page={page}
          conceptTag="المرآة الفضية الغامضة"
          backdropCss="radial-gradient(circle at 50% 35%, #194542 0%, #061015 68%)"
          accentColor="#9ad6c3"
        >
          <div className="mx-auto max-w-md space-y-6 text-center">
            <h2 className="font-poetic text-3xl text-ivory sm:text-4xl">{page.title}</h2>
            <button
              type="button"
              onClick={() => {
                qamariAudio.playSfx("flowerReveal");
                setMirrorWiped(true);
              }}
              className="relative mx-auto flex h-72 w-56 flex-col items-center justify-center rounded-[50%] border-2 border-[#9ad6c3]/50 bg-gradient-to-b from-[#173539] to-[#08131a] p-6"
            >
              <p className={`font-poetic text-xl transition-all duration-700 ${mirrorWiped ? "text-ivory blur-0" : "text-ivory/30 blur-md"}`}>
                {page.mainLine}
              </p>
              {mirrorWiped && <p className="font-handwritten mt-3 text-xl text-champagne">{page.whisper}</p>}
              {!mirrorWiped && <span className="mt-3 text-xs text-[#9ad6c3]">امسحي البخار عن المرآة</span>}
            </button>
          </div>
        </StageShell>
      );

    // ── STAGE 88: Dual-Path Enchanted Forest Fork ──
    case 88:
      return (
        <StageShell
          page={page}
          conceptTag="مفترق الغابة المسحورة"
          backdropCss="radial-gradient(ellipse at 50% 35%, #4a1c2e 0%, #0b0710 68%)"
          accentColor="#e395a6"
        >
          <div className="mx-auto max-w-2xl space-y-6 text-start">
            <h2 className="font-poetic text-3xl text-ivory sm:text-4xl">{page.title}</h2>
            <p className="font-poetic text-2xl text-mist">{page.mainLine}</p>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {(page.choices ?? []).map((c, idx) => (
                <button
                  key={c.label}
                  type="button"
                  onClick={() => {
                    qamariAudio.playSfx("flowerReveal");
                    setTrailPick(idx);
                  }}
                  className={`flex min-h-20 items-center gap-3 rounded-2xl border p-4 text-start text-sm ${
                    trailPick === idx ? "border-[#e395a6] bg-[#29101c] text-ivory" : "border-hairline text-mist"
                  }`}
                >
                  <Trees className="h-5 w-5 shrink-0 text-[#e395a6]" />
                  <span>{c.label}</span>
                </button>
              ))}
            </div>
            {trailPick !== null && page.choices?.[trailPick] && (
              <div className="surface-letter rounded-2xl p-6">
                <p className="font-poetic text-2xl text-ivory">{page.choices[trailPick].reply}</p>
              </div>
            )}
          </div>
        </StageShell>
      );

    // ── STAGE 89: Sea Buoy Morse Light Signal ──
    case 89:
      return (
        <StageShell
          page={page}
          conceptTag="إشارة الضوء البحرية"
          backdropCss="radial-gradient(ellipse at 50% 40%, #153460 0%, #050b18 68%)"
          accentColor="#9ec4ec"
        >
          <div className="mx-auto max-w-xl space-y-6 text-center">
            <h2 className="font-poetic text-3xl text-ivory sm:text-4xl">{page.title}</h2>
            <button
              type="button"
              onClick={() => {
                qamariAudio.playNote(523.25);
                setMorseCount((m) => Math.min(3, m + 1));
              }}
              className="mx-auto flex h-32 w-32 flex-col items-center justify-center gap-2 rounded-full border border-[#9ec4ec]/50 bg-[#0d1f3e]"
            >
              <Radio className="h-9 w-9 text-[#9ec4ec]" />
              <span className="tabular-nums text-xs text-ivory">ومضة {toArabicDigits(morseCount)} / ٣</span>
            </button>
            <p className="font-poetic text-2xl text-ivory">{page.mainLine}</p>
            {morseCount >= 3 && <p className="font-handwritten text-2xl text-champagne">{page.whisper}</p>}
          </div>
        </StageShell>
      );

    // ── STAGE 90: Unrolling Crimson & Gold Silk Scroll ──
    case 90:
      return (
        <StageShell
          page={page}
          conceptTag="المخطوطة الحريرية"
          backdropCss="radial-gradient(ellipse at 50% 30%, #3a3022 0%, #0b0a12 68%)"
          accentColor="#ece0cc"
        >
          <div className="mx-auto max-w-2xl space-y-6 text-center">
            <h2 className="font-poetic text-3xl text-ivory sm:text-4xl">{page.title}</h2>
            <div
              className="mx-auto overflow-hidden rounded-2xl border-y-2 border-champagne/50 bg-[#1a1520] p-6 transition-all duration-300"
              style={{ width: `${scrollWidth}%`, minWidth: "240px" }}
            >
              <Scroll className="mx-auto mb-2 h-6 w-6 text-champagne" />
              <p className="font-poetic text-xl text-ivory sm:text-2xl">{page.mainLine}</p>
              {scrollWidth >= 85 && <p className="font-handwritten mt-3 text-2xl text-champagne">{page.whisper}</p>}
            </div>
            <input
              type="range"
              min={30}
              max={100}
              value={scrollWidth}
              onChange={(e) => setScrollWidth(Number(e.target.value))}
              aria-label="فرد المخطوطة الحريرية"
              className="qamari-slider w-64"
            />
          </div>
        </StageShell>
      );

    // ── STAGE 91: 90-Night Celestial Calendar Wheel ──
    default: {
      const seasons = ["شتاء القمر", "ربيع الورد", "صيف النجوم", "خريف السكينة"];
      return (
        <StageShell
          page={page}
          conceptTag="تقويم التسعين ليلة"
          backdropCss="radial-gradient(circle at 50% 30%, #272f5c 0%, #060916 68%)"
          accentColor="#dfc18a"
        >
          <div className="mx-auto max-w-2xl space-y-6 text-center">
            <h2 className="font-poetic text-3xl text-ivory sm:text-4xl">{page.title}</h2>
            <div className="flex flex-wrap justify-center gap-2">
              {seasons.map((s, idx) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => {
                    qamariAudio.playSfx("transition");
                    setSeasonIdx(idx);
                  }}
                  className={`inline-flex min-h-10 items-center gap-1.5 rounded-xl border px-4 text-xs ${
                    seasonIdx === idx ? "border-champagne bg-[#181e3b] text-champagne" : "border-hairline text-mist"
                  }`}
                >
                  <Calendar className="h-3.5 w-3.5" />
                  <span>{s}</span>
                </button>
              ))}
            </div>
            <p className="font-poetic text-2xl text-ivory">{page.mainLine}</p>
            <p className="font-poetic text-xl text-champagne">{page.secondLine}</p>
            <p className="text-sm text-mist">{page.whisper}</p>
          </div>
        </StageShell>
      );
    }
  }
}
