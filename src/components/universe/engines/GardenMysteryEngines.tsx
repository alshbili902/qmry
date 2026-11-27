"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Gift, KeyRound, LockOpen, Send } from "lucide-react";
import { ExperienceDefinition } from "@/universe/types";
import { CINEMATIC_EASE } from "@/config/motion";
import { qamariAudio } from "@/lib/audio-engine";
import { toArabicDigits } from "@/lib/format-ar";

interface EngineProps {
  experience: ExperienceDefinition;
  reducedMotion: boolean;
}

export function GardenMysteryEngines({ experience, reducedMotion }: EngineProps) {
  const { engine, theme, interaction, content, backgroundAsset } = experience;

  const [bloomedIdx, setBloomedIdx] = useState<number[]>([]);
  const [activeBloom, setActiveBloom] = useState<number | null>(null);
  const [doorOpen, setDoorOpen] = useState(false);
  const [vaultFound, setVaultFound] = useState<number[]>([]);
  const [giftOpened, setGiftOpened] = useState(false);
  const [wishText, setWishText] = useState("");
  const [launchedWish, setLaunchedWish] = useState<string | null>(null);
  const [lensMode, setLensMode] = useState<"moon" | "gold" | "rose">("moon");

  if (engine === "blooming-garden") {
    const items = interaction.items ?? [];
    return (
      <div className="space-y-6">
        <p className="text-start text-sm text-mist">{interaction.promptAr}</p>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {items.map((flower, idx) => {
            const isOpen = bloomedIdx.includes(idx);
            const isSelected = activeBloom === idx;
            return (
              <button
                key={flower.title}
                type="button"
                onClick={() => {
                  qamariAudio.playSfx("flowerReveal");
                  setBloomedIdx((p) => (p.includes(idx) ? p : [...p, idx]));
                  setActiveBloom(idx);
                }}
                className="flex flex-col items-center gap-3 rounded-2xl border p-6 text-center transition-colors"
                style={{
                  borderColor: isSelected || isOpen ? theme.accent : theme.border,
                  backgroundColor: theme.surface,
                }}
              >
                <svg
                  viewBox="0 0 120 120"
                  className="h-20 w-20 transition-transform duration-500"
                  style={{ transform: isOpen ? "scale(1.12) rotate(18deg)" : "scale(0.94)" }}
                  aria-hidden="true"
                >
                  {[0, 60, 120, 180, 240, 300].map((a) => (
                    <path
                      key={a}
                      d="M60 18 C70 32 72 46 60 60 C48 46 50 32 60 18 Z"
                      fill={idx % 2 === 0 ? theme.accent : theme.secondary}
                      fillOpacity={isOpen ? 0.9 : 0.45}
                      transform={`rotate(${a} 60 60)`}
                    />
                  ))}
                  <circle cx="60" cy="60" r="10" fill={theme.accentSoft} />
                </svg>
                <span className="font-poetic text-lg text-ivory">{flower.title}</span>
                <span className="text-xs text-slate-quiet">
                  {isOpen ? "تفتّحت لكِ" : "المسي لتتفتح"}
                </span>
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          {activeBloom !== null && items[activeBloom] && (
            <motion.div
              key={activeBloom}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="surface-letter rounded-2xl p-6 text-start"
            >
              <p className="text-xs" style={{ color: theme.accent }}>
                {items[activeBloom].title}
              </p>
              <p className="font-poetic mt-2 text-2xl text-ivory">
                {items[activeBloom].detail}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  }

  if (engine === "mysterious-door") {
    return (
      <div className="mx-auto max-w-xl text-center">
        <div
          className="relative overflow-hidden rounded-t-[200px] rounded-b-2xl border px-6 pt-14 pb-10 sm:px-10"
          style={{ borderColor: theme.border, backgroundColor: theme.surface }}
        >
          <AnimatePresence mode="wait">
            {!doorOpen ? (
              <motion.div
                key="locked"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col items-center space-y-5"
              >
                <div
                  className="flex h-20 w-20 items-center justify-center rounded-full border"
                  style={{ borderColor: theme.accent, color: theme.accentSoft }}
                >
                  <KeyRound className="h-8 w-8" strokeWidth={1.5} />
                </div>
                <p className="font-narrative text-sm text-mist">{interaction.promptAr}</p>
                <button
                  type="button"
                  onClick={() => {
                    qamariAudio.playSfx("giftOpen");
                    setDoorOpen(true);
                  }}
                  className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-ivory px-6 py-2.5 text-sm font-medium text-void transition-colors hover:bg-champagne-soft"
                >
                  <LockOpen className="h-4 w-4" strokeWidth={1.6} />
                  <span>{interaction.revealLabelAr}</span>
                </button>
              </motion.div>
            ) : (
              <motion.div
                key="unlocked"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: CINEMATIC_EASE }}
                className="space-y-4"
              >
                <span className="text-xs" style={{ color: theme.accent }}>
                  انفتح الباب المضيء
                </span>
                <p className="font-poetic text-2xl leading-relaxed text-ivory sm:text-3xl">
                  {content.paragraphs[0]}
                </p>
                <p className="font-handwritten text-2xl" style={{ color: theme.accentSoft }}>
                  {interaction.hiddenMessageAr}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    );
  }

  if (engine === "secret-vault") {
    const items = interaction.items ?? [];
    return (
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-2 text-start">
          <p className="text-sm text-mist">{interaction.promptAr}</p>
          <span className="tabular-nums text-xs" style={{ color: theme.accent }}>
            مكتشف: {toArabicDigits(vaultFound.length)} / {toArabicDigits(items.length)}
          </span>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {items.map((secret, idx) => {
            const revealed = vaultFound.includes(idx);
            return (
              <button
                key={secret.title}
                type="button"
                onClick={() => {
                  qamariAudio.playSfx("letterOpen");
                  setVaultFound((p) => (p.includes(idx) ? p : [...p, idx]));
                }}
                className="min-h-[150px] rounded-2xl border p-5 text-start transition-colors"
                style={{
                  borderColor: revealed ? theme.accent : theme.border,
                  backgroundColor: theme.surface,
                }}
              >
                <div className="flex items-center justify-between text-xs" style={{ color: theme.accent }}>
                  <span>{secret.title}</span>
                  {revealed && <Check className="h-4 w-4" />}
                </div>
                <p className="font-narrative mt-4 text-sm leading-relaxed text-ivory sm:text-base">
                  {revealed ? secret.detail : "نقطة ضوء مخبأة — المسي لكشف هذا السر"}
                </p>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  if (engine === "surprise-gift") {
    return (
      <div className="mx-auto max-w-xl text-center">
        <AnimatePresence mode="wait">
          {!giftOpened ? (
            <motion.button
              key="closed"
              type="button"
              onClick={() => {
                qamariAudio.playSfx("giftOpen");
                setGiftOpened(true);
              }}
              whileHover={reducedMotion ? undefined : { y: -4 }}
              className="mx-auto flex flex-col items-center gap-4 rounded-3xl border px-10 py-9 transition-colors"
              style={{ borderColor: theme.border, backgroundColor: theme.surface }}
            >
              <div
                className="flex h-20 w-20 items-center justify-center rounded-2xl border"
                style={{ borderColor: theme.accent, color: theme.accentSoft }}
              >
                <Gift className="h-9 w-9" strokeWidth={1.5} />
              </div>
              <p className="text-sm text-mist">{interaction.promptAr}</p>
              <span className="inline-flex min-h-11 items-center rounded-xl bg-ivory px-6 text-sm font-medium text-void">
                {interaction.revealLabelAr}
              </span>
            </motion.button>
          ) : (
            <motion.div
              key="opened"
              initial={{ opacity: 0, scale: reducedMotion ? 1 : 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              className="surface-letter rounded-3xl p-8 text-center"
            >
              <span className="text-xs" style={{ color: theme.accent }}>
                مفاجأتكِ الخاصة
              </span>
              <p className="font-poetic mt-4 text-2xl text-ivory sm:text-3xl">
                {content.paragraphs[0]}
              </p>
              <p className="font-handwritten mt-4 text-2xl sm:text-3xl" style={{ color: theme.accentSoft }}>
                {interaction.hiddenMessageAr}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  }

  if (engine === "wish-lantern") {
    const presets = [
      "أيامٌ هادئة مليئة بالسكينة",
      "فرحٌ قريب يسرّ القلب",
      "سفرٌ جميل تحت سماء صافية",
    ];

    const launch = (text: string) => {
      if (!text.trim()) return;
      qamariAudio.playSfx("giftOpen");
      setLaunchedWish(text.trim());
      setWishText("");
    };

    return (
      <div className="mx-auto max-w-2xl space-y-6 text-center">
        <p className="text-sm text-mist">{interaction.promptAr}</p>

        <div className="flex flex-wrap justify-center gap-2">
          {presets.map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => launch(p)}
              className="min-h-10 rounded-xl border px-3.5 text-xs text-mist transition-colors hover:text-ivory"
              style={{ borderColor: theme.border, backgroundColor: theme.surface }}
            >
              {p}
            </button>
          ))}
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            launch(wishText);
          }}
          className="flex flex-col gap-2.5 sm:flex-row"
        >
          <input
            type="text"
            value={wishText}
            onChange={(e) => setWishText(e.target.value)}
            placeholder="أو اكتبي أمنيتكِ الخاصة هنا (تحفظ محلياً في لحظتكِ فقط)"
            className="min-h-12 flex-1 rounded-xl border border-hairline bg-indigo-night/80 px-4 text-sm text-ivory placeholder:text-slate-quiet"
          />
          <button
            type="submit"
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-ivory px-6 text-sm font-medium text-void hover:bg-champagne-soft"
          >
            <Send className="h-4 w-4 icon-directional" strokeWidth={1.6} />
            <span>أطلقي الفانوس</span>
          </button>
        </form>

        <AnimatePresence>
          {launchedWish && (
            <motion.div
              initial={{ opacity: 0, y: reducedMotion ? 0 : 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: CINEMATIC_EASE }}
              className="surface-letter rounded-2xl p-6"
            >
              <span className="text-xs" style={{ color: theme.accent }}>
                ارتفع فانوسكِ نحو السماء
              </span>
              <p className="font-poetic mt-2 text-2xl text-ivory">«{launchedWish}»</p>
              <p className="mt-3 text-xs text-mist">{interaction.hiddenMessageAr}</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  }

  // memory-frame
  const filterMap = {
    moon: "brightness(0.95) contrast(1.04)",
    gold: "sepia(0.24) brightness(1.02) saturate(1.15)",
    rose: "hue-rotate(-14deg) brightness(0.98) saturate(1.15)",
  };

  return (
    <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
      <div className="lg:col-span-6">
        <div
          className="overflow-hidden rounded-2xl border p-3"
          style={{ borderColor: theme.border, backgroundColor: theme.surface }}
        >
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-void">
            <img
              src={backgroundAsset}
              alt={content.headline}
              style={{ filter: filterMap[lensMode] }}
              className="h-full w-full object-cover transition-[filter] duration-500"
            />
          </div>
        </div>
      </div>

      <div className="space-y-5 text-start lg:col-span-6">
        <p className="text-sm text-mist">{interaction.promptAr}</p>
        <div className="flex flex-wrap gap-2">
          {[
            { id: "moon" as const, label: "ضوء القمر" },
            { id: "gold" as const, label: "دفء ذهبي" },
            { id: "rose" as const, label: "غسق وردي" },
          ].map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => {
                qamariAudio.playSfx("transition");
                setLensMode(m.id);
              }}
              className="min-h-10 rounded-xl border px-3.5 text-xs transition-colors"
              style={{
                borderColor: lensMode === m.id ? theme.accent : "rgba(245,239,230,0.12)",
                backgroundColor: lensMode === m.id ? theme.surface : "transparent",
                color: lensMode === m.id ? theme.accentSoft : "#c7c0d4",
              }}
            >
              {m.label}
            </button>
          ))}
        </div>
        <p className="font-poetic text-2xl text-ivory">{content.paragraphs[0]}</p>
        <p className="text-xs text-slate-quiet">
          إطار شاعري مهيّأ للذكريات الجميلة — دون ادّعاء صور أو تواريخ لم تحدث.
        </p>
      </div>
    </div>
  );
}
