"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Compass, Feather, KeyRound, Radio, RotateCw, Sparkles, Star } from "lucide-react";
import { StageRendererProps, StageShell } from "@/components/stages/StageShell";
import { qamariAudio } from "@/lib/audio-engine";
import { toArabicDigits } from "@/lib/format-ar";

/**
 * STAGE PACK B — Stages 20 through 31 (12 Completely Distinct Worlds & Mechanics)
 */
export function StagePackB({ page }: StageRendererProps) {
  const n = page.pageNumber;

  const [windTurns, setWindTurns] = useState(0);
  const [crownLit, setCrownLit] = useState<number[]>([0]);
  const [caughtMeteors, setCaughtMeteors] = useState(0);
  const [dustGathered, setDustGathered] = useState(false);
  const [bridgeSteps, setBridgeSteps] = useState<number[]>([]);
  const [compassDeg, setCompassDeg] = useState(135);
  const [freqMHz, setFreqMHz] = useState(92.4);
  const [skyTheme, setSkyTheme] = useState(0);
  const [pendulumsActive, setPendulumsActive] = useState(false);
  const [lightYears, setLightYears] = useState(10);
  const [domeDir, setDomeDir] = useState<number>(0);
  const [quillLines, setQuillLines] = useState(1);

  switch (n) {
    // ── STAGE 20: Clockwork Music Box Winding ──
    case 20: {
      const done = windTurns >= 3;
      const windUp = () => {
        const chord = [293.66, 349.23, 440.0, 523.25];
        qamariAudio.playNote(chord[windTurns % chord.length]);
        setWindTurns((w) => Math.min(3, w + 1));
      };
      return (
        <StageShell
          page={page}
          conceptTag="مفتاح صندوق اللحن"
          backdropCss="radial-gradient(circle at 60% 35%, #2f1f44 0%, #0b0918 65%)"
          accentColor="#c9b3e8"
        >
          <div className="mx-auto max-w-xl space-y-6 text-center">
            <h2 className="font-poetic text-3xl text-ivory sm:text-4xl">{page.title}</h2>
            <button
              type="button"
              onClick={windUp}
              className="mx-auto flex h-44 w-44 flex-col items-center justify-center gap-3 rounded-full border border-[#c9b3e8]/45 bg-[#161129] transition-transform active:scale-95"
            >
              <RotateCw
                className="h-12 w-12 text-[#c9b3e8] transition-transform duration-500"
                style={{ transform: `rotate(${windTurns * 120}deg)` }}
              />
              <span className="tabular-nums text-xs text-mist">
                أديري المفتاح ({toArabicDigits(windTurns)} / ٣)
              </span>
            </button>
            <div className="rounded-2xl border border-hairline bg-[#0e0b1c]/80 p-6">
              <p className="font-poetic text-2xl text-ivory">{page.mainLine}</p>
              {done && (
                <>
                  <p className="font-poetic mt-2 text-xl text-[#e4d7f7]">{page.secondLine}</p>
                  <p className="font-handwritten mt-3 text-2xl text-champagne">{page.whisper}</p>
                </>
              )}
            </div>
          </div>
        </StageShell>
      );
    }

    // ── STAGE 21: Serenity Crown Star Sequence ──
    case 21: {
      const pts = [
        { x: 50, y: 120 },
        { x: 110, y: 65 },
        { x: 170, y: 98 },
        { x: 230, y: 55 },
        { x: 290, y: 120 },
      ];
      return (
        <StageShell
          page={page}
          conceptTag="تاج الكوكبة"
          backdropCss="radial-gradient(circle at 30% 25%, #1d2856 0%, #050814 65%)"
          accentColor="#dfc18a"
        >
          <div className="space-y-6 text-center">
            <h2 className="font-poetic text-3xl text-ivory sm:text-4xl">{page.title}</h2>
            <svg viewBox="0 0 340 170" className="mx-auto h-44 w-full max-w-md rounded-2xl border border-hairline-gold bg-[#060917]">
              {pts.map((p, i) => {
                const next = pts[i + 1];
                if (!next || !crownLit.includes(i) || !crownLit.includes(i + 1)) return null;
                return <line key={i} x1={p.x} y1={p.y} x2={next.x} y2={next.y} stroke="#dfc18a" strokeWidth="1.6" />;
              })}
              {pts.map((p, i) => {
                const lit = crownLit.includes(i);
                return (
                  <g
                    key={i}
                    onClick={() => {
                      qamariAudio.playNote(349.23 + i * 55);
                      setCrownLit((prev) => (prev.includes(i) ? prev : [...prev, i]));
                    }}
                    className="cursor-pointer"
                  >
                    <circle cx={p.x} cy={p.y} r="20" fill="transparent" />
                    <circle cx={p.x} cy={p.y} r={lit ? 6 : 4} fill={lit ? "#dfc18a" : "#707899"} />
                  </g>
                );
              })}
            </svg>
            <p className="font-poetic text-2xl text-ivory">{page.mainLine}</p>
            {crownLit.length >= 5 && <p className="font-handwritten text-2xl text-champagne">{page.whisper}</p>}
          </div>
        </StageShell>
      );
    }

    // ── STAGE 22: Meteor Shower Wish Catcher ──
    case 22:
      return (
        <StageShell
          page={page}
          conceptTag="مطر الشهب"
          backdropCss="radial-gradient(ellipse at 70% 20%, #1b3668 0%, #060a18 65%)"
          accentColor="#9ec4ec"
        >
          <div className="mx-auto max-w-2xl space-y-6 text-center">
            <h2 className="font-poetic text-3xl text-ivory sm:text-4xl">{page.title}</h2>
            <div className="relative h-60 overflow-hidden rounded-3xl border border-[#9ec4ec]/30 bg-[#050814] p-6">
              {[0, 1, 2].map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => {
                    qamariAudio.playNote(523.25 + m * 88);
                    setCaughtMeteors((c) => Math.min(3, c + 1));
                  }}
                  style={{ top: `${22 + m * 25}%`, left: `${20 + m * 28}%` }}
                  className="absolute inline-flex items-center gap-1.5 rounded-full border border-[#9ec4ec]/50 bg-[#0f1c3a]/90 px-3.5 py-2 text-xs text-ivory hover:scale-105"
                >
                  <Sparkles className="h-3.5 w-3.5 text-[#9ec4ec]" />
                  <span>التقطي الشهاب {toArabicDigits(m + 1)}</span>
                </button>
              ))}
              <span className="absolute bottom-3 start-4 tabular-nums text-xs text-mist">
                شهب ملتقطة: {toArabicDigits(caughtMeteors)} / ٣
              </span>
            </div>
            <p className="font-poetic text-2xl text-ivory">{page.mainLine}</p>
            {caughtMeteors >= 3 && <p className="font-handwritten text-2xl text-[#cee2f7]">{page.whisper}</p>}
          </div>
        </StageShell>
      );

    // ── STAGE 23: Stardust Sculptor ──
    case 23:
      return (
        <StageShell
          page={page}
          conceptTag="نحت غبار النجوم"
          backdropCss="radial-gradient(circle at 50% 45%, #3b2658 0%, #080714 68%)"
          accentColor="#c9b3e8"
        >
          <div className="mx-auto max-w-xl space-y-6 text-center">
            <h2 className="font-poetic text-3xl text-ivory sm:text-4xl">{page.title}</h2>
            <button
              type="button"
              onClick={() => {
                qamariAudio.playSfx("flowerReveal");
                setDustGathered((d) => !d);
              }}
              className="mx-auto flex h-52 w-full items-center justify-center rounded-3xl border border-[#c9b3e8]/30 bg-[#0d0a1a] p-6"
            >
              <div className="flex flex-wrap justify-center gap-3">
                {Array.from({ length: 12 }).map((_, i) => (
                  <motion.span
                    key={i}
                    animate={{
                      x: dustGathered ? 0 : ((i % 4) - 1.5) * 34,
                      y: dustGathered ? 0 : ((i % 3) - 1) * 26,
                      scale: dustGathered ? 1.25 : 0.8,
                    }}
                    transition={{ duration: 0.7 }}
                    className="h-3 w-3 rounded-full bg-champagne"
                  />
                ))}
              </div>
            </button>
            <p className="text-xs text-slate-quiet">اضغطي لتجميع غبار النجوم في نقطة واحدة مضيئة</p>
            <p className="font-poetic text-2xl text-ivory">{page.mainLine}</p>
            {dustGathered && <p className="font-handwritten text-2xl text-[#e4d7f7]">{page.whisper}</p>}
          </div>
        </StageShell>
      );

    // ── STAGE 24: Distance Bridge Builder ──
    case 24: {
      const complete = bridgeSteps.length === 4;
      return (
        <StageShell
          page={page}
          conceptTag="جسر المسافة"
          backdropCss="linear-gradient(180deg, #0b1128 0%, #141a3c 55%, #060916 100%)"
          accentColor="#b4c3f0"
        >
          <div className="space-y-7 text-center">
            <h2 className="font-poetic text-3xl text-ivory sm:text-4xl">{page.title}</h2>
            <div className="mx-auto flex max-w-2xl items-center justify-between gap-2 rounded-2xl border border-hairline bg-[#080d1e] p-5">
              <span className="h-5 w-5 shrink-0 rounded-full bg-champagne" />
              {[0, 1, 2, 3].map((step) => {
                const placed = bridgeSteps.includes(step);
                return (
                  <button
                    key={step}
                    type="button"
                    onClick={() => {
                      qamariAudio.playNote(293.66 + step * 55);
                      setBridgeSteps((p) => (p.includes(step) ? p : [...p, step]));
                    }}
                    className={`h-11 flex-1 rounded-xl border text-xs transition-colors ${
                      placed ? "border-champagne bg-champagne/20 text-ivory" : "border-dashed border-hairline text-slate-quiet"
                    }`}
                  >
                    {placed ? "★" : `حجر ${toArabicDigits(step + 1)}`}
                  </button>
                );
              })}
              <span className="h-5 w-5 shrink-0 rounded-full bg-rose-velvet" />
            </div>
            <p className="font-poetic text-2xl text-ivory">{page.mainLine}</p>
            {complete && <p className="font-handwritten text-2xl text-champagne">{page.whisper}</p>}
          </div>
        </StageShell>
      );
    }

    // ── STAGE 25: Magnetic North Star Compass ──
    case 25: {
      const lockedNorth = Math.abs(compassDeg % 360) <= 10 || Math.abs((compassDeg % 360) - 360) <= 10;
      return (
        <StageShell
          page={page}
          conceptTag="بوصلة نجمة الشمال"
          backdropCss="radial-gradient(circle at 50% 30%, #262e46 0%, #090c16 65%)"
          accentColor="#d8dce8"
        >
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="flex flex-col items-center gap-4 lg:col-span-5">
              <div className="flex h-52 w-52 items-center justify-center rounded-full border-2 border-champagne/40 bg-[#0d1222]">
                <div style={{ transform: `rotate(${compassDeg}deg)` }} className="transition-transform duration-200">
                  <Compass className={`h-24 w-24 ${lockedNorth ? "text-champagne" : "text-mist"}`} strokeWidth={1.2} />
                </div>
              </div>
              <input
                type="range"
                min={0}
                max={360}
                value={compassDeg}
                onChange={(e) => setCompassDeg(Number(e.target.value))}
                aria-label="توجيه البوصلة"
                className="qamari-slider w-52"
              />
              <span className="text-xs text-mist">{lockedNorth ? "أشارت البوصلة نحو قمري ✦" : "وجّهي البوصلة نحو الشمال (٠°)"}</span>
            </div>
            <div className="space-y-4 text-start lg:col-span-7">
              <h2 className="font-poetic text-3xl text-ivory sm:text-4xl">{page.title}</h2>
              <p className="font-poetic text-2xl text-mist">{page.mainLine}</p>
              <p className="font-poetic text-2xl text-champagne">{page.secondLine}</p>
              {lockedNorth && <p className="font-handwritten text-2xl text-ivory">{page.whisper}</p>}
            </div>
          </div>
        </StageShell>
      );
    }

    // ── STAGE 26: Cosmic Frequency Radio Tuner ──
    case 26: {
      const tuned = Math.abs(freqMHz - 101.4) <= 1.2;
      return (
        <StageShell
          page={page}
          conceptTag="موجة المجرة"
          backdropCss="radial-gradient(ellipse at 40% 30%, #441d34 0%, #0d0814 68%)"
          accentColor="#e395a6"
        >
          <div className="mx-auto max-w-xl space-y-6 text-center">
            <h2 className="font-poetic text-3xl text-ivory sm:text-4xl">{page.title}</h2>
            <div className="rounded-3xl border border-[#e395a6]/35 bg-[#140c1d] p-7">
              <div className="mb-3 flex items-center justify-center gap-2 text-xs text-[#e395a6]">
                <Radio className="h-4 w-4" />
                <span dir="ltr" className="tabular-nums">{freqMHz.toFixed(1)} MHz</span>
              </div>
              <input
                type="range"
                min={88}
                max={108}
                step={0.2}
                value={freqMHz}
                onChange={(e) => setFreqMHz(parseFloat(e.target.value))}
                aria-label="ضبط موجة المجرة"
                className="qamari-slider mb-6 w-full"
              />
              <p className={`font-poetic text-2xl transition-all ${tuned ? "text-ivory blur-0" : "text-mist/40 blur-[2px]"}`}>
                {tuned ? page.mainLine : "تشويش كوني خفيف... اضبطي الموجة قرب 101.4"}
              </p>
              {tuned && <p className="font-handwritten mt-4 text-2xl text-champagne">{page.whisper}</p>}
            </div>
          </div>
        </StageShell>
      );
    }

    // ── STAGE 27: Dual-Atmosphere Sky Dome ──
    case 27: {
      const choice = page.choices?.[skyTheme];
      return (
        <StageShell
          page={page}
          conceptTag="قبة السماء المزدوجة"
          backdropCss={
            skyTheme === 0
              ? "radial-gradient(circle at 50% 25%, #1d4e4a 0%, #07131a 68%)"
              : "radial-gradient(circle at 50% 25%, #3c285e 0%, #0c091a 68%)"
          }
          accentColor="#9ad6c3"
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
                    setSkyTheme(idx);
                  }}
                  className={`min-h-14 rounded-2xl border p-4 text-start text-sm transition-colors ${
                    skyTheme === idx ? "border-[#9ad6c3] bg-[#0e2024] text-ivory" : "border-hairline text-mist"
                  }`}
                >
                  {c.label}
                </button>
              ))}
            </div>
            {choice && (
              <div className="rounded-2xl border border-[#9ad6c3]/35 bg-[#0a181e]/85 p-5">
                <p className="font-narrative text-base text-ivory">{choice.reply}</p>
              </div>
            )}
          </div>
        </StageShell>
      );
    }

    // ── STAGE 28: Cosmic Pendulum Wave ──
    case 28:
      return (
        <StageShell
          page={page}
          conceptTag="بندول الإيقاع الكوني"
          backdropCss="radial-gradient(ellipse at 50% 20%, #2b325c 0%, #070a16 68%)"
          accentColor="#dfc18a"
        >
          <div className="mx-auto max-w-2xl space-y-6 text-center">
            <h2 className="font-poetic text-3xl text-ivory sm:text-4xl">{page.title}</h2>
            <div className="flex h-44 items-start justify-center gap-6 rounded-3xl border border-hairline-gold bg-[#080c1b] pt-2">
              {[0, 1, 2, 3, 4].map((p) => (
                <motion.div
                  key={p}
                  animate={pendulumsActive ? { rotate: [-18, 18, -18] } : { rotate: 0 }}
                  transition={{ duration: 1.6 + p * 0.25, repeat: Infinity, ease: "easeInOut" }}
                  style={{ transformOrigin: "top center" }}
                  className="flex flex-col items-center"
                >
                  <span className="h-24 w-[1px] bg-champagne/45" />
                  <span className="h-4 w-4 rounded-full bg-champagne" />
                </motion.div>
              ))}
            </div>
            <button
              type="button"
              onClick={() => {
                qamariAudio.playNote(440);
                setPendulumsActive((a) => !a);
              }}
              className="min-h-11 rounded-xl border border-hairline-gold bg-[#11162c] px-6 text-sm text-ivory"
            >
              {pendulumsActive ? "أوقفي البندول" : "حرّكي موجات البندول"}
            </button>
            <p className="font-poetic text-2xl text-ivory">{page.mainLine}</p>
          </div>
        </StageShell>
      );

    // ── STAGE 29: Light-Year Time Beam ──
    case 29:
      return (
        <StageShell
          page={page}
          conceptTag="شعاع السنوات الضوئية"
          backdropCss="radial-gradient(ellipse at 25% 30%, #4b3822 0%, #0a0b16 68%)"
          accentColor="#e9c484"
        >
          <div className="mx-auto max-w-2xl space-y-6 text-start">
            <h2 className="font-poetic text-3xl text-ivory sm:text-4xl">{page.title}</h2>
            <div className="space-y-3 rounded-2xl border border-[#e9c484]/30 bg-[#12101a] p-6">
              <div className="flex justify-between text-xs text-[#e9c484]">
                <span>مسافة الضوء: {toArabicDigits(lightYears)} سنة ضوئية</span>
                <span>{lightYears === 0 ? "وصل الشعاع إلى القلب ✦" : "قرّبي الضوء"}</span>
              </div>
              <input
                type="range"
                min={0}
                max={100}
                value={lightYears}
                onChange={(e) => setLightYears(Number(e.target.value))}
                aria-label="تقريب شعاع الضوء"
                className="qamari-slider w-full"
              />
              <p className="font-poetic pt-3 text-2xl text-ivory">{page.mainLine}</p>
              <p className="font-poetic text-xl text-champagne">{page.secondLine}</p>
              {lightYears <= 5 && <p className="font-handwritten text-2xl text-ivory">{page.whisper}</p>}
            </div>
          </div>
        </StageShell>
      );

    // ── STAGE 30: Four-Direction Planetarium Dome ──
    case 30: {
      const dirs = [
        { label: "الشمال السماوي", line: page.mainLine },
        { label: "المشرق الفضي", line: page.secondLine },
        { label: "الجنوب الدافئ", line: page.whisper },
        { label: "المغرب المخملي", line: "تحت هذه القبة الواسعة، كل الجهات تشير إلى قمري." },
      ];
      return (
        <StageShell
          page={page}
          conceptTag="قبة الجهات الأربع"
          backdropCss="radial-gradient(circle at 50% 28%, #4c263e 0%, #090814 68%)"
          accentColor="#e29eae"
        >
          <div className="mx-auto max-w-2xl space-y-6 text-center">
            <h2 className="font-poetic text-3xl text-ivory sm:text-4xl">{page.title}</h2>
            <div className="flex flex-wrap justify-center gap-2">
              {dirs.map((d, i) => (
                <button
                  key={d.label}
                  type="button"
                  onClick={() => {
                    qamariAudio.playSfx("transition");
                    setDomeDir(i);
                  }}
                  className={`min-h-10 rounded-xl border px-4 text-xs ${
                    domeDir === i ? "border-rose-velvet bg-[#261425] text-ivory" : "border-hairline text-mist"
                  }`}
                >
                  {d.label}
                </button>
              ))}
            </div>
            <div className="rounded-3xl border border-rose-velvet/35 bg-[#140c1a]/85 p-8">
              <p className="font-poetic text-2xl text-ivory sm:text-3xl">{dirs[domeDir].line}</p>
            </div>
          </div>
        </StageShell>
      );
    }

    // ── STAGE 31: Silver Feather Quill Inkwell ──
    default: {
      const lines = [page.mainLine, page.secondLine, page.whisper];
      return (
        <StageShell
          page={page}
          conceptTag="محبرة الريشة الفضية"
          backdropCss="linear-gradient(165deg, #1a1826 0%, #0c0e1a 70%)"
          accentColor="#ece0cc"
        >
          <div className="mx-auto max-w-2xl space-y-6 text-start">
            <div className="flex items-center justify-between">
              <h2 className="font-poetic text-3xl text-ivory sm:text-4xl">{page.title}</h2>
              <button
                type="button"
                onClick={() => {
                  qamariAudio.playSfx("letterOpen");
                  setQuillLines((l) => Math.min(3, l + 1));
                }}
                className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-champagne/45 bg-[#1b182a] px-4 text-xs text-champagne-soft"
              >
                <Feather className="h-4 w-4" />
                <span>اكتبي السطر التالي ({toArabicDigits(quillLines)}/٣)</span>
              </button>
            </div>
            <div className="surface-letter space-y-4 rounded-2xl p-7">
              {lines.slice(0, quillLines).map((l, i) => (
                <p key={i} className={i === 2 ? "font-handwritten text-2xl text-champagne" : "font-poetic text-2xl text-ivory"}>
                  {l}
                </p>
              ))}
            </div>
          </div>
        </StageShell>
      );
    }
  }
}
