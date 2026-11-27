"use client";

import React, { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Music, Sparkles } from "lucide-react";
import { ExperienceDefinition } from "@/universe/types";
import { CINEMATIC_EASE } from "@/config/motion";
import { qamariAudio } from "@/lib/audio-engine";
import { toArabicDigits } from "@/lib/format-ar";

interface EngineProps {
  experience: ExperienceDefinition;
  reducedMotion: boolean;
}

export function CelestialEngines({ experience, reducedMotion }: EngineProps) {
  const { engine, theme, interaction, content } = experience;

  // moon-revelation state
  const [phase, setPhase] = useState(1);
  // constellation-puzzle state
  const [litStars, setLitStars] = useState<number[]>([0]);
  // interactive-sky state
  const [skyMood, setSkyMood] = useState<"clear" | "clouds" | "aurora" | "fullmoon">("clear");
  const [shootingStars, setShootingStars] = useState<number[]>([]);
  // music-room state
  const [activeRoomMood, setActiveRoomMood] = useState(0);
  const [playedNotes, setPlayedNotes] = useState<number[]>([]);
  // eternal-finale state
  const [finaleLit, setFinaleLit] = useState(false);

  const stars = useMemo(() => {
    const s = interaction.seed;
    return [
      { x: 44 + (s % 4) * 5, y: 142 - (s % 3) * 12 },
      { x: 96 + (s % 3) * 8, y: 66 + (s % 4) * 9 },
      { x: 152 - (s % 3) * 6, y: 112 - (s % 3) * 10 },
      { x: 206 + (s % 4) * 5, y: 54 + (s % 3) * 11 },
      { x: 256 - (s % 3) * 6, y: 108 - (s % 4) * 8 },
      { x: 294 - (s % 4) * 4, y: 148 - (s % 3) * 10 },
    ];
  }, [interaction.seed]);

  if (engine === "moon-revelation") {
    const phaseNames = ["الهلال الأول", "التربيع الهادئ", "الأحدب المضيء", "البدر المكتمل"];
    const unlocked = phase >= 3;
    return (
      <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
        <div className="flex flex-col items-center lg:col-span-5">
          <button
            type="button"
            onClick={() => {
              qamariAudio.playSfx("transition");
              setPhase((p) => (p + 1) % 4);
            }}
            aria-label="تبديل طور القمر"
            className="flex h-56 w-56 items-center justify-center rounded-full border transition-colors sm:h-64 sm:w-64"
            style={{ borderColor: theme.border, backgroundColor: theme.surface }}
          >
            <svg viewBox="0 0 220 220" className="h-48 w-48" aria-hidden="true">
              <circle
                cx="110"
                cy="110"
                r="96"
                fill="none"
                stroke={theme.accent}
                strokeOpacity="0.22"
                strokeDasharray="3 8"
              />
              <defs>
                <mask id={`exp-moon-${experience.id}`}>
                  <rect width="220" height="220" fill="black" />
                  <circle cx="110" cy="110" r="64" fill="white" />
                  {phase === 0 && <circle cx="136" cy="102" r="56" fill="black" />}
                  {phase === 1 && <circle cx="152" cy="106" r="56" fill="black" />}
                  {phase === 2 && <circle cx="170" cy="110" r="46" fill="black" />}
                </mask>
              </defs>
              <circle
                cx="110"
                cy="110"
                r="64"
                fill={theme.accentSoft}
                mask={`url(#exp-moon-${experience.id})`}
              />
              <circle cx="110" cy="110" r="64" fill="none" stroke={theme.accent} strokeOpacity="0.4" />
            </svg>
          </button>

          <div className="mt-4 flex flex-wrap justify-center gap-2">
            {phaseNames.map((label, idx) => (
              <button
                key={label}
                type="button"
                onClick={() => {
                  qamariAudio.playSfx("transition");
                  setPhase(idx);
                }}
                className="min-h-10 rounded-xl border px-3 text-xs transition-colors"
                style={{
                  borderColor: phase === idx ? theme.accent : "rgba(245,239,230,0.12)",
                  backgroundColor: phase === idx ? theme.surface : "transparent",
                  color: phase === idx ? theme.accentSoft : "#c7c0d4",
                }}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-5 text-start lg:col-span-7">
          <p className="font-narrative text-sm text-mist">{interaction.promptAr}</p>
          <div
            className="rounded-2xl border p-6"
            style={{ borderColor: theme.border, backgroundColor: theme.surface }}
          >
            <p className="text-xs" style={{ color: theme.accent }}>
              {phaseNames[phase]}
            </p>
            <p className="font-poetic mt-3 text-2xl text-ivory sm:text-3xl">
              {unlocked ? interaction.hiddenMessageAr : content.paragraphs[0]}
            </p>
            {!unlocked && (
              <p className="mt-3 text-xs text-slate-quiet">
                انتقلي إلى «البدر المكتمل» لكشف العبارة المخبأة في ضوء القمر.
              </p>
            )}
          </div>
        </div>
      </div>
    );
  }

  if (engine === "constellation-puzzle") {
    const completed = litStars.length >= stars.length;
    const toggleStar = (idx: number) => {
      qamariAudio.playNote(293.66 + idx * 58);
      setLitStars((prev) => (prev.includes(idx) ? prev : [...prev, idx]));
    };

    return (
      <div className="space-y-6 text-center">
        <p className="text-sm text-mist">{interaction.promptAr}</p>

        <div
          className="mx-auto max-w-2xl rounded-2xl border p-4 sm:p-6"
          style={{ borderColor: theme.border, backgroundColor: theme.surface }}
        >
          <svg viewBox="0 0 340 190" className="mx-auto h-48 w-full max-w-lg" aria-label="لغز كوكبة نجوم">
            {stars.map((s, idx) => {
              const next = stars[idx + 1];
              if (!next || !litStars.includes(idx) || !litStars.includes(idx + 1)) return null;
              return (
                <line
                  key={`ln-${idx}`}
                  x1={s.x}
                  y1={s.y}
                  x2={next.x}
                  y2={next.y}
                  stroke={theme.accent}
                  strokeWidth="1.5"
                  strokeOpacity="0.82"
                />
              );
            })}
            {stars.map((s, idx) => {
              const lit = litStars.includes(idx);
              return (
                <g key={`st-${idx}`} onClick={() => toggleStar(idx)} className="cursor-pointer">
                  <circle cx={s.x} cy={s.y} r="22" fill="transparent" />
                  <circle
                    cx={s.x}
                    cy={s.y}
                    r={lit ? 13 : 8}
                    fill={theme.accent}
                    fillOpacity={lit ? 0.25 : 0.08}
                  />
                  <circle
                    cx={s.x}
                    cy={s.y}
                    r={lit ? 5 : 3.2}
                    fill={lit ? theme.accentSoft : "#8d879e"}
                  />
                </g>
              );
            })}
          </svg>
          <p className="mt-2 tabular-nums text-xs text-slate-quiet">
            النجوم المضيئة: {toArabicDigits(litStars.length)} / {toArabicDigits(stars.length)}
          </p>
        </div>

        <AnimatePresence>
          {completed && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mx-auto max-w-xl rounded-2xl border p-5"
              style={{ borderColor: theme.accent, backgroundColor: theme.surface }}
            >
              <p className="font-handwritten text-2xl sm:text-3xl" style={{ color: theme.accentSoft }}>
                {interaction.hiddenMessageAr}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  }

  if (engine === "interactive-sky") {
    const moods: { id: typeof skyMood; label: string; bg: string }[] = [
      { id: "clear", label: "سماء صافية", bg: "radial-gradient(circle at 30% 25%, rgba(44,64,126,0.5), #060916)" },
      { id: "clouds", label: "سحب فضية", bg: "radial-gradient(circle at 60% 45%, rgba(92,98,130,0.45), #070a18)" },
      { id: "aurora", label: "شفق ليلي", bg: "radial-gradient(circle at 50% 20%, rgba(42,118,108,0.45), #060b16)" },
      { id: "fullmoon", label: "ضوء البدر", bg: "radial-gradient(circle at 50% 32%, rgba(223,193,138,0.36), #080c1c)" },
    ];
    const currentBg = moods.find((m) => m.id === skyMood)?.bg ?? moods[0].bg;

    return (
      <div className="space-y-6 text-center">
        <p className="text-sm text-mist">{interaction.promptAr}</p>

        <div className="flex flex-wrap justify-center gap-2">
          {moods.map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => {
                qamariAudio.playSfx("transition");
                setSkyMood(m.id);
              }}
              className="min-h-10 rounded-xl border px-3.5 text-xs transition-colors"
              style={{
                borderColor: skyMood === m.id ? theme.accent : "rgba(245,239,230,0.12)",
                backgroundColor: skyMood === m.id ? theme.surface : "transparent",
                color: skyMood === m.id ? theme.accentSoft : "#c7c0d4",
              }}
            >
              {m.label}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => {
            qamariAudio.playSfx("flowerReveal");
            setShootingStars((prev) => [...prev.slice(-4), Date.now()]);
          }}
          className="relative mx-auto block h-56 w-full max-w-2xl overflow-hidden rounded-2xl border p-6 text-center"
          style={{ borderColor: theme.border, background: currentBg }}
        >
          {!reducedMotion &&
            shootingStars.map((id, i) => (
              <motion.span
                key={id}
                initial={{ x: "80%", y: `${18 + (i % 3) * 20}%`, opacity: 0.95 }}
                animate={{ x: "-20%", y: `${45 + (i % 3) * 18}%`, opacity: 0 }}
                transition={{ duration: 1.1, ease: "easeOut" }}
                className="pointer-events-none absolute start-0 top-0 h-[2px] w-24 rounded-full"
                style={{ background: `linear-gradient(90deg, ${theme.accentSoft}, transparent)` }}
              />
            ))}

          <div className="relative z-10 flex h-full flex-col items-center justify-center gap-3">
            <Sparkles className="h-5 w-5" style={{ color: theme.accent }} />
            <p className="font-poetic text-2xl text-ivory sm:text-3xl">
              {shootingStars.length > 0 ? interaction.hiddenMessageAr : content.paragraphs[0]}
            </p>
            <span className="text-xs text-slate-quiet">
              المسي السماء لإطلاق شهابٍ مضيء ({toArabicDigits(shootingStars.length)})
            </span>
          </div>
        </button>
      </div>
    );
  }

  if (engine === "music-room") {
    const notes = interaction.notesHz ?? [293.66, 349.23, 440.0, 523.25, 659.25];
    const roomMoods = ["بيانو ليلي", "أوتار القمر", "أجراس الفضة", "نسيم الفجر"];

    return (
      <div className="space-y-7 text-center">
        <p className="text-sm text-mist">{interaction.promptAr}</p>

        <div className="flex flex-wrap justify-center gap-2">
          {roomMoods.map((label, idx) => (
            <button
              key={label}
              type="button"
              onClick={() => {
                qamariAudio.playNote(notes[idx % notes.length]);
                setActiveRoomMood(idx);
              }}
              className="min-h-10 rounded-xl border px-3.5 text-xs transition-colors"
              style={{
                borderColor: activeRoomMood === idx ? theme.accent : "rgba(245,239,230,0.12)",
                backgroundColor: activeRoomMood === idx ? theme.surface : "transparent",
                color: activeRoomMood === idx ? theme.accentSoft : "#c7c0d4",
              }}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap justify-center gap-3 sm:gap-4">
          {notes.map((freq, idx) => {
            const shift = activeRoomMood === 1 ? 1.122 : activeRoomMood === 2 ? 1.25 : activeRoomMood === 3 ? 0.89 : 1;
            const played = playedNotes.includes(idx);
            return (
              <button
                key={idx}
                type="button"
                onClick={() => {
                  qamariAudio.playNote(freq * shift);
                  setPlayedNotes((prev) => (prev.includes(idx) ? prev : [...prev, idx]));
                }}
                aria-label={`عزف النغمة ${toArabicDigits(idx + 1)}`}
                className="flex h-16 w-16 flex-col items-center justify-center gap-1 rounded-2xl border transition-transform active:scale-95 sm:h-20 sm:w-20"
                style={{
                  borderColor: played ? theme.accent : theme.border,
                  backgroundColor: played ? theme.surface : "rgba(11,16,36,0.55)",
                  color: played ? theme.accentSoft : "#c7c0d4",
                }}
              >
                <Music className="h-5 w-5" strokeWidth={1.6} />
                <span className="tabular-nums text-xs">{toArabicDigits(idx + 1)}</span>
              </button>
            );
          })}
        </div>

        <p className="font-poetic mx-auto max-w-xl text-xl text-ivory sm:text-2xl">
          {playedNotes.length >= 2 ? interaction.hiddenMessageAr : content.paragraphs[0]}
        </p>
      </div>
    );
  }

  // eternal-finale
  return (
    <div className="space-y-7 text-center">
      <button
        type="button"
        onClick={() => {
          qamariAudio.playSfx("giftOpen");
          setFinaleLit(true);
        }}
        className="mx-auto flex flex-col items-center gap-4 rounded-3xl border px-8 py-7 transition-colors"
        style={{ borderColor: theme.border, backgroundColor: theme.surface }}
      >
        <svg viewBox="0 0 260 200" className="h-40 w-52" aria-hidden="true">
          <motion.path
            d="M130 176 L88 140 L56 104 L52 68 L74 44 L106 44 L130 70 L154 44 L186 44 L208 68 L204 104 L172 140 Z"
            fill="none"
            stroke={theme.accent}
            strokeWidth="1.5"
            initial={{ pathLength: reducedMotion ? 1 : 0.25 }}
            animate={{ pathLength: finaleLit ? 1 : 0.35 }}
            transition={{ duration: 1.8, ease: CINEMATIC_EASE }}
          />
          <circle cx="130" cy="70" r="4" fill={theme.accentSoft} />
          <circle cx="130" cy="176" r="4" fill={theme.accentSoft} />
          <circle cx="74" cy="44" r="3.5" fill={theme.accent} />
          <circle cx="186" cy="44" r="3.5" fill={theme.accent} />
        </svg>
        <span className="text-xs" style={{ color: theme.accentSoft }}>
          {finaleLit ? "أضاءت كوكبة الخاتمة الأبدية" : interaction.revealLabelAr}
        </span>
      </button>

      <div className="surface-letter mx-auto max-w-2xl rounded-2xl p-6 text-start sm:p-8">
        <p className="font-poetic text-2xl leading-relaxed text-ivory sm:text-3xl">
          {finaleLit ? interaction.hiddenMessageAr : content.paragraphs[0]}
        </p>
        <p className="font-handwritten mt-4 text-2xl" style={{ color: theme.accent }}>
          أحببتُ أن يكون لكِ كونٌ كامل يشبهكِ يا قمري.
        </p>
      </div>
    </div>
  );
}
