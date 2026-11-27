"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Compass,
  Droplets,
  Flame,
  Lamp,
  Navigation,
  RotateCw,
  Ship,
  Sparkles,
  Sun,
  Wind,
} from "lucide-react";
import { StageRendererProps, StageShell } from "@/components/stages/StageShell";
import { qamariAudio } from "@/lib/audio-engine";
import { toArabicDigits } from "@/lib/format-ar";

/**
 * STAGE PACK E — Stages 56 through 67 (12 Completely Distinct Worlds & Mechanics)
 */
export function StagePackE({ page }: StageRendererProps) {
  const n = page.pageNumber;

  const [boatPos, setBoatPos] = useState(1);
  const [fogDimmer, setFogDimmer] = useState(30);
  const [ripples, setRipples] = useState<number[]>([]);
  const [oilWick, setOilWick] = useState(35);
  const [beamAngle, setBeamAngle] = useState(-30);
  const [fountainOn, setFountainOn] = useState(false);
  const [auroraSweep, setAuroraSweep] = useState(40);
  const [curtainsOpen, setCurtainsOpen] = useState(false);
  const [astrolabeSpin, setAstrolabeSpin] = useState(0);
  const [sunsetPos, setSunsetPos] = useState(25);
  const [tilesRot, setTilesRot] = useState<[number, number, number, number]>([90, 180, 270, 90]);
  const [vaneAngle, setVaneAngle] = useState(0);

  switch (n) {
    // ── STAGE 56: Origami Paper Boat Voyage ──
    case 56:
      return (
        <StageShell
          page={page}
          conceptTag="رحلة الزورق الورقي"
          backdropCss="linear-gradient(180deg, #071329 0%, #10254a 65%, #060d1c 100%)"
          accentColor="#9ec4ec"
        >
          <div className="mx-auto max-w-2xl space-y-6 text-center">
            <h2 className="font-poetic text-3xl text-ivory sm:text-4xl">{page.title}</h2>
            <div className="relative flex h-36 items-center justify-between rounded-3xl border border-[#9ec4ec]/30 bg-[#08152c] px-8">
              {[1, 2, 3].map((buoy) => (
                <button
                  key={buoy}
                  type="button"
                  onClick={() => {
                    qamariAudio.playNote(293.66 + buoy * 75);
                    setBoatPos(buoy);
                  }}
                  className={`flex h-12 w-12 items-center justify-center rounded-full border ${
                    boatPos === buoy ? "border-champagne bg-champagne/25 text-champagne" : "border-hairline text-mist"
                  }`}
                >
                  {boatPos === buoy ? <Ship className="h-5 w-5" /> : toArabicDigits(buoy)}
                </button>
              ))}
            </div>
            <p className="font-poetic text-2xl text-ivory">
              {boatPos === 1 ? page.mainLine : boatPos === 2 ? page.secondLine : page.whisper}
            </p>
          </div>
        </StageShell>
      );

    // ── STAGE 57: Wooden Pier Fog Lamp Dimmer ──
    case 57:
      return (
        <StageShell
          page={page}
          conceptTag="مصباح رصيف الضباب"
          backdropCss={`radial-gradient(circle at 50% 30%, rgba(216,220,232,${0.08 + fogDimmer / 300}) 0%, #090b14 68%)`}
          accentColor="#d8dce8"
        >
          <div className="mx-auto max-w-xl space-y-6 text-center">
            <h2 className="font-poetic text-3xl text-ivory sm:text-4xl">{page.title}</h2>
            <div className="rounded-3xl border border-hairline bg-[#0e111d] p-8">
              <Lamp className="mx-auto mb-3 h-10 w-10 text-champagne" style={{ opacity: 0.3 + fogDimmer / 130 }} />
              <p className="font-poetic text-2xl text-ivory" style={{ opacity: 0.25 + fogDimmer / 120 }}>
                {page.mainLine}
              </p>
              {fogDimmer >= 70 && <p className="font-handwritten mt-4 text-2xl text-champagne">{page.whisper}</p>}
            </div>
            <input
              type="range"
              min={10}
              max={100}
              value={fogDimmer}
              onChange={(e) => setFogDimmer(Number(e.target.value))}
              aria-label="رفع إضاءة مصباح الرصيف"
              className="qamari-slider w-64"
            />
          </div>
        </StageShell>
      );

    // ── STAGE 58: Raindrop Ripple Pond Symphony ──
    case 58:
      return (
        <StageShell
          page={page}
          conceptTag="سمفونية قطرات المطر"
          backdropCss="radial-gradient(circle at 50% 50%, #153e3d 0%, #061015 68%)"
          accentColor="#9ad6c3"
        >
          <div className="mx-auto max-w-2xl space-y-5 text-center">
            <h2 className="font-poetic text-3xl text-ivory sm:text-4xl">{page.title}</h2>
            <button
              type="button"
              onClick={() => {
                qamariAudio.playNote(349.23 + (ripples.length % 5) * 68);
                setRipples((r) => [...r.slice(-5), Date.now()]);
              }}
              className="relative mx-auto flex h-56 w-full flex-col items-center justify-center overflow-hidden rounded-3xl border border-[#9ad6c3]/35 bg-[#061519] p-6"
            >
              {ripples.map((id) => (
                <motion.span
                  key={id}
                  initial={{ scale: 0.2, opacity: 0.85 }}
                  animate={{ scale: 2.6, opacity: 0 }}
                  transition={{ duration: 1.4 }}
                  className="pointer-events-none absolute h-20 w-20 rounded-full border border-[#9ad6c3]"
                />
              ))}
              <Droplets className="mb-2 h-7 w-7 text-[#9ad6c3]" />
              <p className="font-poetic text-2xl text-ivory">{page.mainLine}</p>
              <span className="mt-2 text-xs text-slate-quiet">المسي سطح الماء لصنع نغمات دائرية</span>
            </button>
          </div>
        </StageShell>
      );

    // ── STAGE 59: Antique Oil Lamp Brass Wheel ──
    case 59:
      return (
        <StageShell
          page={page}
          conceptTag="مصباح الزيت العتيق"
          backdropCss={`radial-gradient(circle at 50% 45%, rgba(233,196,132,${0.12 + oilWick / 350}) 0%, #0e0a12 68%)`}
          accentColor="#e9c484"
        >
          <div className="mx-auto max-w-xl space-y-6 text-center">
            <h2 className="font-poetic text-3xl text-ivory sm:text-4xl">{page.title}</h2>
            <div className="rounded-3xl border border-[#e9c484]/35 bg-[#181115] p-8">
              <Flame className="mx-auto mb-3 h-11 w-11 text-[#f8e2b8]" style={{ transform: `scale(${0.7 + oilWick / 100})` }} />
              <p className="font-poetic text-2xl text-ivory">{page.mainLine}</p>
              <p className="font-poetic mt-2 text-xl text-[#e9c484]">{page.secondLine}</p>
              {oilWick >= 80 && <p className="font-handwritten mt-3 text-2xl text-ivory">{page.whisper}</p>}
            </div>
            <input
              type="range"
              min={15}
              max={100}
              value={oilWick}
              onChange={(e) => setOilWick(Number(e.target.value))}
              aria-label="تدوير عجلة فتيل المصباح"
              className="qamari-slider w-64"
            />
          </div>
        </StageShell>
      );

    // ── STAGE 60: Lighthouse Rotating Spotlight Beam ──
    case 60: {
      const litIsland = Math.abs(beamAngle - 15) <= 12;
      return (
        <StageShell
          page={page}
          conceptTag="شعاع المنارة البحرية"
          backdropCss="radial-gradient(ellipse at 25% 35%, #2c204a 0%, #070814 68%)"
          accentColor="#c9b3e8"
        >
          <div className="mx-auto max-w-2xl space-y-6 text-center">
            <h2 className="font-poetic text-3xl text-ivory sm:text-4xl">{page.title}</h2>
            <div className="relative flex h-56 items-center justify-center overflow-hidden rounded-3xl border border-hairline bg-[#080a18] p-6">
              <div
                aria-hidden="true"
                style={{ transform: `rotate(${beamAngle}deg)`, transformOrigin: "left center" }}
                className="pointer-events-none absolute left-6 h-16 w-[85%] bg-gradient-to-r from-[#dfc18a]/50 to-transparent blur-md transition-transform"
              />
              <div className="relative z-10 space-y-2">
                <p className="font-poetic text-2xl text-ivory">{page.mainLine}</p>
                {litIsland && <p className="font-handwritten text-2xl text-champagne">{page.whisper}</p>}
              </div>
            </div>
            <input
              type="range"
              min={-40}
              max={40}
              value={beamAngle}
              onChange={(e) => setBeamAngle(Number(e.target.value))}
              aria-label="توجيه شعاع المنارة"
              className="qamari-slider w-64"
            />
          </div>
        </StageShell>
      );
    }

    // ── STAGE 61: Andalusian Courtyard Fountain ──
    case 61:
      return (
        <StageShell
          page={page}
          conceptTag="نافورة الفناء الأندلسي"
          backdropCss="radial-gradient(ellipse at 50% 30%, #2a2c54 0%, #080b18 68%)"
          accentColor="#dfc18a"
        >
          <div className="mx-auto max-w-2xl space-y-6 text-center">
            <h2 className="font-poetic text-3xl text-ivory sm:text-4xl">{page.title}</h2>
            <button
              type="button"
              onClick={() => {
                qamariAudio.playSfx("flowerReveal");
                setFountainOn((f) => !f);
              }}
              className="mx-auto flex h-44 w-44 flex-col items-center justify-center gap-2 rounded-3xl border border-champagne/40 bg-[#12162d] rotate-45"
            >
              <div className="-rotate-45 flex flex-col items-center gap-2">
                <Droplets className={`h-9 w-9 ${fountainOn ? "text-[#9ec4ec]" : "text-champagne"}`} />
                <span className="text-xs text-ivory">{fountainOn ? "تتدفق النافورة" : "شغّلي النافورة"}</span>
              </div>
            </button>
            <p className="font-poetic pt-3 text-2xl text-ivory">{page.mainLine}</p>
            {fountainOn && <p className="font-handwritten text-2xl text-champagne">{page.whisper}</p>}
          </div>
        </StageShell>
      );

    // ── STAGE 62: Interactive Emerald Aurora Curtain ──
    case 62:
      return (
        <StageShell
          page={page}
          conceptTag="ستائر شفق الزمرد"
          backdropCss={`linear-gradient(${110 + auroraSweep}deg, #06181a 0%, #19564e 45%, #2b1e48 80%, #050812 100%)`}
          accentColor="#9ad6c3"
        >
          <div className="mx-auto max-w-2xl space-y-6 text-start">
            <h2 className="font-poetic text-3xl text-ivory sm:text-5xl">{page.title}</h2>
            <p className="font-poetic text-2xl text-[#c9ece0]">{page.mainLine}</p>
            <p className="font-poetic text-xl text-ivory">{page.secondLine}</p>
            <input
              type="range"
              min={0}
              max={120}
              value={auroraSweep}
              onChange={(e) => setAuroraSweep(Number(e.target.value))}
              aria-label="تحريك تموّج الشفق"
              className="qamari-slider w-full"
            />
            <p className="text-xs text-mist">{page.whisper}</p>
          </div>
        </StageShell>
      );

    // ── STAGE 63: Silk Balcony Curtains Pullback ──
    case 63:
      return (
        <StageShell
          page={page}
          conceptTag="ستائر الشرفة الحريرية"
          backdropCss="radial-gradient(ellipse at 50% 25%, #4a2238 0%, #0b0814 68%)"
          accentColor="#e29eae"
        >
          <div className="relative mx-auto flex min-h-72 max-w-2xl flex-col items-center justify-center overflow-hidden rounded-3xl border border-rose-velvet/35 bg-[#120b18] p-8 text-center">
            <h2 className="font-poetic text-3xl text-ivory sm:text-4xl">{page.title}</h2>
            <p className="font-poetic mt-3 text-2xl text-[#f5ccd6]">{page.mainLine}</p>
            {curtainsOpen && <p className="font-handwritten mt-4 text-2xl text-champagne">{page.whisper}</p>}
            <motion.div
              animate={{ scaleX: curtainsOpen ? 0.14 : 0.52 }}
              style={{ transformOrigin: "left" }}
              className="pointer-events-none absolute inset-y-0 left-0 w-full bg-gradient-to-r from-[#2c1528] to-[#1e1022]/90"
            />
            <motion.div
              animate={{ scaleX: curtainsOpen ? 0.14 : 0.52 }}
              style={{ transformOrigin: "right" }}
              className="pointer-events-none absolute inset-y-0 right-0 w-full bg-gradient-to-l from-[#2c1528] to-[#1e1022]/90"
            />
            <button
              type="button"
              onClick={() => {
                qamariAudio.playSfx("paper");
                setCurtainsOpen((c) => !c);
              }}
              className="relative z-10 mt-6 min-h-11 rounded-xl border border-champagne bg-[#140d1d]/95 px-6 text-xs text-ivory"
            >
              {curtainsOpen ? "أسدلي الستائر" : "افتحي ستائر الشرفة"}
            </button>
          </div>
        </StageShell>
      );

    // ── STAGE 64: Rotating Antique Islamic Astrolabe ──
    case 64:
      return (
        <StageShell
          page={page}
          conceptTag="إسطرلاب الفلك الذهبي"
          backdropCss="radial-gradient(circle at 50% 40%, #4d351b 0%, #0d0a12 68%)"
          accentColor="#e9c484"
        >
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="flex flex-col items-center gap-4 lg:col-span-5">
              <button
                type="button"
                onClick={() => {
                  qamariAudio.playNote(329.63 + (astrolabeSpin % 4) * 55);
                  setAstrolabeSpin((s) => s + 60);
                }}
                aria-label="تدوير قرص الإسطرلاب"
                className="flex h-52 w-52 items-center justify-center rounded-full border-2 border-[#e9c484]/50 bg-[#171117]"
              >
                <RotateCw
                  className="h-24 w-24 text-[#e9c484] transition-transform duration-500"
                  style={{ transform: `rotate(${astrolabeSpin}deg)` }}
                  strokeWidth={1.1}
                />
              </button>
              <span className="text-xs text-mist">اضغطي لتدوير قرص النجوم</span>
            </div>
            <div className="space-y-4 text-start lg:col-span-7">
              <h2 className="font-poetic text-3xl text-ivory sm:text-4xl">{page.title}</h2>
              <p className="font-poetic text-2xl text-mist">{page.mainLine}</p>
              <p className="font-poetic text-2xl text-[#e9c484]">{page.secondLine}</p>
              {astrolabeSpin >= 120 && <p className="font-handwritten text-2xl text-ivory">{page.whisper}</p>}
            </div>
          </div>
        </StageShell>
      );

    // ── STAGE 65: Rose-Gold Sunset Horizon Slider ──
    case 65:
      return (
        <StageShell
          page={page}
          conceptTag="أفق شفق الورد"
          backdropCss={`linear-gradient(180deg, #1b1030 0%, rgba(186,84,112,${0.2 + sunsetPos / 180}) 55%, #090612 100%)`}
          accentColor="#e29eae"
        >
          <div className="mx-auto max-w-2xl space-y-6 text-center">
            <h2 className="font-poetic text-3xl text-ivory sm:text-4xl">{page.title}</h2>
            <Sun className="mx-auto h-14 w-14 text-[#f0cb8b]" style={{ transform: `translateY(${sunsetPos / 3}px)` }} />
            <p className="font-poetic text-2xl text-ivory">{page.mainLine}</p>
            <p className="font-poetic text-xl text-[#f5ccd6]">{page.secondLine}</p>
            <input
              type="range"
              min={0}
              max={90}
              value={sunsetPos}
              onChange={(e) => setSunsetPos(Number(e.target.value))}
              aria-label="تحريك لحظة الغروب"
              className="qamari-slider w-64"
            />
            {sunsetPos >= 60 && <p className="font-handwritten text-2xl text-champagne">{page.whisper}</p>}
          </div>
        </StageShell>
      );

    // ── STAGE 66: Geometric Mosaic Tile Puzzle ──
    case 66: {
      const solved = tilesRot.every((r) => r % 360 === 0);
      return (
        <StageShell
          page={page}
          conceptTag="فسيفساء فناء القمر"
          backdropCss="radial-gradient(circle at 50% 35%, #163058 0%, #060c1a 68%)"
          accentColor="#9ec4ec"
        >
          <div className="mx-auto max-w-2xl space-y-6 text-center">
            <h2 className="font-poetic text-3xl text-ivory sm:text-4xl">{page.title}</h2>
            <div className="mx-auto grid max-w-xs grid-cols-2 gap-3">
              {tilesRot.map((rot, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => {
                    qamariAudio.playNote(349.23 + idx * 55);
                    setTilesRot((prev) => {
                      const next = [...prev] as [number, number, number, number];
                      next[idx] = (next[idx] + 90) % 360;
                      return next;
                    });
                  }}
                  className="flex h-24 items-center justify-center rounded-2xl border border-[#9ec4ec]/40 bg-[#0d1c38]"
                >
                  <Navigation
                    className={`h-8 w-8 transition-transform duration-300 ${rot % 360 === 0 ? "text-champagne" : "text-[#9ec4ec]"}`}
                    style={{ transform: `rotate(${rot}deg)` }}
                  />
                </button>
              ))}
            </div>
            <p className="font-poetic text-2xl text-ivory">{page.mainLine}</p>
            {solved && <p className="font-handwritten text-2xl text-champagne">{page.whisper}</p>}
          </div>
        </StageShell>
      );
    }

    // ── STAGE 67: Rooftop Weathervane & Wind Ribbons ──
    default:
      return (
        <StageShell
          page={page}
          conceptTag="دوارة اتجاه الريح"
          backdropCss="radial-gradient(ellipse at 50% 28%, #342152 0%, #090816 68%)"
          accentColor="#c9b3e8"
        >
          <div className="mx-auto max-w-2xl space-y-6 text-center">
            <h2 className="font-poetic text-3xl text-ivory sm:text-4xl">{page.title}</h2>
            <button
              type="button"
              onClick={() => {
                qamariAudio.playSfx("transition");
                setVaneAngle((a) => a + 90);
              }}
              className="mx-auto flex h-32 w-32 items-center justify-center rounded-full border border-[#c9b3e8]/40 bg-[#151029]"
            >
              <Wind className="h-12 w-12 text-[#c9b3e8] transition-transform duration-500" style={{ transform: `rotate(${vaneAngle}deg)` }} />
            </button>
            <p className="font-poetic text-2xl text-ivory">{page.mainLine}</p>
            <p className="font-narrative text-base text-[#e4d7f7]">
              {page.choices?.[vaneAngle % 180 === 0 ? 0 : 1]?.reply ?? page.whisper}
            </p>
          </div>
        </StageShell>
      );
  }
}
