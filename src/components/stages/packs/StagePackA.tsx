"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Compass, Eye, Flame, Key, Moon, Sparkles, Sun, Wind } from "lucide-react";
import { StageRendererProps, StageShell } from "@/components/stages/StageShell";
import { qamariAudio } from "@/lib/audio-engine";
import { toArabicDigits } from "@/lib/format-ar";

/**
 * STAGE PACK A — Stages 8 through 19 (12 Completely Distinct Worlds & Mechanics)
 */
export function StagePackA({ page, reducedMotion }: StageRendererProps) {
  const n = page.pageNumber;

  // Stage 8: Tide Slider
  const [tideLevel, setTideLevel] = useState(25);
  // Stage 9: First Star Spotter
  const [starFound, setStarFound] = useState(false);
  // Stage 10: Twin Brass Gate Doors
  const [gatesOpen, setGatesOpen] = useState(false);
  // Stage 11: Crescent Tilt
  const [crescentAngle, setCrescentAngle] = useState(-35);
  // Stage 12: Silver Thread Loom (4 threads)
  const [wovenThreads, setWovenThreads] = useState<number[]>([]);
  // Stage 13: Split Shadow/Light
  const [splitSide, setSplitSide] = useState<"left" | "right" | null>(null);
  // Stage 14: Cloud Parting
  const [cloudsParted, setCloudsParted] = useState(false);
  // Stage 15: Crater Observatory
  const [activeCrater, setActiveCrater] = useState<number>(0);
  // Stage 16: Candle Flame Distance
  const [flameWarmth, setFlameWarmth] = useState(35);
  // Stage 17: Planetary Orrery Rings
  const [ringAngles, setRingAngles] = useState<[number, number, number]>([45, 135, 225]);
  // Stage 18: Dawn Horizon Elevation
  const [dawnHeight, setDawnHeight] = useState(15);
  // Stage 19: Winter Frost Wipe
  const [frostCleared, setFrostCleared] = useState<number[]>([]);

  switch (n) {
    // ── STAGE 08: Moonlit Ocean Tide Slider ──
    case 8:
      return (
        <StageShell
          page={page}
          conceptTag="شاطئ المدّ القمري"
          backdropCss="linear-gradient(180deg, #060919 0%, #0b1b3a 55%, #071124 100%)"
          accentColor="#9ec4ec"
        >
          <div className="space-y-8">
            <div className="text-start">
              <h2 className="font-poetic text-3xl text-ivory sm:text-5xl">{page.title}</h2>
              <p className="mt-2 text-sm text-mist">حرّكي مستوى المدّ القمري لتتضح انعكاسات السطور فوق صفحة البحر</p>
            </div>

            <div className="relative h-64 overflow-hidden rounded-3xl border border-[#9ec4ec]/25 bg-[#050b18] p-6 sm:p-10">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 transition-all duration-300"
                style={{
                  height: `${tideLevel}%`,
                  background: "linear-gradient(180deg, rgba(158,196,236,0.28) 0%, rgba(16,44,86,0.75) 100%)",
                  borderTop: "1px solid rgba(220,236,255,0.45)",
                }}
              />
              <div className="relative z-10 flex h-full flex-col justify-between text-start">
                <p className="font-poetic text-2xl text-ivory sm:text-3xl">{page.mainLine}</p>
                <p
                  className="font-poetic text-xl transition-opacity duration-300 sm:text-2xl"
                  style={{ opacity: tideLevel >= 55 ? 1 : 0.2, color: "#cfe5fa" }}
                >
                  {page.secondLine}
                </p>
                {tideLevel >= 75 && (
                  <p className="font-handwritten text-2xl text-champagne">{page.whisper}</p>
                )}
              </div>
            </div>

            <div className="flex items-center gap-4">
              <span className="text-xs text-mist">سكون</span>
              <input
                type="range"
                min={10}
                max={90}
                value={tideLevel}
                onChange={(e) => setTideLevel(Number(e.target.value))}
                aria-label="التحكم في ارتفاع المدّ"
                className="qamari-slider flex-1"
              />
              <span className="text-xs text-[#9ec4ec]">اكتمال المدّ ({toArabicDigits(tideLevel)}٪)</span>
            </div>
          </div>
        </StageShell>
      );

    // ── STAGE 09: First Evening Star Spotter ──
    case 9:
      return (
        <StageShell
          page={page}
          conceptTag="مرصد النجمة الأولى"
          backdropCss="radial-gradient(circle at 78% 22%, #1d2654 0%, #070b1a 60%, #040610 100%)"
          accentColor="#dfc18a"
        >
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="relative h-72 overflow-hidden rounded-3xl border border-hairline-gold bg-[#040712] lg:col-span-6">
              <svg viewBox="0 0 400 280" className="h-full w-full">
                <circle cx="80" cy="60" r="1.2" fill="#f5efe6" opacity="0.35" />
                <circle cx="150" cy="180" r="1" fill="#f5efe6" opacity="0.25" />
                <circle cx="290" cy="210" r="1.3" fill="#f5efe6" opacity="0.3" />
                <circle cx="330" cy="70" r="1.1" fill="#f5efe6" opacity="0.3" />
                {starFound && (
                  <line x1="80" y1="60" x2="225" y2="112" stroke="#dfc18a" strokeOpacity="0.45" strokeDasharray="4 6" />
                )}
              </svg>
              <button
                type="button"
                onClick={() => {
                  qamariAudio.playNote(659.25);
                  setStarFound(true);
                }}
                aria-label="التقاط النجمة الأولى"
                className="absolute start-[52%] top-[36%] flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-champagne/40 bg-champagne/10 text-champagne transition-transform hover:scale-110"
              >
                <Sparkles className={`h-7 w-7 ${starFound ? "fill-champagne" : ""}`} />
              </button>
              <span className="absolute bottom-3 start-4 text-xs text-slate-quiet">
                {starFound ? "أضاءت النجمة الأولى" : "اضغطي على النجمة المتوهجة في السماء"}
              </span>
            </div>

            <div className="space-y-4 text-start lg:col-span-6">
              <h2 className="font-poetic text-3xl text-ivory sm:text-4xl">{page.title}</h2>
              <p className="font-poetic text-2xl text-mist">{page.mainLine}</p>
              <p className="font-poetic text-2xl text-champagne">{page.secondLine}</p>
              {starFound && (
                <motion.p initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="font-handwritten text-2xl text-ivory">
                  {page.whisper}
                </motion.p>
              )}
            </div>
          </div>
        </StageShell>
      );

    // ── STAGE 10: Twin Brass Andalusian Gate Doors ──
    case 10:
      return (
        <StageShell
          page={page}
          conceptTag="بوابة المئة ليلة"
          backdropCss="radial-gradient(ellipse at 50% 25%, #2a1d44 0%, #0b0e20 60%, #050712 100%)"
          accentColor="#e5b89b"
        >
          <div className="mx-auto w-full max-w-2xl text-center">
            <h2 className="font-poetic mb-6 text-3xl text-ivory sm:text-4xl">{page.title}</h2>
            <div className="relative mx-auto h-80 overflow-hidden rounded-t-[180px] rounded-b-2xl border border-champagne/35 bg-[#090c1b]">
              {/* Inner Revealed Chamber */}
              <div className="flex h-full flex-col items-center justify-center space-y-4 px-8">
                <p className="font-poetic text-2xl text-ivory sm:text-3xl">{page.mainLine}</p>
                <p className="font-poetic text-xl text-champagne-soft sm:text-2xl">{page.secondLine}</p>
                <p className="text-sm text-mist">{page.whisper}</p>
              </div>

              {/* Left & Right Brass Doors */}
              <motion.div
                animate={{ x: gatesOpen ? "-96%" : "0%" }}
                transition={{ duration: reducedMotion ? 0.1 : 0.9 }}
                className="absolute inset-y-0 left-0 w-1/2 border-e border-champagne/40 bg-gradient-to-br from-[#1b1f3b] to-[#0e1227]"
              />
              <motion.div
                animate={{ x: gatesOpen ? "96%" : "0%" }}
                transition={{ duration: reducedMotion ? 0.1 : 0.9 }}
                className="absolute inset-y-0 right-0 w-1/2 border-s border-champagne/40 bg-gradient-to-bl from-[#1b1f3b] to-[#0e1227]"
              />

              {!gatesOpen && (
                <button
                  type="button"
                  onClick={() => {
                    qamariAudio.playSfx("giftOpen");
                    setGatesOpen(true);
                  }}
                  className="absolute inset-0 z-10 m-auto flex h-14 w-44 items-center justify-center gap-2 rounded-xl border border-champagne bg-[#141932]/95 text-sm text-ivory shadow-xl hover:bg-champagne hover:text-void"
                >
                  <Key className="h-4 w-4" />
                  <span>افتحي البوابة</span>
                </button>
              )}
            </div>
          </div>
        </StageShell>
      );

    // ── STAGE 11: Crescent Cradle Balance ──
    case 11: {
      const aligned = Math.abs(crescentAngle) <= 6;
      return (
        <StageShell
          page={page}
          conceptTag="ميزان الهلال"
          backdropCss="radial-gradient(ellipse at 30% 30%, #1c2440 0%, #070914 65%)"
          accentColor="#d8dce8"
        >
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="flex flex-col items-center gap-5 lg:col-span-5">
              <div className="flex h-56 w-56 items-center justify-center rounded-full border border-hairline bg-[#0b1024]/70">
                <div
                  className="transition-transform duration-200"
                  style={{ transform: `rotate(${crescentAngle}deg)` }}
                >
                  <Moon className={`h-24 w-24 ${aligned ? "text-champagne fill-champagne/25" : "text-ivory"}`} strokeWidth={1.2} />
                </div>
              </div>
              <input
                type="range"
                min={-45}
                max={45}
                value={crescentAngle}
                onChange={(e) => setCrescentAngle(Number(e.target.value))}
                aria-label="موازنة ميل الهلال"
                className="qamari-slider w-56"
              />
              <span className="text-xs text-mist">
                {aligned ? "توازن الهلال في كبد السماء ✦" : "وازني الهلال حتى يستقيم في المنتصف"}
              </span>
            </div>

            <div className="space-y-4 text-start lg:col-span-7">
              <h2 className="font-poetic text-3xl text-ivory sm:text-4xl">{page.title}</h2>
              <p className="font-poetic text-2xl text-mist">{page.mainLine}</p>
              <p className="font-poetic text-2xl text-champagne">{page.secondLine}</p>
              {aligned && <p className="font-handwritten text-2xl text-ivory">{page.whisper}</p>}
            </div>
          </div>
        </StageShell>
      );
    }

    // ── STAGE 12: Silver Thread Loom ──
    case 12: {
      const allWoven = wovenThreads.length === 4;
      return (
        <StageShell
          page={page}
          conceptTag="نول خيوط الفضة"
          backdropCss="linear-gradient(155deg, #0b0f22 0%, #161830 55%, #060812 100%)"
          accentColor="#ece0cc"
        >
          <div className="space-y-7 text-start">
            <h2 className="font-poetic text-3xl text-ivory sm:text-4xl">{page.title}</h2>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {[0, 1, 2, 3].map((idx) => {
                const woven = wovenThreads.includes(idx);
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => {
                      qamariAudio.playNote(329.63 + idx * 65);
                      setWovenThreads((p) => (p.includes(idx) ? p : [...p, idx]));
                    }}
                    className={`flex min-h-28 flex-col justify-between rounded-2xl border p-5 text-start transition-all ${
                      woven ? "border-champagne bg-[#171d38]" : "border-hairline bg-[#0a0e20]/70 hover:border-ivory/35"
                    }`}
                  >
                    <div className="h-[2px] w-full rounded-full" style={{ background: woven ? "#dfc18a" : "rgba(255,255,255,0.14)" }} />
                    <span className="text-xs text-mist">
                      {woven ? `خيط الفضة ${toArabicDigits(idx + 1)} منسوج` : `انسجي الخيط ${toArabicDigits(idx + 1)}`}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="rounded-2xl border border-hairline bg-[#0b1024]/75 p-6">
              <p className="font-poetic text-2xl text-ivory">{page.mainLine}</p>
              <p className="font-poetic mt-2 text-xl text-champagne">{page.secondLine}</p>
              {allWoven && <p className="font-handwritten mt-4 text-2xl text-ivory">{page.whisper}</p>}
            </div>
          </div>
        </StageShell>
      );
    }

    // ── STAGE 13: Split-Screen Light & Shadow ──
    case 13:
      return (
        <StageShell
          page={page}
          conceptTag="انقسام الظل والضوء"
          backdropCss="linear-gradient(90deg, #060814 0%, #060814 50%, #19152c 50%, #19152c 100%)"
          accentColor="#dfc18a"
        >
          <div className="space-y-6">
            <div className="text-center">
              <h2 className="font-poetic text-3xl text-ivory sm:text-4xl">{page.title}</h2>
              <p className="mt-2 font-poetic text-xl text-mist">{page.mainLine}</p>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => {
                  qamariAudio.playSfx("transition");
                  setSplitSide("right");
                }}
                className={`min-h-44 rounded-2xl border p-6 text-start transition-colors ${
                  splitSide === "right" ? "border-champagne bg-[#1f1a38]" : "border-hairline bg-[#111428]/80"
                }`}
              >
                <Moon className="mb-3 h-6 w-6 text-champagne" />
                <p className="font-poetic text-xl text-ivory">{page.choices?.[0]?.label ?? "النصف المضيء"}</p>
                {splitSide === "right" && (
                  <p className="mt-3 text-sm text-champagne-soft">{page.choices?.[0]?.reply}</p>
                )}
              </button>

              <button
                type="button"
                onClick={() => {
                  qamariAudio.playSfx("transition");
                  setSplitSide("left");
                }}
                className={`min-h-44 rounded-2xl border p-6 text-start transition-colors ${
                  splitSide === "left" ? "border-rose-velvet bg-[#22162c]" : "border-hairline bg-[#080b18]/85"
                }`}
              >
                <Sparkles className="mb-3 h-6 w-6 text-rose-velvet" />
                <p className="font-poetic text-xl text-ivory">{page.choices?.[1]?.label ?? "النصف الغامض"}</p>
                {splitSide === "left" && (
                  <p className="mt-3 text-sm text-ivory">{page.choices?.[1]?.reply}</p>
                )}
              </button>
            </div>
            <p className="text-center font-poetic text-xl text-champagne">{page.secondLine}</p>
          </div>
        </StageShell>
      );

    // ── STAGE 14: Cloud Parting Sky ──
    case 14:
      return (
        <StageShell
          page={page}
          conceptTag="انقشاع الغيم"
          backdropCss="radial-gradient(ellipse at 50% 35%, #232d56 0%, #090d1e 65%)"
          accentColor="#b4c3f0"
        >
          <div className="relative mx-auto flex min-h-72 w-full max-w-3xl flex-col items-center justify-center overflow-hidden rounded-3xl border border-hairline bg-[#090e20] p-8 text-center">
            <div className="space-y-4">
              <h2 className="font-poetic text-3xl text-ivory sm:text-4xl">{page.title}</h2>
              <p className="font-poetic text-2xl text-mist">{page.mainLine}</p>
              <p className="font-poetic text-2xl text-champagne">{page.secondLine}</p>
              {cloudsParted && <p className="font-handwritten text-2xl text-[#b4c3f0]">{page.whisper}</p>}
            </div>

            <motion.div
              animate={{ x: cloudsParted ? "-105%" : "-10%", opacity: cloudsParted ? 0.15 : 0.92 }}
              transition={{ duration: 1.0 }}
              className="pointer-events-none absolute inset-y-0 left-0 w-3/5 rounded-full bg-gradient-to-r from-[#293258] to-[#1a2242] blur-xl"
            />
            <motion.div
              animate={{ x: cloudsParted ? "105%" : "10%", opacity: cloudsParted ? 0.15 : 0.92 }}
              transition={{ duration: 1.0 }}
              className="pointer-events-none absolute inset-y-0 right-0 w-3/5 rounded-full bg-gradient-to-l from-[#293258] to-[#1a2242] blur-xl"
            />

            <button
              type="button"
              onClick={() => {
                qamariAudio.playSfx("transition");
                setCloudsParted((c) => !c);
              }}
              className="relative z-10 mt-6 inline-flex min-h-11 items-center gap-2 rounded-xl border border-hairline-gold bg-[#0b1024]/90 px-5 text-xs text-ivory hover:border-champagne"
            >
              <Wind className="h-4 w-4 text-[#b4c3f0]" />
              <span>{cloudsParted ? "أعيدي الغيم" : "أزيحي السحاب عن القمر"}</span>
            </button>
          </div>
        </StageShell>
      );

    // ── STAGE 15: Full Moon Crater Observatory ──
    case 15: {
      const craters = [
        { name: "بحر السكينة", note: page.mainLine, x: 35, y: 38 },
        { name: "فوهة الضياء", note: page.secondLine, x: 64, y: 46 },
        { name: "وادي القمر", note: page.whisper, x: 48, y: 68 },
      ];
      return (
        <StageShell
          page={page}
          conceptTag="مرصد فوهات البدر"
          backdropCss="radial-gradient(circle at 30% 35%, #3d311d 0%, #090b16 60%)"
          accentColor="#e9c484"
        >
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="flex justify-center lg:col-span-5">
              <div className="relative h-56 w-56 rounded-full border-2 border-[#e9c484]/45 bg-[radial-gradient(circle_at_40%_38%,#faf2e1_0%,#d4c2a2_65%,#7a6b55_100%)] ring-8 ring-[#e9c484]/[0.08] sm:h-64 sm:w-64">
                {craters.map((c, idx) => (
                  <button
                    key={c.name}
                    type="button"
                    onClick={() => {
                      qamariAudio.playNote(392 + idx * 70);
                      setActiveCrater(idx);
                    }}
                    style={{ left: `${c.x}%`, top: `${c.y}%` }}
                    aria-label={c.name}
                    className={`absolute h-11 w-11 -translate-x-1/2 -translate-y-1/2 rounded-full border transition-transform hover:scale-110 ${
                      activeCrater === idx
                        ? "border-[#050712] bg-[#050712]/70 ring-4 ring-[#e9c484]"
                        : "border-[#050712]/40 bg-[#050712]/25"
                    }`}
                  />
                ))}
              </div>
            </div>

            <div className="space-y-4 text-start lg:col-span-7">
              <h2 className="font-poetic text-3xl text-ivory sm:text-4xl">{page.title}</h2>
              <div className="rounded-2xl border border-[#e9c484]/35 bg-[#12101d]/85 p-6">
                <span className="text-xs text-[#e9c484]">{craters[activeCrater].name}</span>
                <p className="font-poetic mt-2 text-2xl text-ivory sm:text-3xl">
                  {craters[activeCrater].note}
                </p>
              </div>
              <p className="text-xs text-slate-quiet">اضغطي على النقاط الثلاث فوق سطح البدر لاكتشاف كل منطقة</p>
            </div>
          </div>
        </StageShell>
      );
    }

    // ── STAGE 16: Candle Shadow Silk Screen ──
    case 16:
      return (
        <StageShell
          page={page}
          conceptTag="شاشة ضوء الشمعة"
          backdropCss={`radial-gradient(circle at 50% 60%, rgba(212,138,155,${0.12 + flameWarmth / 450}) 0%, #0b0915 65%)`}
          accentColor="#e29eae"
        >
          <div className="mx-auto max-w-2xl space-y-6 text-center">
            <h2 className="font-poetic text-3xl text-ivory sm:text-4xl">{page.title}</h2>
            <div className="rounded-3xl border border-rose-velvet/30 bg-[#120d1b]/80 p-8">
              <Flame
                className="mx-auto mb-4 text-[#f0cb8b] transition-transform"
                style={{ transform: `scale(${0.8 + flameWarmth / 110})` }}
                size={36}
              />
              <p className="font-poetic text-2xl text-ivory">{page.mainLine}</p>
              <p
                className="font-poetic mt-3 text-xl transition-opacity"
                style={{ opacity: 0.3 + flameWarmth / 140, color: "#f7d1db" }}
              >
                {page.secondLine}
              </p>
              {flameWarmth >= 70 && (
                <p className="font-handwritten mt-4 text-2xl text-champagne">{page.whisper}</p>
              )}
            </div>
            <div className="flex items-center justify-center gap-3">
              <span className="text-xs text-mist">ضوء خافت</span>
              <input
                type="range"
                min={15}
                max={100}
                value={flameWarmth}
                onChange={(e) => setFlameWarmth(Number(e.target.value))}
                aria-label="قوة ضوء الشمعة"
                className="qamari-slider w-56"
              />
              <span className="text-xs text-rose-velvet">دفء كامل</span>
            </div>
          </div>
        </StageShell>
      );

    // ── STAGE 17: Planetary Orrery Ring Alignment ──
    case 17: {
      const aligned = ringAngles.every((a) => a % 360 === 0);
      const rotateRing = (idx: 0 | 1 | 2) => {
        qamariAudio.playNote(261.63 + idx * 80);
        setRingAngles((prev) => {
          const copy: [number, number, number] = [...prev] as [number, number, number];
          copy[idx] = (copy[idx] + 45) % 360;
          return copy;
        });
      };
      return (
        <StageShell
          page={page}
          conceptTag="مدارات الكواكب"
          backdropCss="radial-gradient(circle at 50% 40%, #1f2438 0%, #060812 68%)"
          accentColor="#d8dce8"
        >
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="flex flex-col items-center gap-4 lg:col-span-5">
              <div className="relative flex h-60 w-60 items-center justify-center">
                {[0, 1, 2].map((idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => rotateRing(idx as 0 | 1 | 2)}
                    aria-label={`تدوير المدار ${toArabicDigits(idx + 1)}`}
                    style={{
                      width: `${220 - idx * 54}px`,
                      height: `${220 - idx * 54}px`,
                      transform: `rotate(${ringAngles[idx]}deg)`,
                    }}
                    className="absolute rounded-full border border-champagne/40 transition-transform duration-300 hover:border-champagne"
                  >
                    <span className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-champagne" />
                  </button>
                ))}
                <span className="h-5 w-5 rounded-full bg-ivory" />
              </div>
              <span className="text-xs text-slate-quiet">
                {aligned ? "اصطفّت المدارات في خط واحد ✦" : "اضغطي على الحلقات الثلاث لمحاذاة النقاط الذهبية نحو الأعلى"}
              </span>
            </div>
            <div className="space-y-4 text-start lg:col-span-7">
              <h2 className="font-poetic text-3xl text-ivory sm:text-4xl">{page.title}</h2>
              <p className="font-poetic text-2xl text-mist">{page.mainLine}</p>
              <p className="font-poetic text-2xl text-champagne">{page.secondLine}</p>
              {aligned && <p className="font-handwritten text-2xl text-ivory">{page.whisper}</p>}
            </div>
          </div>
        </StageShell>
      );
    }

    // ── STAGE 18: Pre-Dawn Horizon Elevation ──
    case 18:
      return (
        <StageShell
          page={page}
          conceptTag="شروق السكون"
          backdropCss={`linear-gradient(180deg, #07101f 0%, rgba(36,96,92,${0.25 + dawnHeight / 180}) ${100 - dawnHeight / 2}%, #1f1728 100%)`}
          accentColor="#9ad6c3"
        >
          <div className="mx-auto max-w-2xl space-y-6 text-center">
            <h2 className="font-poetic text-3xl text-ivory sm:text-4xl">{page.title}</h2>
            <div className="relative h-56 overflow-hidden rounded-3xl border border-[#9ad6c3]/30 bg-[#07111a] p-6">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 h-28 w-28 -translate-x-1/2 rounded-full bg-gradient-to-t from-[#dfc18a]/65 to-[#f5efe6]/90 blur-sm transition-all duration-300"
                style={{ bottom: `${dawnHeight - 30}%` }}
              />
              <div className="relative z-10 flex h-full flex-col justify-center space-y-3">
                <p className="font-poetic text-2xl text-ivory">{page.mainLine}</p>
                <p className="font-poetic text-xl text-[#c9ece0]">{page.secondLine}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                qamariAudio.playSfx("flowerReveal");
                setDawnHeight((h) => (h >= 80 ? 15 : h + 25));
              }}
              className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-[#9ad6c3]/45 bg-[#0b1b22] px-5 text-sm text-ivory"
            >
              <Sun className="h-4 w-4 text-[#dfc18a]" />
              <span>ارفعي نور الفجر ({toArabicDigits(dawnHeight)}٪)</span>
            </button>
          </div>
        </StageShell>
      );

    // ── STAGE 19: Winter Frost Pane Wipe ──
    default: {
      const panes = [0, 1, 2];
      const clearedAll = frostCleared.length === 3;
      return (
        <StageShell
          page={page}
          conceptTag="زجاج الشتاء المتجمد"
          backdropCss="radial-gradient(ellipse at 50% 30%, #2b3556 0%, #090d1b 70%)"
          accentColor="#dce2f4"
        >
          <div className="mx-auto max-w-2xl space-y-6 text-center">
            <h2 className="font-poetic text-3xl text-ivory sm:text-4xl">{page.title}</h2>
            <p className="text-xs text-mist">امسحي الصقيع عن الألواح الثلاثة لتقرئي الكلمات الدافئة خلف الزجاج</p>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              {[page.mainLine, page.secondLine, page.whisper].map((txt, idx) => {
                const isClear = frostCleared.includes(idx);
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => {
                      qamariAudio.playSfx("transition");
                      setFrostCleared((p) => (p.includes(idx) ? p : [...p, idx]));
                    }}
                    className="relative flex min-h-40 items-center justify-center overflow-hidden rounded-2xl border border-[#dce2f4]/30 bg-[#0d1428] p-5 text-center"
                  >
                    <p className={`font-poetic text-lg transition-all duration-500 ${isClear ? "text-ivory blur-0" : "text-ivory/25 blur-md"}`}>
                      {txt}
                    </p>
                    {!isClear && (
                      <span className="absolute inset-0 flex items-center justify-center bg-[#dce2f4]/10 text-xs text-[#dce2f4] backdrop-blur-md">
                        <Eye className="me-1.5 h-4 w-4" /> امسحي الصقيع
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
            {clearedAll && <p className="text-xs text-champagne">انقشع الصقيع عن النافذة كاملة</p>}
          </div>
        </StageShell>
      );
    }
  }
}
