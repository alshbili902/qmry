"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { qamariConfig, type SceneId } from "@/config/qamari-content";
import {
  type AudioSnapshot,
  qamariAudio,
  type ScoreMovementId,
  type SfxKind,
} from "@/lib/audio-engine";

interface ExperienceContextValue {
  sceneIndex: number;
  currentScene: number;
  direction: number;
  currentSceneId: SceneId;
  totalScenes: number;
  hasStarted: boolean;
  visitedScenes: number[];
  openedLetters: string[];
  discoveredFlowers: string[];
  bloomedFlowers: string[];
  giftOpened: boolean;
  replayKey: number;
  replayVersion: number;
  prefersReducedMotion: boolean;
  audio: AudioSnapshot;
  beginJourney: () => Promise<void>;
  startJourney: () => void;
  goToScene: (index: number) => void;
  nextScene: () => void;
  prevScene: () => void;
  markLetterOpened: (id: string) => void;
  markFlowerDiscovered: (id: string) => void;
  markFlowerBloomed: (id: string) => void;
  setGiftOpened: (opened: boolean) => void;
  replayExperience: () => void;
  replayJourney: () => void;
  toggleMusic: () => Promise<void>;
  toggleMute: () => void;
  setVolume: (vol: number) => void;
  playSfx: (kind: SfxKind) => void;
}

const ExperienceContext = createContext<ExperienceContextValue | null>(null);

export function ExperienceProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const totalScenes = qamariConfig.scenes.length;

  const [sceneIndex, setSceneIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [hasStarted, setHasStarted] = useState(false);
  const [visitedScenes, setVisitedScenes] = useState<number[]>([0]);
  const [openedLetters, setOpenedLetters] = useState<string[]>([]);
  const [discoveredFlowers, setDiscoveredFlowers] = useState<string[]>([]);
  const [giftOpened, setGiftOpened] = useState(false);
  const [replayKey, setReplayKey] = useState(0);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [audio, setAudio] = useState<AudioSnapshot>(() =>
    qamariAudio.getSnapshot()
  );

  useEffect(() => {
    const unsubscribe = qamariAudio.subscribe(setAudio);
    return unsubscribe;
  }, []);

  // Automatically morph the 7-movement adaptive film score to match the active scene
  useEffect(() => {
    let targetMovement: ScoreMovementId = "awakening";
    if (sceneIndex === 0) targetMovement = "awakening";
    else if (sceneIndex === 1) targetMovement = "moon";
    else if (sceneIndex === 2) targetMovement = "story";
    else if (sceneIndex === 3) targetMovement = "letters";
    else if (sceneIndex === 4) targetMovement = "garden";
    else if (sceneIndex === 5) targetMovement = "memories";
    else if (sceneIndex === totalScenes - 1) targetMovement = "finale";
    else {
      // Bespoke pages 07..99 map smoothly across movements by act
      const cycle: ScoreMovementId[] = [
        "moon",
        "story",
        "letters",
        "garden",
        "memories",
        "awakening",
      ];
      targetMovement = cycle[Math.floor((sceneIndex - 6) / 10) % cycle.length];
    }
    qamariAudio.setMovement(targetMovement);
  }, [sceneIndex, totalScenes]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mq.matches);
    const handler = (event: MediaQueryListEvent) =>
      setPrefersReducedMotion(event.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  const goToScene = useCallback(
    (targetIndex: number) => {
      const clamped = Math.max(0, Math.min(totalScenes - 1, targetIndex));
      setSceneIndex((prev) => {
        if (prev !== clamped) {
          setDirection(clamped > prev ? 1 : -1);
          qamariAudio.playSfx("transition");
        }
        return clamped;
      });
      setVisitedScenes((prev) =>
        prev.includes(clamped) ? prev : [...prev, clamped]
      );
      if (clamped > 0) {
        setHasStarted(true);
      }
    },
    [totalScenes]
  );

  const beginJourney = useCallback(async () => {
    setHasStarted(true);
    setDirection(1);
    await qamariAudio.startFromUserGesture();
    qamariAudio.playSfx("transition");
    setSceneIndex(1);
    setVisitedScenes((prev) => (prev.includes(1) ? prev : [...prev, 1]));
  }, []);

  const startJourney = useCallback(() => {
    void beginJourney();
  }, [beginJourney]);

  const nextScene = useCallback(() => {
    goToScene(sceneIndex + 1);
  }, [goToScene, sceneIndex]);

  const prevScene = useCallback(() => {
    goToScene(sceneIndex - 1);
  }, [goToScene, sceneIndex]);

  const markLetterOpened = useCallback((id: string) => {
    setOpenedLetters((prev) => (prev.includes(id) ? prev : [...prev, id]));
  }, []);

  const markFlowerDiscovered = useCallback((id: string) => {
    setDiscoveredFlowers((prev) => (prev.includes(id) ? prev : [...prev, id]));
  }, []);

  const replayExperience = useCallback(() => {
    qamariAudio.playSfx("transition");
    setDirection(-1);
    setSceneIndex(0);
    setHasStarted(false);
    setVisitedScenes([0]);
    setOpenedLetters([]);
    setDiscoveredFlowers([]);
    setGiftOpened(false);
    setReplayKey((k) => k + 1);
  }, []);

  const toggleMusic = useCallback(async () => {
    await qamariAudio.togglePlay();
  }, []);

  const toggleMute = useCallback(() => {
    qamariAudio.toggleMute();
  }, []);

  const setVolume = useCallback((vol: number) => {
    qamariAudio.setVolume(vol);
  }, []);

  const playSfx = useCallback((kind: SfxKind) => {
    qamariAudio.playSfx(kind);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (e.key === "m" || e.key === "M" || e.key === "ة") {
        toggleMute();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [toggleMute]);

  const currentSceneId: SceneId = qamariConfig.scenes[sceneIndex]?.slug ?? "universe";

  const value = useMemo<ExperienceContextValue>(
    () => ({
      sceneIndex,
      currentScene: sceneIndex,
      direction,
      currentSceneId,
      totalScenes,
      hasStarted,
      visitedScenes,
      openedLetters,
      discoveredFlowers,
      bloomedFlowers: discoveredFlowers,
      giftOpened,
      replayKey,
      replayVersion: replayKey,
      prefersReducedMotion,
      audio,
      beginJourney,
      startJourney,
      goToScene,
      nextScene,
      prevScene,
      markLetterOpened,
      markFlowerDiscovered,
      markFlowerBloomed: markFlowerDiscovered,
      setGiftOpened,
      replayExperience,
      replayJourney: replayExperience,
      toggleMusic,
      toggleMute,
      setVolume,
      playSfx,
    }),
    [
      sceneIndex,
      direction,
      currentSceneId,
      totalScenes,
      hasStarted,
      visitedScenes,
      openedLetters,
      discoveredFlowers,
      giftOpened,
      replayKey,
      prefersReducedMotion,
      audio,
      beginJourney,
      startJourney,
      goToScene,
      nextScene,
      prevScene,
      markLetterOpened,
      markFlowerDiscovered,
      replayExperience,
      toggleMusic,
      toggleMute,
      setVolume,
      playSfx,
    ]
  );

  return (
    <ExperienceContext.Provider value={value}>
      {children}
    </ExperienceContext.Provider>
  );
}

export function useExperience(): ExperienceContextValue {
  const ctx = useContext(ExperienceContext);
  if (!ctx) {
    throw new Error("useExperience must be used inside ExperienceProvider");
  }
  return ctx;
}
