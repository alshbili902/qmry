# QAMARI V2 — Design & Skill Audit (`DESIGN_AUDIT.md`)

## 1. Phase 0 Skill Verification (Strict Honesty)
- **Unslop UI/UX Design Skill:** **NOT INSTALLED** in this environment. The four local `unslop*` skills (`unslop`, `unslop-file`, `unslop-review`, `unslop-commit`) are strictly text/prose and Git commit-message tools from `MohamedAbdallah-14/unslop` and explicitly prohibit modifying `.ts`/`.tsx`/`.css` code. We do **not** claim a UI/UX Unslop skill was applied.
- **Verified Skills Actually Loaded & Applied Throughout V2:**
  1. `design-taste-frontend` — Anti-slop bias correction: asymmetric composition, anti-card overuse, calibrated color stories (banning generic AI purple/neon glows), `min-h-dvh`, tactile feedback, liquid-glass edge refraction, and mobile collapse.
  2. `frontend-design` — Intentional aesthetic stances per world, structural Arabic typography, sparse purposeful motion, differentiation anchor per stage.
  3. `ui-review` — One-choice-per-axis coherence, semantic tokens, logical RTL properties (`ms-*`, `me-*`, `ps-*`, `pe-*`, `start-*`, `end-*`), no emoji UI icons.
  4. `ux-audit` — Nielsen's 10 heuristics: user control & freedom (skip/back/escape), clear status feedback, 44px touch targets, safe-area insets, zero dead ends.
  5. `ui-a11y` — WCAG 2.2 AA contrast, keyboard navigation, accessible gesture alternatives (every drag/canvas stage has a button/keyboard equivalent), `prefers-reduced-motion`.
  6. `nextjs-best-practices` — Server Components by default, isolated `"use client"` leaves, route & stage-level `next/dynamic` code splitting.
  7. `unslop-commit` — Clean, human Conventional Commits messages without AI marketing slop.

## 2. Root-Cause Audit of V1 Weaknesses
| Area | V1 Structural Problem | V2 Architectural Solution |
| :--- | :--- | :--- |
| **Visual Monotony** | Most worlds shared dark cosmic indigo/purple + centered card + gold text | 20 distinct world art directions (parchment sepia, botanical emerald, coastal slate-teal, Andalusian cobalt/ivory, velvet theater, alpine mist, etc.) |
| **Template Repetition** | V1 stages shared identical `StageShell` framing & predictable text+button cadence | Each V2 stage owns its full viewport composition, layout grammar, entrance/exit choreography, and custom interaction surface |
| **Hidden YouTube IFrame** | `PersistentYouTubeHost` rendered a `1px × 1px opacity-0` iframe | V2 `CompliantYouTubePlayer` provides a toggleable visible compact YouTube player drawer while preserving single-instance continuous playback & auto-loop |
| **Gesture Accessibility** | Some interactions relied purely on pointer clicks without keyboard/assistive alternatives | Every V2 Reference Stage (eclipse drag, astrolabe rotation, frost wipe, botanical canvas, harp strings, constellation weave) provides full keyboard/button parity |
| **Uniqueness Verification** | Uniqueness was audited manually after coding | V2 enforces a programmatic 16-dimension `StageBlueprint` + `uniquenessSignature` collision checker (`scripts/verify-v2-registry.mjs`) |
