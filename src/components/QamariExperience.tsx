"use client";

import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ExperienceProvider,
  useExperience,
} from "@/context/experience-context";
import {
  reducedSceneVariants,
  sceneTransitionVariants,
} from "@/config/motion";
import { BESPOKE_PAGES_MAP } from "@/config/qamari-pages-100";
import { CosmicBackdrop } from "@/components/canvas/CosmicBackdrop";
import { ExperienceHud } from "@/components/chrome/ExperienceHud";
import { Scene01Universe } from "@/components/scenes/Scene01Universe";
import { Scene02Moon } from "@/components/scenes/Scene02Moon";
import { Scene03Story } from "@/components/scenes/Scene03Story";
import { Scene04Letters } from "@/components/scenes/Scene04Letters";
import { Scene05Garden } from "@/components/scenes/Scene05Garden";
import { Scene06Memories } from "@/components/scenes/Scene06Memories";
import { Scene07FinalGift } from "@/components/scenes/Scene07FinalGift";
import { BespokePageRenderer } from "@/components/scenes/BespokePageRenderer";
import { UniqueStageRouter } from "@/components/stages/UniqueStageRouter";

function SceneStage() {
  const {
    sceneIndex,
    currentSceneId,
    replayKey,
    prefersReducedMotion,
  } = useExperience();

  const renderActiveScene = () => {
    if (sceneIndex === 0) return <Scene01Universe />;
    if (sceneIndex === 1) return <Scene02Moon />;
    if (sceneIndex === 2) return <Scene03Story />;
    if (sceneIndex === 3) return <Scene04Letters />;
    if (sceneIndex === 4) return <Scene05Garden />;
    if (sceneIndex === 5) return <Scene06Memories />;
    if (sceneIndex === 99) return <Scene07FinalGift />;

    const bespokePage = BESPOKE_PAGES_MAP[sceneIndex + 1];
    if (bespokePage) {
      if (bespokePage.pageNumber >= 8) {
        return (
          <UniqueStageRouter
            page={bespokePage}
            reducedMotion={prefersReducedMotion}
          />
        );
      }
      return <BespokePageRenderer page={bespokePage} />;
    }
    return <Scene01Universe />;
  };

  return (
    <div className="relative min-h-dvh w-full overflow-x-hidden bg-void text-ivory">
      {/* Persistent Single-Canvas Cosmic Starfield & Ambient Particles */}
      <CosmicBackdrop
        sceneId={currentSceneId}
        reducedMotion={prefersReducedMotion}
      />

      {/* Quiet Minimal HUD: 100-Page Cosmic Atlas, Audio Controls & Back Trigger */}
      <ExperienceHud />

      {/* Continuous Interconnected Scene Transitions */}
      <main id="qamari-stage" className="relative z-20 min-h-dvh w-full">
        <AnimatePresence mode="wait" custom={prefersReducedMotion}>
          <motion.div
            key={`${sceneIndex}-${replayKey}`}
            custom={prefersReducedMotion}
            variants={
              prefersReducedMotion
                ? reducedSceneVariants
                : sceneTransitionVariants
            }
            initial="initial"
            animate="animate"
            exit="exit"
            className="min-h-dvh w-full"
          >
            {renderActiveScene()}
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}

export function QamariExperience() {
  return (
    <ExperienceProvider>
      <SceneStage />
    </ExperienceProvider>
  );
}
