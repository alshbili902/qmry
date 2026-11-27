"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Bell,
  Clock,
  Fish,
  Flame,
  Footprints,
  KeyRound,
  Leaf,
  Shell,
  Sparkles,
  Waves,
} from "lucide-react";
import { StageRendererProps, StageShell } from "@/components/stages/StageShell";
import { qamariAudio } from "@/lib/audio-engine";
import { toArabicDigits } from "@/lib/format-ar";

/**
 * STAGE PACK D — Stages 44 through 55 (12 Completely Distinct Worlds & Mechanics)
 */
export function StagePackD({ page }: StageRendererProps) {
  const n = page.pageNumber;

  const [pathStep, setPathStep] = useState(1);
  const [midnightHour, setMidnightHour] = useState(10);
  const [lavenderSwiped, setLavenderSwiped] = useState(0);
  const [chimeHits, setChimeHits] = useState<number[]>([]);
  const [firefliesCaught, setFirefliesCaught] = useState<number[]>([]);
  const [lotusOpen, setLotusOpen] = useState(false);
  const [ivyCleared, setIvyCleared] = useState(false);
  const [diveDepth, setDiveDepth] = useState(10);
  const [wickLit, setWickLit] = useState(false);
  const [shellOpened, setShellOpened] = useState(false);
  const [mirrorSplit, setMirrorSplit] = useState(50);
  const [riverLanterns, setRiverLanterns] = useState(1);

  switch (n) {
    // ── STAGE 44: Moonlit Rose Pergola 3-Step Walk ──
    case 44:
      return (
        <StageShell
          page={page}
          conceptTag="ممر أقواس الورد"
          backdropCss="radial-gradient(ellipse at 50% 20%, #4d2238 0%, #0c0814 68%)"
          accentColor="#e29eae"
        >
          <div className="mx-auto max-w-2xl space-y-6 text-center">
            <h2 className="font-poetic text-3xl text-ivory sm:text-4xl">{page.title}</h2>
            <div className="flex justify-center gap-4">
              {[1, 2, 3].map((step) => (
                <button
                  key={step}
                  type="button"
                  onClick={() => {
                    qamariAudio.playSfx("transition");
                    setPathStep(step);
                  }}
                  className={`flex min-h-14 items-center gap-2 rounded-2xl border px-5 text-xs transition-colors ${
                    pathStep >= step ? "border-rose-velvet bg-[#2a1322] text-ivory" : "border-hairline text-slate-quiet"
                  }`}
                >
                  <Footprints className="h-4 w-4 text-rose-velvet" />
                  <span>خطوة {toArabicDigits(step)}</span>
                </button>
              ))}
            </div>
            <div className="rounded-3xl border border-rose-velvet/30 bg-[#140a16]/85 p-8">
              <p className="font-poetic text-2xl text-ivory">
                {pathStep === 1 ? page.mainLine : pathStep === 2 ? page.secondLine : page.whisper}
              </p>
            </div>
          </div>
        </StageShell>
      );

    // ── STAGE 45: Midnight Moonflower Time-Lapse ──
    case 45:
      return (
        <StageShell
          page={page}
          conceptTag="تفتّح زهرة منتصف الليل"
          backdropCss="radial-gradient(circle at 50% 30%, #242b52 0%, #060814 68%)"
          accentColor="#dfc18a"
        >
          <div className="mx-auto max-w-xl space-y-6 text-center">
            <h2 className="font-poetic text-3xl text-ivory sm:text-4xl">{page.title}</h2>
            <div className="flex items-center justify-center gap-2 text-sm text-champagne">
              <Clock className="h-4 w-4" />
              <span className="tabular-nums">الساعة {toArabicDigits(midnightHour)}:٠٠ ليلاً</span>
            </div>
            <input
              type="range"
              min={8}
              max={12}
              step={1}
              value={midnightHour}
              onChange={(e) => setMidnightHour(Number(e.target.value))}
              aria-label="تقديم ساعة الليل"
              className="qamari-slider w-64"
            />
            <div className="rounded-3xl border border-hairline-gold bg-[#0c1024] p-7">
              <p className="font-poetic text-2xl text-ivory">{page.mainLine}</p>
              <p className="font-poetic mt-2 text-xl text-champagne">{page.secondLine}</p>
              {midnightHour === 12 && <p className="font-handwritten mt-4 text-2xl text-ivory">{page.whisper}</p>}
            </div>
          </div>
        </StageShell>
      );

    // ── STAGE 46: Glowing Lavender Breeze Field ──
    case 46:
      return (
        <StageShell
          page={page}
          conceptTag="حقل الخزامى"
          backdropCss="radial-gradient(ellipse at 50% 70%, #3d245e 0%, #0b0816 68%)"
          accentColor="#c9b3e8"
        >
          <div className="mx-auto max-w-2xl space-y-6 text-center">
            <h2 className="font-poetic text-3xl text-ivory sm:text-4xl">{page.title}</h2>
            <div className="flex items-end justify-center gap-3 py-4">
              {[0, 1, 2, 3, 4, 5].map((stalk) => (
                <button
                  key={stalk}
                  type="button"
                  onClick={() => {
                    qamariAudio.playNote(293.66 + stalk * 45);
                    setLavenderSwiped((s) => s + 1);
                  }}
                  aria-label={`لمس غصن خزامى ${toArabicDigits(stalk + 1)}`}
                  className="flex h-28 w-10 flex-col items-center justify-end rounded-full border border-[#c9b3e8]/30 bg-[#1e1334] pb-2 transition-transform hover:-rotate-6 active:rotate-12"
                >
                  <span className="h-12 w-2 rounded-full bg-gradient-to-t from-[#5d4088] to-[#e4d7f7]" />
                </button>
              ))}
            </div>
            <p className="font-poetic text-2xl text-ivory">{page.mainLine}</p>
            {lavenderSwiped >= 2 && <p className="font-handwritten text-2xl text-[#e4d7f7]">{page.whisper}</p>}
          </div>
        </StageShell>
      );

    // ── STAGE 47: Suspended Garden Wind Chimes ──
    case 47:
      return (
        <StageShell
          page={page}
          conceptTag="أجراس النسيم"
          backdropCss="radial-gradient(ellipse at 40% 25%, #1d4d46 0%, #071216 68%)"
          accentColor="#9ad6c3"
        >
          <div className="mx-auto max-w-2xl space-y-6 text-center">
            <h2 className="font-poetic text-3xl text-ivory sm:text-4xl">{page.title}</h2>
            <div className="flex items-start justify-center gap-5 pt-2">
              {[0, 1, 2, 3].map((i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => {
                    qamariAudio.playNote(440 + i * 110);
                    setChimeHits((p) => (p.includes(i) ? p : [...p, i]));
                  }}
                  style={{ height: `${110 + i * 18}px` }}
                  className={`flex w-12 flex-col items-center justify-end rounded-b-full border pb-3 transition-transform active:rotate-6 ${
                    chimeHits.includes(i) ? "border-[#9ad6c3] bg-[#133330]" : "border-hairline bg-[#0a1c1e]"
                  }`}
                >
                  <Bell className="h-4 w-4 text-[#9ad6c3]" />
                </button>
              ))}
            </div>
            <p className="font-poetic text-2xl text-ivory">{page.mainLine}</p>
            {chimeHits.length >= 2 && (
              <p className="font-narrative text-base text-[#c9ece0]">{page.choices?.[0]?.reply ?? page.whisper}</p>
            )}
          </div>
        </StageShell>
      );

    // ── STAGE 48: Firefly Forest Jar Catcher ──
    case 48:
      return (
        <StageShell
          page={page}
          conceptTag="قنديل اليرعات"
          backdropCss="radial-gradient(circle at 50% 45%, #4a371b 0%, #0a0912 68%)"
          accentColor="#e9c484"
        >
          <div className="mx-auto max-w-2xl space-y-5 text-center">
            <h2 className="font-poetic text-3xl text-ivory sm:text-4xl">{page.title}</h2>
            <div className="relative h-56 rounded-3xl border border-[#e9c484]/35 bg-[#0e0c14]">
              {[
                { x: 20, y: 30 },
                { x: 75, y: 25 },
                { x: 35, y: 72 },
                { x: 68, y: 68 },
              ].map((pos, idx) => {
                const caught = firefliesCaught.includes(idx);
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => {
                      qamariAudio.playNote(587.33 + idx * 65);
                      setFirefliesCaught((p) => (p.includes(idx) ? p : [...p, idx]));
                    }}
                    style={{ left: `${pos.x}%`, top: `${pos.y}%` }}
                    aria-label={`التقاط يرعة ${toArabicDigits(idx + 1)}`}
                    className={`absolute h-11 w-11 -translate-x-1/2 -translate-y-1/2 rounded-full transition-[transform,background-color,opacity] duration-300 ${
                      caught
                        ? "scale-50 bg-[#e9c484]/20 opacity-50"
                        : "bg-[#f8e2b8] ring-4 ring-[#e9c484]/30 hover:scale-105"
                    }`}
                  />
                );
              })}
              <span className="absolute bottom-3 start-4 tabular-nums text-xs text-[#e9c484]">
                يرعات في القنديل: {toArabicDigits(firefliesCaught.length)} / ٤
              </span>
            </div>
            <p className="font-poetic text-2xl text-ivory">{page.mainLine}</p>
            {firefliesCaught.length === 4 && <p className="font-handwritten text-2xl text-[#e9c484]">{page.whisper}</p>}
          </div>
        </StageShell>
      );

    // ── STAGE 49: Floating Lotus Koi Pond ──
    case 49:
      return (
        <StageShell
          page={page}
          conceptTag="بركة اللوتس"
          backdropCss="radial-gradient(circle at 50% 55%, #163b64 0%, #060d1c 68%)"
          accentColor="#9ec4ec"
        >
          <div className="mx-auto max-w-xl space-y-6 text-center">
            <h2 className="font-poetic text-3xl text-ivory sm:text-4xl">{page.title}</h2>
            <button
              type="button"
              onClick={() => {
                qamariAudio.playSfx("flowerReveal");
                setLotusOpen((l) => !l);
              }}
              className="mx-auto flex h-44 w-44 items-center justify-center rounded-full border border-[#9ec4ec]/40 bg-[#0a1c36] shadow-inner"
            >
              <span className={`font-poetic text-5xl transition-transform duration-700 ${lotusOpen ? "scale-125 text-[#f5dce2]" : "scale-90 text-[#9ec4ec]"}`}>
                ❀
              </span>
            </button>
            <p className="font-poetic text-2xl text-ivory">{page.mainLine}</p>
            {lotusOpen && <p className="font-handwritten text-2xl text-[#cee2f7]">{page.whisper}</p>}
          </div>
        </StageShell>
      );

    // ── STAGE 50: Ivy-Hidden Brass Garden Key ──
    case 50:
      return (
        <StageShell
          page={page}
          conceptTag="مفتاح السياج المخفي"
          backdropCss="radial-gradient(circle at 40% 35%, #421f33 0%, #0b0712 68%)"
          accentColor="#e29eae"
        >
          <div className="mx-auto max-w-xl space-y-6 text-center">
            <h2 className="font-poetic text-3xl text-ivory sm:text-4xl">{page.title}</h2>
            <button
              type="button"
              onClick={() => {
                qamariAudio.playSfx("giftOpen");
                setIvyCleared(true);
              }}
              className="mx-auto flex min-h-36 w-full flex-col items-center justify-center gap-3 rounded-3xl border border-rose-velvet/35 bg-[#190d1b] p-6"
            >
              {!ivyCleared ? (
                <>
                  <Leaf className="h-10 w-10 text-[#9ad6c3]" />
                  <span className="text-xs text-mist">أزيحي أوراق اللبلاب للعثور على مفتاح الحديقة</span>
                </>
              ) : (
                <>
                  <KeyRound className="h-10 w-10 text-champagne" />
                  <span className="font-handwritten text-2xl text-champagne">{page.whisper}</span>
                </>
              )}
            </button>
            <p className="font-poetic text-2xl text-ivory">{page.mainLine}</p>
          </div>
        </StageShell>
      );

    // ── STAGE 51: Underwater Bioluminescent Reef (Signature Underwater World!) ──
    case 51:
      return (
        <StageShell
          page={page}
          conceptTag="أعماق البحر المضيء"
          backdropCss={`linear-gradient(180deg, #071e3d 0%, #04142b ${diveDepth}%, #020814 100%)`}
          accentColor="#67e8f9"
        >
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="relative h-64 overflow-hidden rounded-3xl border border-cyan-300/30 bg-[#031024] p-6 lg:col-span-6">
              {[0, 1, 2].map((j) => (
                <motion.div
                  key={j}
                  animate={{ y: [-8, 12, -8] }}
                  transition={{ duration: 3 + j, repeat: Infinity, ease: "easeInOut" }}
                  style={{ left: `${20 + j * 30}%`, top: `${25 + (j % 2) * 28}%` }}
                  className="absolute flex flex-col items-center text-cyan-200/80"
                >
                  <Fish className="h-7 w-7" />
                </motion.div>
              ))}
              <span className="absolute bottom-3 start-4 tabular-nums text-xs text-cyan-200">
                العمق البحري: {toArabicDigits(diveDepth)} متراً
              </span>
            </div>

            <div className="space-y-4 text-start lg:col-span-6">
              <h2 className="font-poetic text-3xl text-ivory sm:text-4xl">{page.title}</h2>
              <p className="font-poetic text-2xl text-mist">{page.mainLine}</p>
              <p className="font-poetic text-2xl text-cyan-200">{page.secondLine}</p>
              <input
                type="range"
                min={5}
                max={95}
                value={diveDepth}
                onChange={(e) => setDiveDepth(Number(e.target.value))}
                aria-label="الغوص في الأعماق المضيئة"
                className="qamari-slider w-full"
              />
              {diveDepth >= 60 && <p className="font-handwritten text-2xl text-champagne">{page.whisper}</p>}
            </div>
          </div>
        </StageShell>
      );

    // ── STAGE 52: Sky Lantern Wick Ignition ──
    case 52:
      return (
        <StageShell
          page={page}
          conceptTag="إشعال الفانوس السماوي"
          backdropCss="radial-gradient(ellipse at 50% 35%, #5c3a1e 0%, #0d0914 68%)"
          accentColor="#e9c484"
        >
          <div className="mx-auto max-w-xl space-y-6 text-center">
            <h2 className="font-poetic text-3xl text-ivory sm:text-4xl">{page.title}</h2>
            <motion.button
              type="button"
              onClick={() => {
                qamariAudio.playSfx("giftOpen");
                setWickLit(true);
              }}
              animate={{ y: wickLit ? -22 : 0 }}
              transition={{ duration: 1.0 }}
              className="mx-auto flex h-40 w-32 flex-col items-center justify-center gap-2 rounded-t-3xl rounded-b-xl border border-[#e9c484]/50 bg-gradient-to-b from-[#e9c484]/40 to-[#5c361a]/60"
            >
              <Flame className={`h-9 w-9 ${wickLit ? "text-[#fff3cc]" : "text-slate-quiet"}`} />
              <span className="text-xs text-ivory">{wickLit ? "ارتفع للسماء" : "أشعلي الفتيل"}</span>
            </motion.button>
            <p className="font-poetic text-2xl text-ivory">{page.mainLine}</p>
            {wickLit && <p className="font-handwritten text-2xl text-[#e9c484]">{page.whisper}</p>}
          </div>
        </StageShell>
      );

    // ── STAGE 53: Moonlit Beach Seashell Discovery ──
    case 53:
      return (
        <StageShell
          page={page}
          conceptTag="صدفة الشاطئ القمري"
          backdropCss="linear-gradient(180deg, #091228 0%, #162a4a 65%, #231e24 100%)"
          accentColor="#b4c3f0"
        >
          <div className="mx-auto max-w-2xl space-y-6 text-center">
            <h2 className="font-poetic text-3xl text-ivory sm:text-4xl">{page.title}</h2>
            <div className="rounded-3xl border border-[#b4c3f0]/30 bg-[#0b152a]/85 p-8">
              <Waves className="mx-auto mb-3 h-7 w-7 text-[#9ec4ec]" />
              <button
                type="button"
                onClick={() => {
                  qamariAudio.playSfx("flowerReveal");
                  setShellOpened(true);
                }}
                className="mx-auto flex items-center gap-2 rounded-2xl border border-champagne/40 bg-[#162038] px-6 py-3 text-sm text-ivory"
              >
                <Shell className="h-5 w-5 text-champagne" />
                <span>{shellOpened ? "لؤلؤة الصدفة انكشفت" : "افتحي الصدفة المضيئة على الرمل"}</span>
              </button>
              <p className="font-poetic mt-5 text-2xl text-ivory">{page.mainLine}</p>
              {shellOpened && <p className="font-handwritten mt-3 text-2xl text-champagne">{page.whisper}</p>}
            </div>
          </div>
        </StageShell>
      );

    // ── STAGE 54: Twin-Moon Vertical Mirror Divider ──
    case 54:
      return (
        <StageShell
          page={page}
          conceptTag="مرآة القمرين"
          backdropCss="radial-gradient(circle at 50% 45%, #2d335c 0%, #070a16 68%)"
          accentColor="#dfc18a"
        >
          <div className="mx-auto max-w-2xl space-y-6 text-center">
            <h2 className="font-poetic text-3xl text-ivory sm:text-4xl">{page.title}</h2>
            <div className="relative h-56 overflow-hidden rounded-3xl border border-hairline-gold bg-[#090d1e] p-6">
              <div
                className="pointer-events-none absolute inset-y-0 left-0 bg-champagne/10"
                style={{ width: `${mirrorSplit}%`, borderRight: "1px solid #dfc18a" }}
              />
              <div className="relative z-10 flex h-full flex-col justify-center space-y-3">
                <p className="font-poetic text-2xl text-ivory">{page.mainLine}</p>
                <p className="font-poetic text-xl text-champagne">{page.secondLine}</p>
              </div>
            </div>
            <input
              type="range"
              min={10}
              max={90}
              value={mirrorSplit}
              onChange={(e) => setMirrorSplit(Number(e.target.value))}
              aria-label="تحريك خط المرآة"
              className="qamari-slider w-64"
            />
            <p className="text-xs text-mist">{page.whisper}</p>
          </div>
        </StageShell>
      );

    // ── STAGE 55: Floating Lantern River Launch ──
    default:
      return (
        <StageShell
          page={page}
          conceptTag="نهر الفوانيس العائمة"
          backdropCss="radial-gradient(ellipse at 50% 70%, #521d32 0%, #0a0814 68%)"
          accentColor="#e395a6"
        >
          <div className="mx-auto max-w-2xl space-y-6 text-center">
            <h2 className="font-poetic text-3xl text-ivory sm:text-4xl">{page.title}</h2>
            <div className="flex items-center justify-center gap-4 rounded-3xl border border-[#e395a6]/30 bg-[#120b18] p-7">
              {Array.from({ length: riverLanterns }).map((_, i) => (
                <motion.div
                  key={i}
                  initial={{ scale: 0.7, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="flex h-16 w-16 items-center justify-center rounded-2xl border border-champagne/50 bg-[#e9c484]/25 text-champagne"
                >
                  <Sparkles className="h-6 w-6" />
                </motion.div>
              ))}
            </div>
            <button
              type="button"
              onClick={() => {
                qamariAudio.playNote(392 + riverLanterns * 60);
                setRiverLanterns((c) => Math.min(5, c + 1));
              }}
              className="min-h-11 rounded-xl border border-champagne/40 bg-[#1d1122] px-6 text-sm text-ivory"
            >
              أطلقي فانوساً جديداً في النهر ({toArabicDigits(riverLanterns)} / ٥)
            </button>
            <p className="font-poetic text-2xl text-ivory">{page.mainLine}</p>
          </div>
        </StageShell>
      );
  }
}
