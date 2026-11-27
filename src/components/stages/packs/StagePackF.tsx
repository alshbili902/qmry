"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Cloud,
  Disc3,
  Flame,
  Music,
  Piano,
  Sparkles,
  TrainFront,
  Volume2,
  Wind,
} from "lucide-react";
import { StageRendererProps, StageShell } from "@/components/stages/StageShell";
import { qamariAudio } from "@/lib/audio-engine";
import { toArabicDigits } from "@/lib/format-ar";

/**
 * STAGE PACK F — Stages 68 through 79 (12 Completely Distinct Worlds & Mechanics)
 */
export function StagePackF({ page }: StageRendererProps) {
  const n = page.pageNumber;

  const [glassPanes, setGlassPanes] = useState<number[]>([]);
  const [balloonHeight, setBalloonHeight] = useState(10);
  const [harpStrums, setHarpStrums] = useState<number[]>([]);
  const [pianoPlayed, setPianoPlayed] = useState<number[]>([]);
  const [celloActive, setCelloActive] = useState<number | null>(null);
  const [boxOpen, setBoxOpen] = useState(false);
  const [trainStation, setTrainStation] = useState(0);
  const [cloudNotes, setCloudNotes] = useState<number[]>([]);
  const [breathPhase, setBreathPhase] = useState<"in" | "hold" | "out">("in");
  const [vinylSpinning, setVinylSpinning] = useState(false);
  const [echoSent, setEchoSent] = useState(false);
  const [bowlsRung, setBowlsRung] = useState<number[]>([]);

  switch (n) {
    // ── STAGE 68: Stained Glass Starlight Rose Window ──
    case 68: {
      const colors = ["#dfc18a", "#e29eae", "#9ec4ec", "#c9b3e8", "#9ad6c3"];
      return (
        <StageShell
          page={page}
          conceptTag="نافذة الزجاج الملوّن"
          backdropCss="radial-gradient(circle at 50% 35%, #2e2448 0%, #070812 68%)"
          accentColor="#dfc18a"
        >
          <div className="mx-auto max-w-2xl space-y-6 text-center">
            <h2 className="font-poetic text-3xl text-ivory sm:text-4xl">{page.title}</h2>
            <div className="flex flex-wrap justify-center gap-3">
              {colors.map((col, idx) => {
                const lit = glassPanes.includes(idx);
                return (
                  <button
                    key={col}
                    type="button"
                    onClick={() => {
                      qamariAudio.playNote(329.63 + idx * 65);
                      setGlassPanes((p) => (p.includes(idx) ? p : [...p, idx]));
                    }}
                    style={{
                      borderColor: lit ? col : "rgba(255,255,255,0.14)",
                      backgroundColor: lit ? `${col}33` : "rgba(11,16,36,0.7)",
                    }}
                    className="h-24 w-16 rounded-t-full border transition-all"
                    aria-label={`إضاءة لوح زجاج ${toArabicDigits(idx + 1)}`}
                  />
                );
              })}
            </div>
            <p className="font-poetic text-2xl text-ivory">{page.mainLine}</p>
            {glassPanes.length === 5 && <p className="font-handwritten text-2xl text-champagne">{page.whisper}</p>}
          </div>
        </StageShell>
      );
    }

    // ── STAGE 69: Hot Air Balloon Over Cloud Kingdom ──
    case 69:
      return (
        <StageShell
          page={page}
          conceptTag="منطاد مملكة السحاب"
          backdropCss="linear-gradient(180deg, #0b1128 0%, #242648 65%, #16182c 100%)"
          accentColor="#ece0cc"
        >
          <div className="mx-auto max-w-xl space-y-6 text-center">
            <h2 className="font-poetic text-3xl text-ivory sm:text-4xl">{page.title}</h2>
            <div className="relative flex h-56 flex-col items-center justify-end overflow-hidden rounded-3xl border border-hairline bg-[#0b1024] pb-6">
              <motion.div
                animate={{ y: -balloonHeight }}
                transition={{ duration: 0.7 }}
                className="flex flex-col items-center"
              >
                <div className="h-20 w-16 rounded-full border border-champagne/60 bg-gradient-to-b from-[#e29eae]/65 to-[#dfc18a]/40" />
                <div className="mt-1 h-4 w-6 rounded-sm border border-champagne/50 bg-[#241b16]" />
              </motion.div>
              <div className="mt-2 flex gap-6 opacity-40">
                <Cloud className="h-8 w-8 text-ivory" />
                <Cloud className="h-10 w-10 text-ivory" />
                <Cloud className="h-8 w-8 text-ivory" />
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                qamariAudio.playSfx("flowerReveal");
                setBalloonHeight((h) => (h >= 90 ? 10 : h + 30));
              }}
              className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-champagne/40 bg-[#171b33] px-5 text-xs text-ivory"
            >
              <Flame className="h-4 w-4 text-champagne" />
              <span>ارفعي المنطاد فوق السحاب</span>
            </button>
            <p className="font-poetic text-2xl text-ivory">{page.mainLine}</p>
            {balloonHeight >= 70 && <p className="font-handwritten text-2xl text-champagne">{page.whisper}</p>}
          </div>
        </StageShell>
      );

    // ── STAGE 70: Archway Golden Harp Strings ──
    case 70:
      return (
        <StageShell
          page={page}
          conceptTag="قيثارة البوابة"
          backdropCss="radial-gradient(ellipse at 50% 30%, #242d5a 0%, #070a16 68%)"
          accentColor="#b4c3f0"
        >
          <div className="mx-auto max-w-2xl space-y-6 text-center">
            <h2 className="font-poetic text-3xl text-ivory sm:text-4xl">{page.title}</h2>
            <div className="mx-auto flex h-44 max-w-md items-stretch justify-around rounded-t-[140px] border border-champagne/35 bg-[#0c1228] px-8 pt-8">
              {[293.66, 349.23, 440.0, 523.25, 659.25].map((freq, idx) => (
                <button
                  key={freq}
                  type="button"
                  onClick={() => {
                    qamariAudio.playNote(freq);
                    setHarpStrums((p) => (p.includes(idx) ? p : [...p, idx]));
                  }}
                  aria-label={`وتر القيثارة ${toArabicDigits(idx + 1)}`}
                  className="group flex w-8 justify-center"
                >
                  <span className={`h-full w-[2px] transition-colors ${harpStrums.includes(idx) ? "bg-champagne" : "bg-ivory/25 group-hover:bg-champagne"}`} />
                </button>
              ))}
            </div>
            <p className="font-poetic text-2xl text-ivory">{page.mainLine}</p>
            {harpStrums.length >= 3 && <p className="font-handwritten text-2xl text-champagne">{page.whisper}</p>}
          </div>
        </StageShell>
      );

    // ── STAGE 71: Grand Piano Illuminated Keys ──
    case 71: {
      const notes = [
        { label: "ري", freq: 293.66 },
        { label: "فا", freq: 349.23 },
        { label: "لا", freq: 440.0 },
        { label: "دو", freq: 523.25 },
      ];
      return (
        <StageShell
          page={page}
          conceptTag="مفاتيح البيانو الكبير"
          backdropCss="radial-gradient(circle at 50% 25%, #232a4f 0%, #050712 68%)"
          accentColor="#dfc18a"
        >
          <div className="mx-auto max-w-xl space-y-6 text-center">
            <h2 className="font-poetic text-3xl text-ivory sm:text-4xl">{page.title}</h2>
            <div className="mx-auto flex max-w-sm justify-center gap-2 rounded-2xl border border-hairline-gold bg-[#0b0e1c] p-4">
              {notes.map((k, idx) => (
                <button
                  key={k.label}
                  type="button"
                  onClick={() => {
                    qamariAudio.playNote(k.freq);
                    setPianoPlayed((p) => (p.includes(idx) ? p : [...p, idx]));
                  }}
                  className={`flex h-32 w-16 items-end justify-center rounded-b-xl border pb-3 text-xs font-medium transition-colors active:translate-y-1 ${
                    pianoPlayed.includes(idx) ? "border-champagne bg-[#f5efe6] text-void" : "border-hairline bg-[#e8e2d8]/85 text-void/70"
                  }`}
                >
                  {k.label}
                </button>
              ))}
            </div>
            <p className="font-poetic text-2xl text-ivory">{page.mainLine}</p>
            {pianoPlayed.length >= 3 && <p className="font-handwritten text-2xl text-champagne">{page.whisper}</p>}
          </div>
        </StageShell>
      );
    }

    // ── STAGE 72: Warm Cello Bow Resonance ──
    case 72:
      return (
        <StageShell
          page={page}
          conceptTag="أوتار التشيللو الدافئة"
          backdropCss="radial-gradient(circle at 35% 40%, #2b3042 0%, #080a12 68%)"
          accentColor="#d8dce8"
        >
          <div className="mx-auto max-w-2xl space-y-6 text-start">
            <h2 className="font-poetic text-3xl text-ivory sm:text-4xl">{page.title}</h2>
            <div className="space-y-3 rounded-3xl border border-hairline bg-[#0f1320] p-6">
              {[146.83, 196.0, 220.0, 293.66].map((hz, i) => (
                <button
                  key={hz}
                  type="button"
                  onClick={() => {
                    qamariAudio.playNote(hz);
                    setCelloActive(i);
                  }}
                  className="flex min-h-11 w-full items-center gap-4 rounded-xl px-3 hover:bg-ivory/5"
                >
                  <span className="text-xs text-slate-quiet">وتر {toArabicDigits(i + 1)}</span>
                  <span className={`h-[2px] flex-1 rounded-full transition-colors ${celloActive === i ? "bg-champagne" : "bg-ivory/25"}`} />
                </button>
              ))}
            </div>
            <p className="font-poetic text-2xl text-ivory">{page.mainLine}</p>
            {celloActive !== null && <p className="font-handwritten text-2xl text-champagne">{page.whisper}</p>}
          </div>
        </StageShell>
      );

    // ── STAGE 73: Jeweled Velvet Music Box Lid ──
    case 73:
      return (
        <StageShell
          page={page}
          conceptTag="صندوق الموسيقى المخملي"
          backdropCss="radial-gradient(circle at 50% 35%, #4a2136 0%, #0c0712 68%)"
          accentColor="#e29eae"
        >
          <div className="mx-auto max-w-xl space-y-6 text-center">
            <h2 className="font-poetic text-3xl text-ivory sm:text-4xl">{page.title}</h2>
            <button
              type="button"
              onClick={() => {
                qamariAudio.playSfx("giftOpen");
                setBoxOpen((o) => !o);
              }}
              className="mx-auto flex h-44 w-56 flex-col items-center justify-center gap-3 rounded-3xl border border-rose-velvet/45 bg-[#1f0f1d] shadow-[inset_0_1px_0_rgba(245,239,230,0.08)] transition-[border-color,transform] duration-300 hover:border-champagne/60 active:scale-[0.98]"
            >
              <Music
                className={`h-10 w-10 text-champagne transition-transform duration-500 ${
                  boxOpen ? "-translate-y-1.5 scale-110" : ""
                }`}
                strokeWidth={1.5}
              />
              <span className="text-xs text-ivory">{boxOpen ? "يعزف الصندوق بهدوء" : "افتحي غطاء صندوق الموسيقى"}</span>
            </button>
            <p className="font-poetic text-2xl text-ivory">{page.mainLine}</p>
            {boxOpen && <p className="font-handwritten text-2xl text-rose-velvet">{page.whisper}</p>}
          </div>
        </StageShell>
      );

    // ── STAGE 74: Magical Midnight Train Window (Signature Train Journey!) ──
    case 74: {
      const stations = [
        { name: "محطة المطر", view: page.mainLine },
        { name: "جسر الأضواء", view: page.secondLine },
        { name: "محطة القمر", view: page.whisper },
      ];
      return (
        <StageShell
          page={page}
          conceptTag="نافذة القطار الليلي"
          backdropCss="linear-gradient(180deg, #071226 0%, #112445 60%, #060a16 100%)"
          accentColor="#9ec4ec"
        >
          <div className="mx-auto max-w-2xl space-y-6 text-center">
            <h2 className="font-poetic text-3xl text-ivory sm:text-4xl">{page.title}</h2>
            <div className="overflow-hidden rounded-[2rem] border-4 border-[#1d2842] bg-[#081326] p-8 shadow-2xl">
              <div className="mb-4 flex items-center justify-between text-xs text-[#9ec4ec]">
                <span className="inline-flex items-center gap-1.5">
                  <TrainFront className="h-4 w-4" />
                  <span>{stations[trainStation].name}</span>
                </span>
                <span className="tabular-nums">{toArabicDigits(trainStation + 1)} / ٣</span>
              </div>
              <p className="font-poetic min-h-[72px] text-2xl text-ivory sm:text-3xl">
                {stations[trainStation].view}
              </p>
            </div>
            <div className="flex justify-center gap-2">
              {stations.map((s, idx) => (
                <button
                  key={s.name}
                  type="button"
                  onClick={() => {
                    qamariAudio.playSfx("transition");
                    setTrainStation(idx);
                  }}
                  className={`min-h-10 rounded-xl border px-4 text-xs ${
                    trainStation === idx ? "border-[#9ec4ec] bg-[#102446] text-ivory" : "border-hairline text-mist"
                  }`}
                >
                  {s.name}
                </button>
              ))}
            </div>
          </div>
        </StageShell>
      );
    }

    // ── STAGE 75: Cloud Kingdom Melodic Stepping Stones ──
    case 75:
      return (
        <StageShell
          page={page}
          conceptTag="غيوم اللحن"
          backdropCss="radial-gradient(ellipse at 50% 30%, #372256 0%, #090814 68%)"
          accentColor="#c9b3e8"
        >
          <div className="mx-auto max-w-2xl space-y-6 text-center">
            <h2 className="font-poetic text-3xl text-ivory sm:text-4xl">{page.title}</h2>
            <div className="flex flex-wrap justify-center gap-4">
              {[0, 1, 2, 3].map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => {
                    qamariAudio.playNote(392 + c * 65);
                    setCloudNotes((p) => (p.includes(c) ? p : [...p, c]));
                  }}
                  className={`flex h-20 w-28 items-center justify-center rounded-full border transition-transform hover:-translate-y-1 ${
                    cloudNotes.includes(c) ? "border-[#c9b3e8] bg-[#261a42] text-champagne" : "border-hairline bg-[#130e24] text-mist"
                  }`}
                >
                  <Cloud className="h-7 w-7" />
                </button>
              ))}
            </div>
            <p className="font-poetic text-2xl text-ivory">{page.mainLine}</p>
            {cloudNotes.length >= 3 && <p className="font-handwritten text-2xl text-[#e4d7f7]">{page.whisper}</p>}
          </div>
        </StageShell>
      );

    // ── STAGE 76: Calm Breathing Rhythm Ring ──
    case 76: {
      const labels = { in: "شهيق هادئ...", hold: "سكون...", out: "زفير مريح..." };
      return (
        <StageShell
          page={page}
          conceptTag="دائرة التنفس الهادئ"
          backdropCss="radial-gradient(circle at 50% 45%, #2e2924 0%, #090a12 68%)"
          accentColor="#ece0cc"
        >
          <div className="mx-auto max-w-xl space-y-6 text-center">
            <h2 className="font-poetic text-3xl text-ivory sm:text-4xl">{page.title}</h2>
            <button
              type="button"
              onClick={() => {
                qamariAudio.playSfx("transition");
                setBreathPhase((b) => (b === "in" ? "hold" : b === "hold" ? "out" : "in"));
              }}
              className="mx-auto flex h-44 w-44 items-center justify-center rounded-full border border-champagne/40 bg-[#171824] transition-transform duration-700"
              style={{ transform: breathPhase === "hold" ? "scale(1.12)" : breathPhase === "out" ? "scale(0.92)" : "scale(1)" }}
            >
              <span className="font-poetic text-xl text-champagne">{labels[breathPhase]}</span>
            </button>
            <p className="font-poetic text-2xl text-ivory">{page.mainLine}</p>
            <p className="text-sm text-mist">{page.whisper}</p>
          </div>
        </StageShell>
      );
    }

    // ── STAGE 77: Midnight Vinyl Record Turntable ──
    case 77:
      return (
        <StageShell
          page={page}
          conceptTag="أسطوانة الفينيل الليلية"
          backdropCss="radial-gradient(circle at 45% 40%, #4d351b 0%, #0c0a12 68%)"
          accentColor="#e9c484"
        >
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="flex flex-col items-center gap-4 lg:col-span-5">
              <button
                type="button"
                onClick={() => {
                  qamariAudio.playSfx("flowerReveal");
                  setVinylSpinning((s) => !s);
                }}
                className="flex h-48 w-48 items-center justify-center rounded-full border-2 border-[#e9c484]/45 bg-[#12101a]"
              >
                <Disc3 className={`h-28 w-28 text-[#e9c484] ${vinylSpinning ? "animate-spin" : ""}`} strokeWidth={1.1} />
              </button>
              <span className="text-xs text-mist">{vinylSpinning ? "الأسطوانة تدور بهدوء" : "ضعي الإبرة لتدور الأسطوانة"}</span>
            </div>
            <div className="space-y-4 text-start lg:col-span-7">
              <h2 className="font-poetic text-3xl text-ivory sm:text-4xl">{page.title}</h2>
              <p className="font-poetic text-2xl text-mist">{page.mainLine}</p>
              <p className="font-poetic text-2xl text-[#e9c484]">{page.secondLine}</p>
              {vinylSpinning && <p className="font-handwritten text-2xl text-ivory">{page.whisper}</p>}
            </div>
          </div>
        </StageShell>
      );

    // ── STAGE 78: Whispering Moonlit Canyon Echo ──
    case 78:
      return (
        <StageShell
          page={page}
          conceptTag="صدى الوادي القمري"
          backdropCss="radial-gradient(ellipse at 50% 60%, #4e1c30 0%, #0b0712 68%)"
          accentColor="#e395a6"
        >
          <div className="mx-auto max-w-2xl space-y-6 text-center">
            <h2 className="font-poetic text-3xl text-ivory sm:text-4xl">{page.title}</h2>
            <button
              type="button"
              onClick={() => {
                qamariAudio.playNote(440);
                setEchoSent(true);
              }}
              className="inline-flex min-h-12 items-center gap-2 rounded-xl border border-[#e395a6]/45 bg-[#1c0d18] px-6 text-sm text-ivory"
            >
              <Volume2 className="h-4 w-4 text-[#e395a6]" />
              <span>أرسلي الهمسة عبر الوادي</span>
            </button>
            <div className="space-y-3">
              <p className="font-poetic text-3xl text-ivory">{page.mainLine}</p>
              {echoSent && (
                <>
                  <p className="font-poetic text-2xl text-[#f6cbd5]/75">{page.secondLine}</p>
                  <p className="font-handwritten text-xl text-champagne/60">{page.whisper}</p>
                </>
              )}
            </div>
          </div>
        </StageShell>
      );

    // ── STAGE 79: Singing Crystal Bowls ──
    default:
      return (
        <StageShell
          page={page}
          conceptTag="أوعية الكريستال المغنّية"
          backdropCss="radial-gradient(circle at 50% 40%, #154540 0%, #061015 68%)"
          accentColor="#9ad6c3"
        >
          <div className="mx-auto max-w-2xl space-y-6 text-center">
            <h2 className="font-poetic text-3xl text-ivory sm:text-4xl">{page.title}</h2>
            <div className="flex justify-center gap-5">
              {[293.66, 440.0, 587.33].map((hz, idx) => (
                <button
                  key={hz}
                  type="button"
                  onClick={() => {
                    qamariAudio.playNote(hz);
                    setBowlsRung((p) => (p.includes(idx) ? p : [...p, idx]));
                  }}
                  className={`flex h-24 w-24 items-center justify-center rounded-b-[2.5rem] rounded-t-md border transition-all ${
                    bowlsRung.includes(idx) ? "border-[#9ad6c3] bg-[#9ad6c3]/20 text-ivory" : "border-hairline bg-[#0a1c20] text-mist"
                  }`}
                >
                  <Sparkles className="h-6 w-6" />
                </button>
              ))}
            </div>
            <p className="font-poetic text-2xl text-ivory">{page.mainLine}</p>
            {bowlsRung.length === 3 && <p className="font-handwritten text-2xl text-[#c9ece0]">{page.whisper}</p>}
          </div>
        </StageShell>
      );
  }
}
