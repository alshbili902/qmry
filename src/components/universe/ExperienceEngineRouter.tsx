"use client";

import React from "react";
import dynamic from "next/dynamic";
import { ExperienceDefinition } from "@/universe/types";

const EngineLoading = () => (
  <div className="flex min-h-[220px] items-center justify-center rounded-2xl border border-hairline bg-indigo-night/40 text-xs text-slate-quiet">
    يُهيَّأ هذا المشهد لكِ...
  </div>
);

const CelestialEngines = dynamic(
  () =>
    import("@/components/universe/engines/CelestialEngines").then(
      (m) => m.CelestialEngines
    ),
  { loading: EngineLoading }
);

const LetterStoryEngines = dynamic(
  () =>
    import("@/components/universe/engines/LetterStoryEngines").then(
      (m) => m.LetterStoryEngines
    ),
  { loading: EngineLoading }
);

const GardenMysteryEngines = dynamic(
  () =>
    import("@/components/universe/engines/GardenMysteryEngines").then(
      (m) => m.GardenMysteryEngines
    ),
  { loading: EngineLoading }
);

const PlayQuestionEngines = dynamic(
  () =>
    import("@/components/universe/engines/PlayQuestionEngines").then(
      (m) => m.PlayQuestionEngines
    ),
  { loading: EngineLoading }
);

interface ExperienceEngineRouterProps {
  experience: ExperienceDefinition;
  reducedMotion: boolean;
}

export function ExperienceEngineRouter({
  experience,
  reducedMotion,
}: ExperienceEngineRouterProps) {
  switch (experience.engine) {
    case "moon-revelation":
    case "constellation-puzzle":
    case "interactive-sky":
    case "music-room":
    case "eternal-finale":
      return (
        <CelestialEngines
          experience={experience}
          reducedMotion={reducedMotion}
        />
      );

    case "envelope-letter":
    case "future-letter":
    case "poem-studio":
    case "story-library":
    case "poetic-timeline":
    case "love-reason-card":
      return (
        <LetterStoryEngines
          experience={experience}
          reducedMotion={reducedMotion}
        />
      );

    case "blooming-garden":
    case "mysterious-door":
    case "secret-vault":
    case "surprise-gift":
    case "wish-lantern":
    case "memory-frame":
      return (
        <GardenMysteryEngines
          experience={experience}
          reducedMotion={reducedMotion}
        />
      );

    case "romantic-game":
    case "romantic-quiz":
    case "question-mirror":
      return (
        <PlayQuestionEngines
          experience={experience}
          reducedMotion={reducedMotion}
        />
      );
  }
}
