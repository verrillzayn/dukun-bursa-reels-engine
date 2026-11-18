---
name: dukun-bursa-production
description: Produce or revise Dukun Bursa Remotion videos using narration, authentic evidence, reference-led motion, and staged Studio review. Use for episode work, not engine architecture discussions.
---

# Dukun Bursa production

Read the current episode's `production.json`/`production.md` and the latest user request first. Consult [AGENTS.md](../../../AGENTS.md) for permissions. Preserve explicit approvals already given; stage labels alone are not approvals.

## Route the work

- **New episode:** use analysis → asset classification/planning → acquisition → storyboard. Stop for user review, ideally after asset needs/acquisition and no later than storyboard. Offer a concise chat summary and questions rather than assigning document review.
- **Implementation authorized:** select the scene that best tests diagram, motion and transition challenges, even if not the opening. Implement its moving Studio preview and attention handoff. After approval and instructions to continue, build the full episode.
- **Revision:** inspect only affected shots, source data and adjacent transitions. Reuse unchanged alignment and successful checks. Preserve the user's direct code edits.
- **New reference study:** use the separate reverse-engineer-video skill only when existing analysis is insufficient.

## Produce

1. Read up to three recent [production-memory records](../../../production-memory/README.md) with the mechanical history command. Read short findings first and relevant evidence only; distinguish requested changes, reported fixes and scoped user approval. History is context, not a layout template or blanket preference rule.
2. Intake always has three user-supplied files: final audio, transcript and material outline/source brief. Keep their original names under the episode's input folder and bind their roles with `intake`, writing inputs.json. Inspect audio with the [mechanical tools](../../../docs/tools.md). Narration is final and immutable, normally untrimmed at 1x. Audio determines duration; the outline does not override it. Align spoken words before precise shot timing. Tool results can flag uncertainty; they do not prove speech sync.
3. Identify the audience, story and explanatory challenge. Read [creative direction](references/creative-direction.md), [brand](../../../docs/brand.md), and relevant entries in the local [reference index](../../../research/index.md). Give a short reason for reference choice. Reuse analysis; inspect only relevant frames/time ranges. Seek additional references when needed.
4. Classify each asset as authentic evidence, brand asset, conceptual illustration, or uncertain. Keep original sources separate from derivatives and record provenance. Mark missing evidence `manual_required`; group requests for user help into one short list. Continue ready independent work inside the authorized stage. Native conceptual illustration is allowed; fabricated factual screenshots/data are not.
5. Plan each shot's message, reading order, hero/support/decor, layer relationships, action, camera journey, readable holds and outgoing/incoming connection. Make the image explain the concept rather than repeat narration as labels. Record this compactly in `storyboard.md`.
6. When implementation is authorized, consult relevant technical sections of the local remotion-best-practices skill. Treat [visual code recipes](references/visual-code-recipes.md) as examples to adapt, never an imported executable layout system. Use frame-deterministic motion; keep episode-specific visuals in episode code. Make position/color/opacity edits easy to locate.
7. Default captions highlight each spoken word. Use local ASR matched against the supplied transcript and inspect uncertain names, numbers and timings. Caption placement/style responds to shot composition. See [caption workflow](references/captions.md).
8. Inspect consecutive representative shots as a contact sheet and play important transitions. Check explanatory meaning, complete-frame design, type contrast/readability, decor weight, crop, audio/caption timing and source visibility. Type checks and image loading alone are insufficient. Use [verification guidance](references/verification.md), fix material failures and stop within the project's verification limits.
9. Update the current stage, decisions, approvals with the user's actual wording, blockers and next action. Keep `production.md` current rather than stacking obsolete statuses. `production.json` contains structured history; no tool may invent approvals. After meaningful user feedback/revision, update this episode's compact production-memory record with local evidence and clear scope/status, including unknown final approval. Export video only on explicit render/export approval.

## Tool boundary

When adapting camera movement or scene transitions from prior production, read the [episode camera cookbook](references/episode-camera-cookbook.md) only for the relevant mechanism. These are local code examples with scope/limitations, not default scene wrappers or a new runtime dependency.

Executable tools handle inventory/hashes, WAV metadata/frame conversion, caption structure validation, regular-copy asset serving, progress updates and selected Studio frame capture. ASR and alignment produce candidates with uncertainty. Composition, explanation, emphasis, visual detail and transitions remain creative decisions. Do not claim token savings without measurements.

The bundled workspace is standalone. Source material and runtime dependencies must resolve inside this root or through documented package/system installation, never another project checkout.
