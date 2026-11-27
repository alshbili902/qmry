"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Clock,
  Eye,
  Flower2,
  Footprints,
  Lock,
  LockOpen,
  Palette,
  Sparkles,
} from "lucide-react";
import { StageRendererProps, StageShell } from "@/components/stages/StageShell";
import { qamariAudio } from "@/lib/audio-engine";
import { toArabicDigits } from "@/lib/format-ar";

/**
 * STAGE PACK H — Stages 92 through 99 (8 Final Approach Worlds Leading to Stage 100!)
 */
export function StagePackH({ page }: StageRendererProps) {
  const n = page.pageNumber;

  const [clocheLifted, setClocheLifted] = useState(false);
  const [clockHour, setClockHour] = useState(9);
  const [domeOpen, setDomeOpen] = useState(false);
  const [skyTint, setSkyTint] = useState("#dfc18a");
  const [safeCombo, setSafeCombo] = useState<string[]>([]);
  const [glissNotes, setGlissNotes] = useState<number[]>([]);
  const [nameStars, setNameStars] = useState<number[]>([]);
  const [marbleSteps, setMarbleSteps] = useState(1);

  switch (n) {
    // ── STAGE 92: Enchanted Crystal Bell Jar Rose ──
    case 92:
      return (
        <StageShell
          page={page}
          conceptTag="زهرة القبة الزجاجية"
          backdropCss="radial-gradient(circle at 50% 35%, #522038 0%, #0b0712 68%)"
          accentColor="#e29eae"
        >
          <div className="mx-auto max-w-xl space-y-6 text-center">
            <h2 className="font-poetic text-3xl text-ivory sm:text-4xl">{page.title}</h2>
            <button
              type="button"
              onClick={() => {
                qamariAudio.playSfx("flowerReveal");
                setClocheLifted((c) => !c);
              }}
              className="relative mx-auto flex h-56 w-44 flex-col items-center justify-end overflow-hidden rounded-t-full border border-ivory/35 bg-[#1b0e1c] pb-8"
            >
              <Flower2 className={`h-16 w-16 transition-transform duration-700 ${clocheLifted ? "scale-125 text-[#f7d1db]" : "text-rose-velvet"}`} />
              {!clocheLifted && (
                <span className="mt-3 text-xs text-mist">ارفعي القبة الزجاجية</span>
              )}
            </button>
            <p className="font-poetic text-2xl text-ivory">{page.mainLine}</p>
            {clocheLifted && <p className="font-handwritten text-2xl text-champagne">{page.whisper}</p>}
          </div>
        </StageShell>
      );

    // ── STAGE 93: Celestial Midnight Clock (9 -> 12) ──
    case 93:
      return (
        <StageShell
          page={page}
          conceptTag="ساعة منتصف الليل"
          backdropCss="radial-gradient(circle at 50% 40%, #242b40 0%, #070912 68%)"
          accentColor="#d8dce8"
        >
          <div className="mx-auto max-w-xl space-y-6 text-center">
            <h2 className="font-poetic text-3xl text-ivory sm:text-4xl">{page.title}</h2>
            <button
              type="button"
              onClick={() => {
                qamariAudio.playNote(clockHour === 11 ? 587.33 : 392);
                setClockHour((h) => (h >= 12 ? 9 : h + 1));
              }}
              className="mx-auto flex h-44 w-44 flex-col items-center justify-center gap-2 rounded-full border-2 border-champagne/45 bg-[#0f1322]"
            >
              <Clock className="h-12 w-12 text-champagne" />
              <span className="tabular-nums text-sm text-ivory">{toArabicDigits(clockHour)}:٠٠</span>
            </button>
            <p className="font-poetic text-2xl text-ivory">{page.mainLine}</p>
            {clockHour === 12 && <p className="font-handwritten text-2xl text-champagne">{page.whisper}</p>}
          </div>
        </StageShell>
      );

    // ── STAGE 94: Astronomical Observatory Dome Slit ──
    case 94:
      return (
        <StageShell
          page={page}
          conceptTag="قبة المرصد الفلكي"
          backdropCss="radial-gradient(ellipse at 50% 25%, #4d351c 0%, #0b0912 68%)"
          accentColor="#e9c484"
        >
          <div className="mx-auto max-w-2xl space-y-6 text-center">
            <h2 className="font-poetic text-3xl text-ivory sm:text-4xl">{page.title}</h2>
            <div className="relative flex h-56 items-center justify-center overflow-hidden rounded-t-[160px] border border-[#e9c484]/40 bg-[#070915] p-8">
              <div className="space-y-3">
                <p className="font-poetic text-2xl text-ivory">{page.mainLine}</p>
                {domeOpen && <p className="font-handwritten text-2xl text-[#e9c484]">{page.whisper}</p>}
              </div>
              <motion.div
                animate={{ x: domeOpen ? "-88%" : "0%" }}
                className="pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-[#1a1826]"
              />
              <motion.div
                animate={{ x: domeOpen ? "88%" : "0%" }}
                className="pointer-events-none absolute inset-y-0 right-0 w-1/2 bg-[#1a1826]"
              />
              {!domeOpen && (
                <button
                  type="button"
                  onClick={() => {
                    qamariAudio.playSfx("giftOpen");
                    setDomeOpen(true);
                  }}
                  className="relative z-10 inline-flex min-h-11 items-center gap-2 rounded-xl border border-champagne bg-[#141320] px-5 text-xs text-ivory"
                >
                  <Eye className="h-4 w-4 text-champagne" />
                  <span>افتحي نافذة المرصد للمجرة</span>
                </button>
              )}
            </div>
          </div>
        </StageShell>
      );

    // ── STAGE 95: Aurora Tapestry Palette Painter ──
    case 95: {
      const swatches = [
        { name: "نيلي الليل", hex: "#9ec4ec" },
        { name: "ورد الشفق", hex: "#e29eae" },
        { name: "ذهب القمر", hex: "#dfc18a" },
      ];
      return (
        <StageShell
          page={page}
          conceptTag="لوحة ألوان الشفق"
          backdropCss={`radial-gradient(ellipse at 50% 30%, ${skyTint}33 0%, #090814 68%)`}
          accentColor={skyTint}
        >
          <div className="mx-auto max-w-2xl space-y-6 text-center">
            <h2 className="font-poetic text-3xl text-ivory sm:text-4xl">{page.title}</h2>
            <div className="flex justify-center gap-3">
              {swatches.map((sw) => (
                <button
                  key={sw.name}
                  type="button"
                  onClick={() => {
                    qamariAudio.playSfx("transition");
                    setSkyTint(sw.hex);
                  }}
                  style={{ borderColor: skyTint === sw.hex ? sw.hex : "rgba(255,255,255,0.14)" }}
                  className="inline-flex min-h-11 items-center gap-2 rounded-xl border bg-[#110e20] px-4 text-xs text-ivory"
                >
                  <Palette className="h-4 w-4" style={{ color: sw.hex }} />
                  <span>{sw.name}</span>
                </button>
              ))}
            </div>
            <p className="font-poetic text-2xl text-ivory">{page.mainLine}</p>
            <p className="font-poetic text-xl" style={{ color: skyTint }}>{page.secondLine}</p>
            <p className="text-sm text-mist">{page.whisper}</p>
          </div>
        </StageShell>
      );
    }

    // ── STAGE 96: Secret Keepsake Combination Dial ──
    case 96: {
      const symbols = ["☾", "✦", "❀"];
      const unlocked = safeCombo.length === 3;
      return (
        <StageShell
          page={page}
          conceptTag="قفل صندوق الذكريات"
          backdropCss="radial-gradient(circle at 50% 35%, #4d1c2e 0%, #0b0712 68%)"
          accentColor="#e395a6"
        >
          <div className="mx-auto max-w-xl space-y-6 text-center">
            <h2 className="font-poetic text-3xl text-ivory sm:text-4xl">{page.title}</h2>
            <div className="flex justify-center gap-4">
              {symbols.map((sym) => (
                <button
                  key={sym}
                  type="button"
                  onClick={() => {
                    qamariAudio.playNote(440);
                    setSafeCombo((p) => (p.includes(sym) ? p : [...p, sym]));
                  }}
                  className={`flex h-16 w-16 items-center justify-center rounded-2xl border text-2xl ${
                    safeCombo.includes(sym) ? "border-champagne bg-[#2a1220] text-champagne" : "border-hairline text-mist"
                  }`}
                >
                  {sym}
                </button>
              ))}
            </div>
            <div className="surface-letter rounded-2xl p-6">
              <div className="mb-2 flex justify-center text-champagne">
                {unlocked ? <LockOpen className="h-6 w-6" /> : <Lock className="h-6 w-6" />}
              </div>
              <p className="font-poetic text-2xl text-ivory">{page.mainLine}</p>
              {unlocked && <p className="font-handwritten mt-3 text-2xl text-champagne">{page.whisper}</p>}
            </div>
          </div>
        </StageShell>
      );
    }

    // ── STAGE 97: 7-String Celestial Harp Glissando ──
    case 97: {
      const scale = [293.66, 329.63, 349.23, 440.0, 466.16, 523.25, 587.33];
      return (
        <StageShell
          page={page}
          conceptTag="سلم القيثارة السماوية"
          backdropCss="radial-gradient(ellipse at 50% 35%, #164844 0%, #061015 68%)"
          accentColor="#9ad6c3"
        >
          <div className="mx-auto max-w-2xl space-y-6 text-center">
            <h2 className="font-poetic text-3xl text-ivory sm:text-4xl">{page.title}</h2>
            <div className="flex items-end justify-center gap-2.5">
              {scale.map((hz, i) => (
                <button
                  key={hz}
                  type="button"
                  onClick={() => {
                    qamariAudio.playNote(hz);
                    setGlissNotes((p) => (p.includes(i) ? p : [...p, i]));
                  }}
                  style={{ height: `${80 + i * 16}px` }}
                  className={`w-10 rounded-t-xl border transition-colors ${
                    glissNotes.includes(i) ? "border-[#9ad6c3] bg-[#9ad6c3]/25" : "border-hairline bg-[#0a1c20]"
                  }`}
                  aria-label={`وتر ${toArabicDigits(i + 1)}`}
                />
              ))}
            </div>
            <p className="font-poetic text-2xl text-ivory">{page.mainLine}</p>
            {glissNotes.length >= 4 && <p className="font-handwritten text-2xl text-champagne">{page.whisper}</p>}
          </div>
        </StageShell>
      );
    }

    // ── STAGE 98: Qamari Name Star-Mapper ──
    case 98: {
      const letters = ["ق", "م", "ر", "ي"];
      return (
        <StageShell
          page={page}
          conceptTag="كوكبة اسم قمري"
          backdropCss="radial-gradient(ellipse at 50% 30%, #153462 0%, #050a18 68%)"
          accentColor="#9ec4ec"
        >
          <div className="mx-auto max-w-2xl space-y-6 text-center">
            <h2 className="font-poetic text-3xl text-ivory sm:text-4xl">{page.title}</h2>
            <div className="flex justify-center gap-4">
              {letters.map((ch, idx) => {
                const lit = nameStars.includes(idx);
                return (
                  <button
                    key={ch}
                    type="button"
                    onClick={() => {
                      qamariAudio.playNote(440 + idx * 75);
                      setNameStars((p) => (p.includes(idx) ? p : [...p, idx]));
                    }}
                    className={`flex h-20 w-20 flex-col items-center justify-center rounded-full border font-poetic text-2xl transition-all ${
                      lit ? "scale-110 border-champagne bg-champagne/20 text-champagne" : "border-hairline text-mist"
                    }`}
                  >
                    <Sparkles className="mb-1 h-4 w-4" />
                    <span>{ch}</span>
                  </button>
                );
              })}
            </div>
            <p className="font-poetic text-2xl text-ivory">{page.mainLine}</p>
            {nameStars.length === 4 && <p className="font-handwritten text-3xl text-champagne">{page.whisper}</p>}
          </div>
        </StageShell>
      );
    }

    // ── STAGE 99: Final Illuminated Marble Threshold Stairway ──
    default:
      return (
        <StageShell
          page={page}
          conceptTag="عتبة البوابة المئة"
          backdropCss="radial-gradient(ellipse at 50% 20%, #4d3a1e 0%, #121226 55%, #050712 100%)"
          accentColor="#dfc18a"
        >
          <div className="mx-auto max-w-2xl space-y-6 text-center">
            <h2 className="font-poetic text-3xl text-ivory sm:text-5xl">{page.title}</h2>
            <div className="space-y-2.5">
              {[3, 2, 1].map((step) => (
                <button
                  key={step}
                  type="button"
                  onClick={() => {
                    qamariAudio.playNote(392 + step * 80);
                    setMarbleSteps(step);
                  }}
                  style={{ width: `${58 + (4 - step) * 14}%` }}
                  className={`mx-auto flex min-h-12 items-center justify-center gap-2 rounded-xl border text-xs transition-colors ${
                    marbleSteps >= step ? "border-champagne bg-champagne/20 text-ivory" : "border-hairline bg-[#0d1124] text-mist"
                  }`}
                >
                  <Footprints className="h-4 w-4 text-champagne" />
                  <span>الدرجة {toArabicDigits(step)} نحو الهدية الأخيرة</span>
                </button>
              ))}
            </div>
            <p className="font-poetic text-2xl text-ivory">{page.mainLine}</p>
            <p className="font-poetic text-xl text-champagne">{page.secondLine}</p>
            {marbleSteps === 3 && <p className="font-handwritten text-2xl text-ivory">{page.whisper}</p>}
          </div>
        </StageShell>
      );
  }
}
