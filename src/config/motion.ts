import type { Variants } from "framer-motion";

export const CINEMATIC_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
export const CINEMA_EASE = CINEMATIC_EASE;
export const GENTLE_EASE: [number, number, number, number] = [0.25, 0.1, 0.25, 1];

export const sceneTransitionVariants: Variants = {
  initial: (reduced: boolean) => ({
    opacity: 0,
    scale: reduced ? 1 : 1.018,
  }),
  animate: (reduced: boolean) => ({
    opacity: 1,
    scale: 1,
    transition: {
      duration: reduced ? 0.2 : 0.85,
      ease: CINEMATIC_EASE,
    },
  }),
  exit: (reduced: boolean) => ({
    opacity: 0,
    scale: reduced ? 1 : 0.988,
    transition: {
      duration: reduced ? 0.15 : 0.55,
      ease: CINEMATIC_EASE,
    },
  }),
};

export const reducedSceneVariants: Variants = {
  initial: { opacity: 0 },
  animate: { opacity: 1, transition: { duration: 0.2 } },
  exit: { opacity: 0, transition: { duration: 0.15 } },
};

export const poeticLineVariants: Variants = {
  hidden: (reduced: boolean) => ({
    opacity: 0,
    y: reduced ? 0 : 14,
  }),
  visible: (reduced: boolean) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: reduced ? 0.2 : 0.85,
      ease: CINEMATIC_EASE,
    },
  }),
};

export const modalVariants: Variants = {
  hidden: (reduced: boolean) => ({
    opacity: 0,
    scale: reduced ? 1 : 0.96,
    y: reduced ? 0 : 14,
  }),
  visible: (reduced: boolean) => ({
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      duration: reduced ? 0.18 : 0.42,
      ease: CINEMATIC_EASE,
    },
  }),
  exit: (reduced: boolean) => ({
    opacity: 0,
    scale: reduced ? 1 : 0.97,
    y: reduced ? 0 : 10,
    transition: {
      duration: reduced ? 0.15 : 0.26,
      ease: GENTLE_EASE,
    },
  }),
};

export const subtleModalVariants = modalVariants;
