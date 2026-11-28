/**
 * QAMARI V2 — Stage Uniqueness Engine
 * Enforces structural, interactive, visual, and emotional differentiation
 * across all registered stages before they can be marked complete.
 */

export type CompositionType =
  | "split-eclipse-curtain"
  | "asymmetric-observatory"
  | "editorial-parchment-desk"
  | "full-bleed-botanical-canvas"
  | "horizon-shoreline-stage"
  | "framed-train-berth"
  | "architectural-rose-window"
  | "tactile-condensation-mirror"
  | "vertical-acoustic-hall"
  | "panoramic-star-dome";

export type InteractionMechanic =
  | "eclipse-shadow-drag"
  | "astrolabe-ring-rotate"
  | "wax-seal-press-crack"
  | "touch-bloom-painting"
  | "tide-wave-scrub"
  | "scenic-station-switch"
  | "stained-glass-illuminate"
  | "canvas-frost-wipe"
  | "harmonic-string-pluck"
  | "star-sequence-connect";

export type NarrativeStructure =
  | "ceremonial-awakening"
  | "triple-celestial-alignment"
  | "intimate-handwritten-letter"
  | "organic-garden-whispers"
  | "washed-shore-discovery"
  | "four-station-vignettes"
  | "assembled-light-poem"
  | "hidden-mirror-reflection"
  | "seven-harmonic-reasons"
  | "constellation-keepsake-finale";

export type AnimationLanguage =
  | "eclipse-parallax-reveal"
  | "brass-clockwork-detents"
  | "wax-fracture-unfold"
  | "procedural-vine-bloom"
  | "fluid-tide-wash"
  | "layered-horizon-parallax"
  | "chromatic-beam-cast"
  | "canvas-alpha-erasure"
  | "damped-string-oscillation"
  | "vector-starlight-trace";

export interface StageBlueprint {
  id: string;
  order: number;
  worldId: string;
  titleAr: string;
  concept: string;
  emotionalObjective: string;
  visualEnvironment: string;
  compositionType: CompositionType;
  primaryMechanic: InteractionMechanic;
  interactionSequence: string;
  narrativeStructure: NarrativeStructure;
  animationLanguage: AnimationLanguage;
  requiredAssets: string[];
  accessibilityAlternative: string;
  navigationBehavior: string;
  mobileAdaptation: string;
  sharingEligible: boolean;
  completionCriteria: string;
  shareCategory: "cosmic" | "letter" | "garden" | "memory" | "finale";
  content: {
    eyebrow: string;
    headline: string;
    bodyLines: string[];
    whisper: string;
    closing: string;
  };
}

export interface UniquenessAuditReport {
  totalStages: number;
  uniqueSignatures: number;
  duplicateIds: string[];
  duplicateSignatures: Array<{ signature: string; stageIds: string[] }>;
  highSimilarityPairs: Array<{ a: string; b: string; sharedDimensions: string[] }>;
  passed: boolean;
}

/**
 * Generates a structural uniqueness signature strictly from creative & interaction
 * dimensions (never relying on ID, title, or prose text differences).
 */
export function computeUniquenessSignature(stage: StageBlueprint): string {
  return [
    stage.compositionType,
    stage.primaryMechanic,
    stage.narrativeStructure,
    stage.animationLanguage,
    stage.visualEnvironment,
  ].join("::");
}

/**
 * Audits a set of stage blueprints for duplicate IDs, identical structural signatures,
 * or excessive overlap (>= 2 shared structural axes between any two stages).
 */
export function auditStageUniqueness(
  stages: StageBlueprint[]
): UniquenessAuditReport {
  const idCounts = new Map<string, number>();
  const sigMap = new Map<string, string[]>();

  for (const stage of stages) {
    idCounts.set(stage.id, (idCounts.get(stage.id) ?? 0) + 1);
    const sig = computeUniquenessSignature(stage);
    const existing = sigMap.get(sig) ?? [];
    existing.push(stage.id);
    sigMap.set(sig, existing);
  }

  const duplicateIds = [...idCounts.entries()]
    .filter(([, count]) => count > 1)
    .map(([id]) => id);

  const duplicateSignatures = [...sigMap.entries()]
    .filter(([, ids]) => ids.length > 1)
    .map(([signature, stageIds]) => ({ signature, stageIds }));

  const highSimilarityPairs: Array<{
    a: string;
    b: string;
    sharedDimensions: string[];
  }> = [];

  for (let i = 0; i < stages.length; i++) {
    for (let j = i + 1; j < stages.length; j++) {
      const a = stages[i];
      const b = stages[j];
      const shared: string[] = [];
      if (a.compositionType === b.compositionType) shared.push("compositionType");
      if (a.primaryMechanic === b.primaryMechanic) shared.push("primaryMechanic");
      if (a.narrativeStructure === b.narrativeStructure)
        shared.push("narrativeStructure");
      if (a.animationLanguage === b.animationLanguage)
        shared.push("animationLanguage");
      if (a.visualEnvironment === b.visualEnvironment)
        shared.push("visualEnvironment");
      if (a.emotionalObjective === b.emotionalObjective)
        shared.push("emotionalObjective");

      if (shared.length >= 2) {
        highSimilarityPairs.push({ a: a.id, b: b.id, sharedDimensions: shared });
      }
    }
  }

  return {
    totalStages: stages.length,
    uniqueSignatures: sigMap.size,
    duplicateIds,
    duplicateSignatures,
    highSimilarityPairs,
    passed:
      duplicateIds.length === 0 &&
      duplicateSignatures.length === 0 &&
      highSimilarityPairs.length === 0,
  };
}
