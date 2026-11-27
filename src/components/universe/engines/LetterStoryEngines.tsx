"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Clock, Feather, MailOpen, RotateCw } from "lucide-react";
import { ExperienceDefinition } from "@/universe/types";
import { CINEMATIC_EASE } from "@/config/motion";
import { qamariAudio } from "@/lib/audio-engine";
import { TypewriterText } from "@/components/ui/TypewriterText";
import { toArabicDigits } from "@/lib/format-ar";

interface EngineProps {
  experience: ExperienceDefinition;
  reducedMotion: boolean;
}

export function LetterStoryEngines({ experience, reducedMotion }: EngineProps) {
  const { engine, theme, interaction, content } = experience;

  const [opened, setOpened] = useState(false);
  const [selectedBranch, setSelectedBranch] = useState<number | null>(null);
  const [timelineIdx, setTimelineIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);

  // Poem studio selections
  const [openPick, setOpenPick] = useState(0);
  const [midPick, setMidPick] = useState(0);
  const [closePick, setClosePick] = useState(0);

  if (engine === "envelope-letter" || engine === "future-letter") {
    const isFuture = engine === "future-letter";
    return (
      <div className="mx-auto max-w-2xl space-y-6">
        <div
          className="surface-letter relative overflow-hidden rounded-2xl p-6 text-start sm:p-10"
          style={{ borderColor: theme.border }}
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 600 90"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-x-0 top-0 h-16 w-full opacity-35"
          >
            <path d="M0 0 L300 76 L600 0" fill="none" stroke={theme.accent} strokeWidth="1.2" />
          </svg>

          <div className="relative z-10 space-y-5 pt-4">
            {isFuture && interaction.futureEraLabel && (
              <div
                className="inline-flex items-center gap-2 rounded-lg border px-3 py-1.5 text-xs"
                style={{ borderColor: theme.border, color: theme.accentSoft, backgroundColor: theme.surface }}
              >
                <Clock className="h-3.5 w-3.5" strokeWidth={1.6} />
                <span>ختم زمني: {interaction.futureEraLabel}</span>
              </div>
            )}

            <p className="text-sm text-mist">{interaction.promptAr}</p>

            {!opened ? (
              <button
                type="button"
                onClick={() => {
                  qamariAudio.playSfx("letterOpen");
                  setOpened(true);
                }}
                className="inline-flex min-h-12 items-center gap-2.5 rounded-xl bg-ivory px-6 py-3 text-sm font-medium text-void transition-colors hover:bg-champagne-soft"
              >
                <MailOpen className="h-4 w-4" strokeWidth={1.6} />
                <span>{interaction.revealLabelAr}</span>
              </button>
            ) : (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, ease: CINEMATIC_EASE }}
                className="space-y-5 border-t border-hairline pt-5"
              >
                <p className="font-handwritten text-2xl sm:text-3xl" style={{ color: theme.accent }}>
                  إلى قمري،
                </p>
                <div className="font-narrative min-h-[96px] text-base text-ivory sm:text-lg">
                  <TypewriterText
                    text={`${content.subline} ${content.paragraphs[0]} ${interaction.hiddenMessageAr}`}
                    speedMs={22}
                    reducedMotion={reducedMotion}
                  />
                </div>
                <p className="font-handwritten text-xl" style={{ color: theme.accentSoft }}>
                  {content.closingWhisper}
                </p>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    );
  }

  if (engine === "poem-studio") {
    const banks = interaction.stanzaChoices;
    if (!banks) return null;

    return (
      <div className="space-y-7">
        <p className="text-start text-sm text-mist">{interaction.promptAr}</p>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          {[
            { label: "مطلع القصيدة", list: banks.opening, val: openPick, set: setOpenPick },
            { label: "قلب القصيدة", list: banks.middle, val: midPick, set: setMidPick },
            { label: "خاتمة القصيدة", list: banks.closing, val: closePick, set: setClosePick },
          ].map((group) => (
            <div
              key={group.label}
              className="space-y-2 rounded-2xl border p-4 text-start"
              style={{ borderColor: theme.border, backgroundColor: theme.surface }}
            >
              <p className="text-xs font-medium" style={{ color: theme.accent }}>
                {group.label}
              </p>
              {group.list.map((line, idx) => (
                <button
                  key={line}
                  type="button"
                  onClick={() => {
                    qamariAudio.playSfx("transition");
                    group.set(idx);
                  }}
                  className="block min-h-11 w-full rounded-xl border px-3 py-2 text-start text-xs leading-relaxed transition-colors sm:text-sm"
                  style={{
                    borderColor: group.val === idx ? theme.accent : "rgba(245,239,230,0.08)",
                    backgroundColor: group.val === idx ? "rgba(245,239,230,0.07)" : "transparent",
                    color: group.val === idx ? "#f5efe6" : "#c7c0d4",
                  }}
                >
                  {line}
                </button>
              ))}
            </div>
          ))}
        </div>

        {/* Live Composed Poem */}
        <article
          className="surface-letter rounded-2xl p-6 text-center sm:p-9"
          style={{ borderColor: theme.border }}
        >
          <div className="mb-4 inline-flex items-center gap-2 text-xs" style={{ color: theme.accent }}>
            <Feather className="h-3.5 w-3.5" strokeWidth={1.6} />
            <span>قصيدتكِ المختارة</span>
          </div>
          <div className="font-poetic space-y-3 text-2xl text-ivory sm:text-3xl">
            <p>{banks.opening[openPick]}</p>
            <p style={{ color: theme.accentSoft }}>{banks.middle[midPick]}</p>
            <p>{banks.closing[closePick]}</p>
          </div>
        </article>
      </div>
    );
  }

  if (engine === "story-library") {
    const options = interaction.options ?? [];
    return (
      <div className="mx-auto max-w-3xl space-y-6 text-start">
        <div
          className="rounded-2xl border p-6 sm:p-8"
          style={{ borderColor: theme.border, backgroundColor: theme.surface }}
        >
          <p className="font-poetic text-2xl leading-relaxed text-ivory sm:text-3xl">
            {content.paragraphs[0]}
          </p>
          <p className="mt-4 text-sm text-mist">{interaction.promptAr}</p>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {options.map((opt, idx) => {
            const active = selectedBranch === idx;
            return (
              <button
                key={opt.label}
                type="button"
                onClick={() => {
                  qamariAudio.playSfx("flowerReveal");
                  setSelectedBranch(idx);
                }}
                className="min-h-14 rounded-xl border p-4 text-start text-sm transition-colors"
                style={{
                  borderColor: active ? theme.accent : "rgba(245,239,230,0.12)",
                  backgroundColor: active ? theme.surface : "rgba(11,16,36,0.55)",
                  color: active ? "#f5efe6" : "#c7c0d4",
                }}
              >
                {opt.label}
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          {selectedBranch !== null && options[selectedBranch] && (
            <motion.div
              key={selectedBranch}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="surface-letter rounded-2xl p-6"
            >
              <span className="text-xs" style={{ color: theme.accent }}>
                {options[selectedBranch].moodTag}
              </span>
              <p className="font-narrative mt-2 text-base text-ivory sm:text-lg">
                {options[selectedBranch].response}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  }

  if (engine === "poetic-timeline") {
    const items = interaction.items ?? [];
    const active = items[timelineIdx] ?? items[0];
    return (
      <div className="mx-auto max-w-3xl space-y-6 text-start">
        <p className="text-sm text-mist">{interaction.promptAr}</p>

        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
          {items.map((item, idx) => (
            <button
              key={item.title}
              type="button"
              onClick={() => {
                qamariAudio.playSfx("transition");
                setTimelineIdx(idx);
              }}
              className="min-h-12 rounded-xl border px-4 py-3 text-start text-xs transition-colors sm:text-sm"
              style={{
                borderColor: timelineIdx === idx ? theme.accent : "rgba(245,239,230,0.1)",
                backgroundColor: timelineIdx === idx ? theme.surface : "rgba(11,16,36,0.5)",
                color: timelineIdx === idx ? theme.accentSoft : "#c7c0d4",
              }}
            >
              <span className="tabular-nums me-2">{toArabicDigits(idx + 1)}.</span>
              <span>{item.title}</span>
            </button>
          ))}
        </div>

        {active && (
          <motion.div
            key={timelineIdx}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="surface-letter rounded-2xl p-6 sm:p-8"
          >
            <p className="text-xs" style={{ color: theme.accent }}>
              {active.title}
            </p>
            <p className="font-poetic mt-3 text-2xl text-ivory sm:text-3xl">
              {active.detail}
            </p>
          </motion.div>
        )}
      </div>
    );
  }

  // love-reason-card
  return (
    <div className="mx-auto max-w-xl text-center">
      <button
        type="button"
        onClick={() => {
          qamariAudio.playSfx("letterOpen");
          setFlipped((f) => !f);
        }}
        className="surface-letter w-full rounded-3xl p-8 text-center transition-colors sm:p-10"
        style={{ borderColor: flipped ? theme.accent : theme.border }}
      >
        <div className="mb-4 flex items-center justify-center gap-2 text-xs" style={{ color: theme.accent }}>
          <RotateCw className="h-3.5 w-3.5" strokeWidth={1.6} />
          <span>
            {flipped
              ? "الهمسة الأعمق خلف هذا السبب"
              : `بطاقة رقم ${toArabicDigits(interaction.reasonNumber ?? experience.globalNumber)} · اضغطي لقلبها`}
          </span>
        </div>

        <AnimatePresence mode="wait">
          {!flipped ? (
            <motion.div
              key="front"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-4"
            >
              <h3 className="font-poetic text-3xl text-ivory sm:text-4xl">
                {content.headline}
              </h3>
              <p className="font-narrative text-base text-mist">{content.paragraphs[0]}</p>
            </motion.div>
          ) : (
            <motion.div
              key="back"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-4"
            >
              <p className="font-handwritten text-3xl" style={{ color: theme.accentSoft }}>
                {interaction.hiddenMessageAr}
              </p>
              <p className="text-sm text-mist">{content.closingWhisper}</p>
            </motion.div>
          )}
        </AnimatePresence>
      </button>
    </div>
  );
}
