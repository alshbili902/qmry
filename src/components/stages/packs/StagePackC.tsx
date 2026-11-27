"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  BookOpen,
  Coffee,
  Droplets,
  Flame,
  Flower2,
  Lamp,
  Ribbon,
  ScrollText,
  Sparkles,
  Stamp,
  Wine,
} from "lucide-react";
import { StageRendererProps, StageShell } from "@/components/stages/StageShell";
import { qamariAudio } from "@/lib/audio-engine";
import { toArabicDigits } from "@/lib/format-ar";

/**
 * STAGE PACK C — Stages 32 through 43 (12 Completely Distinct Worlds & Mechanics)
 */
export function StagePackC({ page }: StageRendererProps) {
  const n = page.pageNumber;

  const [highlighted, setHighlighted] = useState(false);
  const [bottleOpen, setBottleOpen] = useState(false);
  const [stonesStacked, setStonesStacked] = useState(1);
  const [vellumLifted, setVellumLifted] = useState(false);
  const [teaPoured, setTeaPoured] = useState(0);
  const [ribbonUntied, setRibbonUntied] = useState(false);
  const [sealPressed, setSealPressed] = useState(false);
  const [typedKeys, setTypedKeys] = useState<string[]>([]);
  const [lanternX, setLanternX] = useState(20);
  const [dewDrops, setDewDrops] = useState(0);
  const [prismSplit, setPrismSplit] = useState(false);
  const [roseLayers, setRoseLayers] = useState(1);

  switch (n) {
    // ── STAGE 32: Antique Book Margin Highlighter ──
    case 32:
      return (
        <StageShell
          page={page}
          conceptTag="هامش الكتاب العتيق"
          backdropCss="linear-gradient(155deg, #161426 0%, #090b16 70%)"
          accentColor="#dfc18a"
        >
          <div className="mx-auto grid max-w-4xl grid-cols-1 gap-0 overflow-hidden rounded-3xl border border-champagne/30 bg-[#121324] md:grid-cols-2">
            <div className="border-b border-hairline p-7 text-start md:border-e md:border-b-0">
              <div className="mb-3 flex items-center gap-2 text-xs text-champagne">
                <BookOpen className="h-4 w-4" />
                <span>الصفحة اليمنى · {page.title}</span>
              </div>
              <p className="font-poetic text-2xl leading-relaxed text-ivory">{page.mainLine}</p>
            </div>
            <div className="flex flex-col justify-between p-7 text-start">
              <button
                type="button"
                onClick={() => {
                  qamariAudio.playSfx("letterOpen");
                  setHighlighted((h) => !h);
                }}
                className={`rounded-xl p-4 text-start transition-colors ${
                  highlighted ? "bg-champagne/20 text-ivory ring-1 ring-champagne/50" : "bg-void/40 text-mist hover:text-ivory"
                }`}
              >
                <span className="font-poetic text-2xl">{page.secondLine}</span>
                <span className="mt-2 block text-xs text-champagne">
                  {highlighted ? "تم تظليل السطر الذهبي ✦" : "اضغطي لتظليل السطر في الهامش"}
                </span>
              </button>
              {highlighted && <p className="font-handwritten mt-4 text-2xl text-champagne-soft">{page.whisper}</p>}
            </div>
          </div>
        </StageShell>
      );

    // ── STAGE 33: Glass Message Bottle on Midnight Shore ──
    case 33:
      return (
        <StageShell
          page={page}
          conceptTag="زجاجة على الشاطئ"
          backdropCss="radial-gradient(ellipse at 50% 78%, #1d3a5c 0%, #080d1d 60%)"
          accentColor="#e29eae"
        >
          <div className="mx-auto max-w-2xl space-y-6 text-center">
            <h2 className="font-poetic text-3xl text-ivory sm:text-4xl">{page.title}</h2>
            <button
              type="button"
              onClick={() => {
                qamariAudio.playSfx("giftOpen");
                setBottleOpen(true);
              }}
              className="mx-auto flex flex-col items-center gap-3 rounded-3xl border border-rose-velvet/35 bg-[#0e152a]/85 px-10 py-8"
            >
              <Wine className={`h-14 w-14 transition-transform duration-500 ${bottleOpen ? "-rotate-45 text-champagne" : "text-rose-velvet"}`} strokeWidth={1.3} />
              <span className="text-xs text-mist">{bottleOpen ? "انفتحت الزجاجة وخرجت المخطوطة" : "انزعي الفلين عن زجاجة الرسالة"}</span>
            </button>
            {bottleOpen && (
              <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="surface-letter space-y-3 rounded-2xl p-6 text-start">
                <p className="font-poetic text-2xl text-ivory">{page.mainLine}</p>
                <p className="font-poetic text-xl text-champagne">{page.secondLine}</p>
                <p className="font-handwritten text-2xl text-rose-velvet">{page.whisper}</p>
              </motion.div>
            )}
          </div>
        </StageShell>
      );

    // ── STAGE 34: Minimalist Zen River Stone Stack ──
    case 34:
      return (
        <StageShell
          page={page}
          conceptTag="توازن أحجار النهر"
          backdropCss="radial-gradient(circle at 50% 60%, #1c2432 0%, #070910 70%)"
          accentColor="#d8dce8"
        >
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="flex flex-col items-center gap-3 lg:col-span-5">
              <div className="flex h-52 flex-col-reverse items-center justify-start gap-1.5 pt-8">
                {Array.from({ length: stonesStacked }).map((_, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ y: -20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    style={{ width: `${128 - idx * 28}px` }}
                    className="h-9 rounded-full border border-[#d8dce8]/40 bg-gradient-to-b from-[#2f384e] to-[#171c2b]"
                  />
                ))}
              </div>
              <button
                type="button"
                onClick={() => {
                  qamariAudio.playNote(261.63 + stonesStacked * 65);
                  setStonesStacked((s) => (s >= 3 ? 1 : s + 1));
                }}
                className="min-h-11 rounded-xl border border-[#d8dce8]/35 bg-[#121624] px-5 text-xs text-ivory"
              >
                ضعي حجراً بهدوء ({toArabicDigits(stonesStacked)} / ٣)
              </button>
            </div>
            <div className="space-y-4 text-start lg:col-span-7">
              <h2 className="font-poetic text-3xl text-ivory sm:text-4xl">{page.title}</h2>
              <p className="font-poetic text-2xl text-mist">{page.mainLine}</p>
              <p className="font-poetic text-2xl text-champagne">{page.secondLine}</p>
              {stonesStacked === 3 && <p className="font-handwritten text-2xl text-ivory">{page.whisper}</p>}
            </div>
          </div>
        </StageShell>
      );

    // ── STAGE 35: Pressed Rose Translucent Vellum Page ──
    case 35:
      return (
        <StageShell
          page={page}
          conceptTag="وردة بين الصفحات"
          backdropCss="radial-gradient(ellipse at 35% 30%, #4d1f32 0%, #0d0812 68%)"
          accentColor="#e395a6"
        >
          <div className="mx-auto max-w-2xl space-y-5 text-center">
            <h2 className="font-poetic text-3xl text-ivory sm:text-4xl">{page.title}</h2>
            <div className="relative overflow-hidden rounded-3xl border border-[#e395a6]/35 bg-[#190e1c] p-8">
              <Flower2 className="mx-auto mb-4 h-14 w-14 text-[#e395a6]" strokeWidth={1.3} />
              <p className="font-poetic text-2xl text-ivory">{page.mainLine}</p>
              <p className="font-poetic mt-2 text-xl text-[#f6cbd5]">{page.secondLine}</p>
              {vellumLifted && <p className="font-handwritten mt-4 text-2xl text-champagne">{page.whisper}</p>}

              <motion.div
                animate={{ y: vellumLifted ? "-102%" : "0%" }}
                transition={{ duration: 0.7 }}
                className="absolute inset-0 flex items-center justify-center bg-[#f5efe6]/10 backdrop-blur-md"
              >
                <button
                  type="button"
                  onClick={() => {
                    qamariAudio.playSfx("paper");
                    setVellumLifted(true);
                  }}
                  className="min-h-12 rounded-xl border border-champagne bg-[#140c18]/90 px-6 text-sm text-ivory"
                >
                  ارفعي الورقة الشفافة عن الوردة
                </button>
              </motion.div>
            </div>
          </div>
        </StageShell>
      );

    // ── STAGE 36: Warm Morning Tea Cup Pour ──
    case 36:
      return (
        <StageShell
          page={page}
          conceptTag="فنجان صباحٍ دافئ"
          backdropCss="radial-gradient(ellipse at 60% 25%, #5c3d22 0%, #120d14 68%)"
          accentColor="#e9c484"
        >
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="flex flex-col items-center gap-4 lg:col-span-5">
              <div className="relative flex h-44 w-44 items-center justify-center overflow-hidden rounded-full border border-[#e9c484]/40 bg-[#1a1316]">
                <div
                  className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#9a6332]/70 to-[#e9c484]/35 transition-all duration-500"
                  style={{ height: `${teaPoured}%` }}
                />
                <Coffee className="relative z-10 h-14 w-14 text-[#f8e2b8]" strokeWidth={1.3} />
              </div>
              <button
                type="button"
                onClick={() => {
                  qamariAudio.playSfx("flowerReveal");
                  setTeaPoured((t) => Math.min(100, t + 34));
                }}
                className="min-h-11 rounded-xl border border-[#e9c484]/45 bg-[#201618] px-5 text-xs text-[#f8e2b8]"
              >
                اسكبي دفء الصباح ({toArabicDigits(Math.min(100, teaPoured))}٪)
              </button>
            </div>
            <div className="space-y-4 text-start lg:col-span-7">
              <h2 className="font-poetic text-3xl text-ivory sm:text-4xl">{page.title}</h2>
              <p className="font-poetic text-2xl text-mist">{page.mainLine}</p>
              <p className="font-poetic text-2xl text-[#e9c484]">{page.secondLine}</p>
              {teaPoured >= 100 && <p className="font-handwritten text-2xl text-ivory">{page.whisper}</p>}
            </div>
          </div>
        </StageShell>
      );

    // ── STAGE 37: Silk Ribbon-Tied Wish Ledger ──
    case 37:
      return (
        <StageShell
          page={page}
          conceptTag="دفتر الشريط الحريري"
          backdropCss="radial-gradient(circle at 40% 30%, #31214a 0%, #090814 68%)"
          accentColor="#c9b3e8"
        >
          <div className="mx-auto max-w-xl space-y-6 text-center">
            <h2 className="font-poetic text-3xl text-ivory sm:text-4xl">{page.title}</h2>
            <div className="relative overflow-hidden rounded-3xl border border-[#c9b3e8]/35 bg-[#140f24] p-8">
              {!ribbonUntied ? (
                <div className="space-y-5">
                  <div className="mx-auto h-3 w-full rounded-full bg-gradient-to-r from-transparent via-[#e29eae] to-transparent" />
                  <Ribbon className="mx-auto h-12 w-12 text-[#e29eae]" strokeWidth={1.4} />
                  <button
                    type="button"
                    onClick={() => {
                      qamariAudio.playSfx("paper");
                      setRibbonUntied(true);
                    }}
                    className="min-h-12 rounded-xl bg-ivory px-6 text-sm font-medium text-void hover:bg-champagne-soft"
                  >
                    فكّي الشريط الحريري عن الدفتر
                  </button>
                </div>
              ) : (
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-4 text-start">
                  <p className="font-poetic text-2xl text-ivory">{page.mainLine}</p>
                  <p className="font-poetic text-xl text-[#e4d7f7]">{page.secondLine}</p>
                  <p className="font-handwritten text-2xl text-champagne">{page.whisper}</p>
                </motion.div>
              )}
            </div>
          </div>
        </StageShell>
      );

    // ── STAGE 38: Royal Wax Seal Stamp ──
    case 38:
      return (
        <StageShell
          page={page}
          conceptTag="ختم الشمع القمري"
          backdropCss="radial-gradient(circle at 50% 35%, #3a2b1d 0%, #0a0912 68%)"
          accentColor="#dfc18a"
        >
          <div className="mx-auto max-w-xl space-y-6 text-center">
            <h2 className="font-poetic text-3xl text-ivory sm:text-4xl">{page.title}</h2>
            <button
              type="button"
              onClick={() => {
                qamariAudio.playSfx("letterOpen");
                setSealPressed(true);
              }}
              className={`mx-auto flex h-36 w-36 flex-col items-center justify-center gap-2 rounded-full border-2 transition-all ${
                sealPressed ? "scale-95 border-champagne bg-[#6e2438]" : "border-champagne/40 bg-[#4a1826] hover:scale-105"
              }`}
            >
              <Stamp className="h-10 w-10 text-champagne" strokeWidth={1.4} />
              <span className="text-xs text-ivory">{sealPressed ? "مختوم لكِ" : "اضغطي الختم"}</span>
            </button>
            <div className="surface-letter rounded-2xl p-6 text-start">
              <p className="font-poetic text-2xl text-ivory">{page.mainLine}</p>
              <p className="font-poetic mt-2 text-xl text-champagne">{page.secondLine}</p>
              {sealPressed && <p className="font-handwritten mt-4 text-2xl text-rose-velvet">{page.whisper}</p>}
            </div>
          </div>
        </StageShell>
      );

    // ── STAGE 39: Singing Arabic Typewriter Keys ──
    case 39: {
      const keys = ["ق", "م", "ر", "ي"];
      const done = typedKeys.length === 4;
      return (
        <StageShell
          page={page}
          conceptTag="مفاتيح الآلة الكاتبة"
          backdropCss="radial-gradient(ellipse at 50% 30%, #1d3559 0%, #070b18 68%)"
          accentColor="#9ec4ec"
        >
          <div className="mx-auto max-w-2xl space-y-6 text-center">
            <h2 className="font-poetic text-3xl text-ivory sm:text-4xl">{page.title}</h2>
            <div className="flex justify-center gap-3">
              {keys.map((ch, idx) => {
                const pressed = typedKeys.includes(ch);
                return (
                  <button
                    key={ch}
                    type="button"
                    onClick={() => {
                      qamariAudio.playNote(329.63 + idx * 70);
                      setTypedKeys((p) => (p.includes(ch) ? p : [...p, ch]));
                    }}
                    className={`flex h-16 w-16 items-center justify-center rounded-2xl border font-poetic text-2xl transition-transform active:scale-90 ${
                      pressed ? "border-[#9ec4ec] bg-[#162948] text-champagne" : "border-hairline bg-[#0b1326] text-ivory"
                    }`}
                  >
                    {ch}
                  </button>
                );
              })}
            </div>
            <p className="font-poetic text-2xl text-ivory">{page.mainLine}</p>
            <p className="font-poetic text-xl text-[#cee2f7]">{page.secondLine}</p>
            {done && <p className="font-handwritten text-2xl text-champagne">{page.whisper}</p>}
          </div>
        </StageShell>
      );
    }

    // ── STAGE 40: Magic Invisible Ink Lantern Reveal ──
    case 40:
      return (
        <StageShell
          page={page}
          conceptTag="الحبر السري المضيء"
          backdropCss="radial-gradient(ellipse at 50% 40%, #242b52 0%, #070914 68%)"
          accentColor="#b4c3f0"
        >
          <div className="mx-auto max-w-2xl space-y-6 text-center">
            <h2 className="font-poetic text-3xl text-ivory sm:text-4xl">{page.title}</h2>
            <div className="relative overflow-hidden rounded-3xl border border-hairline bg-[#090d1c] p-8">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 h-44 w-44 -translate-y-1/2 rounded-full bg-[#dfc18a]/20 blur-2xl transition-all duration-200"
                style={{ right: `${lanternX}%` }}
              />
              <p className="font-poetic text-2xl text-ivory">{page.mainLine}</p>
              <p
                className="font-poetic mt-3 text-xl transition-opacity"
                style={{ opacity: lanternX >= 50 ? 1 : 0.15, color: "#dfc18a" }}
              >
                {page.secondLine}
              </p>
              {lanternX >= 75 && <p className="font-handwritten mt-4 text-2xl text-[#b4c3f0]">{page.whisper}</p>}
            </div>
            <div className="flex items-center justify-center gap-3">
              <Lamp className="h-4 w-4 text-champagne" />
              <input
                type="range"
                min={10}
                max={90}
                value={lanternX}
                onChange={(e) => setLanternX(Number(e.target.value))}
                aria-label="تمرير ضوء المصباح فوق الورقة"
                className="qamari-slider w-64"
              />
              <span className="text-xs text-mist">مرّري المصباح لكشف الحبر</span>
            </div>
          </div>
        </StageShell>
      );

    // ── STAGE 41: Night-Blooming Jasmine Dew Watering ──
    case 41:
      return (
        <StageShell
          page={page}
          conceptTag="تعريشة الياسمين"
          backdropCss="radial-gradient(circle at 30% 30%, #263632 0%, #080d12 68%)"
          accentColor="#ece0cc"
        >
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="flex flex-col items-center gap-4 lg:col-span-5">
              <div className="flex items-center gap-4">
                {[0, 1, 2].map((b) => (
                  <Flower2
                    key={b}
                    className={`h-14 w-14 transition-all duration-500 ${
                      dewDrops > b ? "scale-110 text-[#faf4ea]" : "scale-75 text-slate-quiet opacity-35"
                    }`}
                  />
                ))}
              </div>
              <button
                type="button"
                onClick={() => {
                  qamariAudio.playSfx("flowerReveal");
                  setDewDrops((d) => Math.min(3, d + 1));
                }}
                className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-[#ece0cc]/40 bg-[#14201f] px-5 text-xs text-ivory"
              >
                <Droplets className="h-4 w-4 text-[#9ec4ec]" />
                <span>اسقي الياسمين بقطرة ندى ({toArabicDigits(dewDrops)}/٣)</span>
              </button>
            </div>
            <div className="space-y-4 text-start lg:col-span-7">
              <h2 className="font-poetic text-3xl text-ivory sm:text-4xl">{page.title}</h2>
              <p className="font-poetic text-2xl text-mist">{page.mainLine}</p>
              <p className="font-poetic text-2xl text-[#ece0cc]">{page.secondLine}</p>
              {dewDrops >= 3 && <p className="font-handwritten text-2xl text-champagne">{page.whisper}</p>}
            </div>
          </div>
        </StageShell>
      );

    // ── STAGE 42: Dewdrop Magnifying Rainbow Prism ──
    case 42:
      return (
        <StageShell
          page={page}
          conceptTag="منشور قطرة الندى"
          backdropCss="radial-gradient(circle at 50% 35%, #1c4c48 0%, #071216 68%)"
          accentColor="#9ad6c3"
        >
          <div className="mx-auto max-w-2xl space-y-6 text-center">
            <h2 className="font-poetic text-3xl text-ivory sm:text-4xl">{page.title}</h2>
            <button
              type="button"
              onClick={() => {
                qamariAudio.playNote(587.33);
                setPrismSplit((p) => !p);
              }}
              className="mx-auto flex h-36 w-36 items-center justify-center rounded-full border border-[#9ad6c3]/50 bg-[radial-gradient(circle_at_35%_35%,#ffffff_0%,#9ad6c3_45%,#0b2829_100%)] transition-transform hover:scale-105"
              aria-label="كسر الضوء في قطرة الندى"
            >
              <Droplets className="h-10 w-10 text-void" />
            </button>
            {prismSplit && (
              <div className="mx-auto h-1.5 w-3/4 rounded-full bg-gradient-to-r from-[#9ec4ec] via-[#dfc18a] to-[#e29eae]" />
            )}
            <p className="font-poetic text-2xl text-ivory">{page.mainLine}</p>
            <p className="font-poetic text-xl text-[#c9ece0]">{page.secondLine}</p>
            {prismSplit && <p className="font-handwritten text-2xl text-champagne">{page.whisper}</p>}
          </div>
        </StageShell>
      );

    // ── STAGE 43: Layered Damask Rose Unfurling ──
    default:
      return (
        <StageShell
          page={page}
          conceptTag="طبقات الوردة الدمشقية"
          backdropCss="radial-gradient(circle at 50% 40%, #591c30 0%, #10070e 68%)"
          accentColor="#e395a6"
        >
          <div className="mx-auto max-w-xl space-y-6 text-center">
            <h2 className="font-poetic text-3xl text-ivory sm:text-4xl">{page.title}</h2>
            <div className="flex justify-center">
              <button
                type="button"
                onClick={() => {
                  qamariAudio.playSfx("flowerReveal");
                  setRoseLayers((r) => (r >= 4 ? 1 : r + 1));
                }}
                className="relative flex h-48 w-48 items-center justify-center rounded-full border border-[#e395a6]/40 bg-[#240d18]"
              >
                {[1, 2, 3, 4].map((layer) => (
                  <span
                    key={layer}
                    style={{
                      width: `${layer * 38}px`,
                      height: `${layer * 38}px`,
                      opacity: roseLayers >= layer ? 0.85 : 0.12,
                    }}
                    className="absolute rounded-full border border-[#e395a6] transition-opacity duration-500"
                  />
                ))}
                <span className="relative z-10 text-xs text-ivory">طبقة {toArabicDigits(roseLayers)} / ٤</span>
              </button>
            </div>
            <p className="font-poetic text-2xl text-ivory">{page.mainLine}</p>
            {roseLayers >= 4 && <p className="font-handwritten text-2xl text-champagne">{page.whisper}</p>}
          </div>
        </StageShell>
      );
  }
}
