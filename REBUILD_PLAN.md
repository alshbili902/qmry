# QAMARI V2 — Rebuild Plan (`rebuild/qamari-v2`)

## 1. Strategic Objective
Rebuild **إلى قمري | TO MY MOON** from first principles on the dedicated branch `rebuild/qamari-v2` so that repetition is eliminated at the architectural root—not masked with color/text swaps—while preserving `main` untouched until all acceptance criteria are verified.

## 2. Core Architectural Pillars
- **Stack Compatibility:** Next.js 15 (App Router) + React 19 + TypeScript + Tailwind CSS v4 + Framer Motion + HTML5 Canvas + SVG + Web Audio API + `@opennextjs/cloudflare` (`qmry` Worker, `WORKER_SELF_REFERENCE -> qmry`).
- **Modular Isolation (`src/v2/`):**
  - `src/v2/registry/uniqueness-engine.ts` — 16-dimensional stage specification, deterministic `uniquenessSignature` generator, and automated structural collision detector.
  - `src/v2/registry/worlds-v2.ts` — 20 genuinely art-directed worlds (breaking away from uniform cosmic purple into distinct daylight parchment, botanical emerald, coastal teal, Andalusian cobalt/ivory, mahogany train cabin, frosted glass, architectural gold, etc.).
  - `src/v2/registry/reference-stages.ts` — 10-stage Reference Collection establishing the non-negotiable studio quality bar before scaling into Batches 2–20.
  - `src/v2/stages/reference/` — 10 completely independent, code-split (`next/dynamic`) stage implementations with zero shared visual templates.
  - `src/v2/audio/CompliantYouTubePlayer.tsx` — Persistent YouTube player (`jNrsUF6t-X8`) with explicit user-gesture start, auto-loop on `ENDED`, play/pause/mute/volume, and a toggleable **visible compact player drawer** (respecting YouTube embed visibility requirements).
  - `src/v2/navigation/AtlasDrawerV2.tsx` — World explorer, search, favorites, recent history, continue-where-you-left-off, and honest completion indicators.
  - `src/v2/sharing/` — Universal 4-action scene-aware sharing & PNG export (`حفظ كصورة`, `نسخ كصورة`, `نسخ النص`, `مشاركة كرابط`) inheriting each world's visual palette and typography.

## 3. Phased Production Roadmap
1. **Milestone 1 (Current Branch Scope):**
   - Safe branch `rebuild/qamari-v2` checkpoint.
   - Complete V2 Architecture + Stage Uniqueness Engine + 20-World Art Direction Blueprint.
   - **Reference Collection (10 Handcrafted Masterpiece Stages)** across 10 distinct worlds/disciplines, each passing all 15 Phase 20 acceptance criteria.
   - Compliant persistent YouTube audio controller + Scene-Aware Sharing + V2 Atlas mounted cleanly at `/v2` (and previewable alongside preserved V1 routes on the rebuild branch without losing existing content).
   - Automated registry uniqueness audit (`scripts/verify-v2-registry.mjs`) + Next.js production build + OpenNext Cloudflare build verification.
2. **Milestones 2–10 (Subsequent Batches on `rebuild/qamari-v2`):**
   - Scale worlds in controlled 25–50 stage batches, validating uniqueness signatures, Arabic prose originality, and mobile/desktop rendering after every batch before ever merging into `main`.

## 4. Deployment & Git Safety Policy
- Production branch `main` is **not** modified during incomplete rebuild milestones.
- `wrangler.jsonc` (`name: "qmry"`, `WORKER_SELF_REFERENCE: "qmry"`) and `open-next.config.ts` remain preserved intact.
- No secrets, `.env`, `.dev.vars`, or private personal data are committed.
