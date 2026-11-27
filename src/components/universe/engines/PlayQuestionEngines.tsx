"use client";

import React, { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Star } from "lucide-react";
import { ExperienceDefinition } from "@/universe/types";
import { qamariAudio } from "@/lib/audio-engine";
import { toArabicDigits } from "@/lib/format-ar";

interface EngineProps {
  experience: ExperienceDefinition;
  reducedMotion: boolean;
}

const MOON_PAIR_SYMBOLS = ["☾", "✦", "❀"];

export function PlayQuestionEngines({ experience }: EngineProps) {
  const { engine, theme, interaction } = experience;

  // Star-catch mini-game state
  const [caughtCount, setCaughtCount] = useState(0);
  const [starPos, setStarPos] = useState({ x: 52, y: 48 });

  // Moon memory match 6-card mini-game
  const cards = useMemo(() => {
    const deck = [...MOON_PAIR_SYMBOLS, ...MOON_PAIR_SYMBOLS];
    // Deterministic gentle shuffle per experience seed
    for (let i = deck.length - 1; i > 0; i--) {
      const j = (interaction.seed + i * 5) % (i + 1);
      [deck[i], deck[j]] = [deck[j], deck[i]];
    }
    return deck;
  }, [interaction.seed]);

  const [flippedIdx, setFlippedIdx] = useState<number[]>([]);
  const [matchedSymbols, setMatchedSymbols] = useState<string[]>([]);

  // Verse completion mini-game
  const [pickedWord, setPickedWord] = useState<string | null>(null);

  // Quiz & Question mirror
  const [pickedOpt, setPickedOpt] = useState<number | null>(null);
  const [privateNote, setPrivateNote] = useState("");
  const [noteSaved, setNoteSaved] = useState(false);

  if (engine === "romantic-game") {
    const variant = interaction.gameVariant ?? "star-catch";

    if (variant === "star-catch") {
      const won = caughtCount >= 3;
      const catchStar = () => {
        qamariAudio.playNote(440 + caughtCount * 110);
        setCaughtCount((c) => c + 1);
        setStarPos({
          x: 16 + ((interaction.seed * 17 + (caughtCount + 1) * 29) % 68),
          y: 20 + ((interaction.seed * 11 + (caughtCount + 1) * 37) % 58),
        });
      };

      return (
        <div className="mx-auto max-w-2xl space-y-5 text-center">
          <p className="text-sm text-mist">{interaction.promptAr}</p>
          <div
            className="relative h-56 w-full overflow-hidden rounded-2xl border"
            style={{ borderColor: theme.border, backgroundColor: theme.surface }}
          >
            {!won ? (
              <button
                type="button"
                onClick={catchStar}
                aria-label="التقاط النجمة المضيئة"
                style={{ left: `${starPos.x}%`, top: `${starPos.y}%` }}
                className="absolute flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-champagne bg-[#171c36] text-champagne transition-transform active:scale-90"
              >
                <Star className="h-6 w-6 fill-current" />
              </button>
            ) : (
              <div className="flex h-full flex-col items-center justify-center gap-3 p-6">
                <span className="text-xs" style={{ color: theme.accent }}>
                  أحسنتِ · التقطتِ كل النجوم
                </span>
                <p className="font-handwritten text-2xl sm:text-3xl" style={{ color: theme.accentSoft }}>
                  {interaction.hiddenMessageAr}
                </p>
              </div>
            )}
          </div>
          <p className="tabular-nums text-xs text-slate-quiet">
            النجوم الملتقطة: {toArabicDigits(Math.min(caughtCount, 3))} / ٣
          </p>
        </div>
      );
    }

    if (variant === "moon-memory") {
      const won = matchedSymbols.length === MOON_PAIR_SYMBOLS.length;
      const handleFlip = (idx: number) => {
        if (flippedIdx.includes(idx) || matchedSymbols.includes(cards[idx])) return;
        qamariAudio.playSfx("transition");
        const next = [...flippedIdx, idx];
        if (next.length === 2) {
          const [a, b] = next;
          if (cards[a] === cards[b]) {
            qamariAudio.playSfx("flowerReveal");
            setMatchedSymbols((m) => [...m, cards[a]]);
            setFlippedIdx([]);
          } else {
            setFlippedIdx(next);
            window.setTimeout(() => setFlippedIdx([]), 650);
          }
        } else {
          setFlippedIdx(next);
        }
      };

      return (
        <div className="mx-auto max-w-lg space-y-5 text-center">
          <p className="text-sm text-mist">{interaction.promptAr}</p>
          <div className="grid grid-cols-3 gap-3">
            {cards.map((sym, idx) => {
              const show = flippedIdx.includes(idx) || matchedSymbols.includes(sym);
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleFlip(idx)}
                  aria-label={`بطاقة ${toArabicDigits(idx + 1)}`}
                  className="flex h-24 items-center justify-center rounded-2xl border text-2xl transition-colors"
                  style={{
                    borderColor: show ? theme.accent : theme.border,
                    backgroundColor: show ? theme.surface : "rgba(11,16,36,0.65)",
                    color: show ? theme.accentSoft : "#8d879e",
                  }}
                >
                  {show ? sym : "·"}
                </button>
              );
            })}
          </div>
          {won && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="surface-letter rounded-2xl p-5"
            >
              <p className="font-handwritten text-2xl" style={{ color: theme.accentSoft }}>
                {interaction.hiddenMessageAr}
              </p>
            </motion.div>
          )}
        </div>
      );
    }

    // verse-complete
    const verse = interaction.gameVerse;
    if (!verse) return null;
    const words = [verse.missing, ...verse.distractors].sort((a, b) => a.localeCompare(b, "ar"));
    const isCorrect = pickedWord === verse.missing;

    return (
      <div className="mx-auto max-w-2xl space-y-6 text-center">
        <p className="text-sm text-mist">{interaction.promptAr}</p>
        <div
          className="rounded-2xl border p-6"
          style={{ borderColor: theme.border, backgroundColor: theme.surface }}
        >
          <p className="font-poetic text-2xl leading-relaxed text-ivory sm:text-3xl">
            {verse.before}{" "}
            <span
              className="inline-block border-b-2 px-3"
              style={{ borderColor: theme.accent, color: theme.accentSoft }}
            >
              {pickedWord ?? "......"}
            </span>{" "}
            {verse.after}
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-3">
          {words.map((word) => (
            <button
              key={word}
              type="button"
              onClick={() => {
                qamariAudio.playSfx(word === verse.missing ? "giftOpen" : "transition");
                setPickedWord(word);
              }}
              className="min-h-11 rounded-xl border px-5 text-sm transition-colors"
              style={{
                borderColor: pickedWord === word ? theme.accent : theme.border,
                backgroundColor: pickedWord === word ? theme.surface : "transparent",
                color: pickedWord === word ? theme.accentSoft : "#c7c0d4",
              }}
            >
              {word}
            </button>
          ))}
        </div>

        {isCorrect && (
          <p className="font-handwritten text-2xl" style={{ color: theme.accentSoft }}>
            اكتمل البيت الشعري — {interaction.hiddenMessageAr}
          </p>
        )}
      </div>
    );
  }

  // romantic-quiz & question-mirror
  const options = interaction.options ?? [];
  return (
    <div className="mx-auto max-w-3xl space-y-6 text-start">
      <p className="text-sm text-mist">{interaction.promptAr}</p>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        {options.map((opt, idx) => {
          const active = pickedOpt === idx;
          return (
            <button
              key={opt.label}
              type="button"
              onClick={() => {
                qamariAudio.playSfx("flowerReveal");
                setPickedOpt(idx);
              }}
              className="flex min-h-14 items-center justify-between gap-2 rounded-xl border p-4 text-start text-sm transition-colors"
              style={{
                borderColor: active ? theme.accent : "rgba(245,239,230,0.12)",
                backgroundColor: active ? theme.surface : "rgba(11,16,36,0.55)",
                color: active ? "#f5efe6" : "#c7c0d4",
              }}
            >
              <span>{opt.label}</span>
              {active && <Check className="h-4 w-4 shrink-0" style={{ color: theme.accent }} />}
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        {pickedOpt !== null && options[pickedOpt] && (
          <motion.div
            key={pickedOpt}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="surface-letter rounded-2xl p-6"
          >
            <span className="text-xs" style={{ color: theme.accent }}>
              {options[pickedOpt].moodTag}
            </span>
            <p className="font-poetic mt-2 text-2xl text-ivory">
              {options[pickedOpt].response}
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {engine === "question-mirror" && (
        <div
          className="rounded-2xl border p-5"
          style={{ borderColor: theme.border, backgroundColor: theme.surface }}
        >
          <label
            htmlFor={`note-${experience.id}`}
            className="block text-xs text-mist"
          >
            مساحة تأمل خاصة بكِ (تُحفظ محلياً على جهازكِ فقط):
          </label>
          <div className="mt-2.5 flex flex-col gap-2 sm:flex-row">
            <input
              id={`note-${experience.id}`}
              type="text"
              value={privateNote}
              onChange={(e) => {
                setPrivateNote(e.target.value);
                setNoteSaved(false);
              }}
              placeholder="اكتبي خاطرة قصيرة لهذه اللحظة..."
              className="min-h-11 flex-1 rounded-xl border border-hairline bg-void/70 px-3.5 text-sm text-ivory placeholder:text-slate-quiet"
            />
            <button
              type="button"
              onClick={() => {
                if (typeof window !== "undefined" && privateNote.trim()) {
                  window.localStorage.setItem(
                    `qamari_note_${experience.id}`,
                    privateNote.trim()
                  );
                  setNoteSaved(true);
                  qamariAudio.playSfx("transition");
                }
              }}
              className="min-h-11 rounded-xl border border-hairline-gold bg-surface-elevated px-5 text-xs text-ivory hover:border-champagne"
            >
              {noteSaved ? "حُفظت محلياً" : "حفظ الخاطرة"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
