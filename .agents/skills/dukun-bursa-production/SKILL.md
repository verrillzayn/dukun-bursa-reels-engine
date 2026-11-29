---
name: dukun-bursa-production
description: Plan, acquire visual assets, storyboard, produce and revise Dukun Bursa episodes through one staged Studio workflow. Routes motion and camera techniques as needed.
---

# Dukun Bursa production

This is the single production entry point. Read the current episode's production.md/production.json and latest request first. [AGENTS.md](../../../AGENTS.md) owns workspace and authorization boundaries. Preserve existing scoped approvals and user code edits. For revisions, resume at the affected phase instead of repeating intake or acquisition.

## Phase 1. Intake and story

Use the existing [mechanical tools](../../../docs/tools.md) to bind the final audio, transcript and outline under input with their original names. Audio stays intact at 1x and determines duration. Trust the user's final material as editorial input; do not independently fact-check it. Acquisition obtains visual material for the video, not a second research audit. If an acquired excerpt does not match the narration, report the mismatch without silently rewriting either.

Read up to three recent [production-memory summaries](../../../production-memory/README.md), opening evidence only for relevant findings. Read [brand](../../../docs/brand.md) and [creative direction](references/creative-direction.md). Establish both the explanatory challenge and the intended visual ambition. Engineering/token economy does not lower the creative quality target. Done when inputs, audio duration, story and visual challenges are clear.

## Phase 2. Visual direction and acquisition

Follow [asset planning](references/asset-planning.md) for every visual layer, including article crops, objects, textures and decor. The asset guide covers cross-episode search, independent acquisition and native/artwork decisions.

Read [motion graphics](../motion-graphics/SKILL.md) to choose meaningful objects and actions. Use the [reference index](../../../research/index.md) to locate relevant material. For a new direction or rejected design, inspect actual reference images and the useful video passage; translate observed composition/motion into concrete adopted decisions in the storyboard. Reuse valid studies, not vague style labels. Use [reverse-engineer-video](../reverse-engineer-video/SKILL.md) only when a fresh study is necessary. References inform technique, not a mandatory layout or an approved-render quota.

Done when the direction has concrete reference-based design decisions and the visual asset list includes suitable source files, planned crop/cutout/composite treatments, native elements with reasons and any unfinished needs. Prefer reviewing this in chat before storyboard; consolidate with the next phase when appropriate. Do not invent missing evidence.

## Phase 3. Storyboard and choreography

Write an episode-specific storyboard, using [storyboard guidance](references/storyboard.md). Specify the composed frame, asset treatment, evolving action, timing character and framing journey with detail proportional to difficulty. Avoid leaving implementation with only narration plus a generic hero/support list.

Read [cinematic camera](../cinematic-camera/SKILL.md) during visual planning to choose framing, scale, focus and handoffs. Choose movement or a deliberately static shot for the passage; avoid defaulting the episode to stationary left-aligned slides. Read [article highlights](../article-highlights/SKILL.md) for source inserts and [terminal inserts](../terminal-inserts/SKILL.md) only for genuine CLI subjects. Read only techniques needed by the passage.

Done when the full narration is accounted for, asset needs are mapped, and a challenging moving sample with an adjacent handoff is selected. Review direction/assets/storyboard with the user before implementation. This is one creative review point, not a request for approval after every internal phase.

## Phase 4. Moving sample

After implementation is authorized, consult only relevant sections of [Remotion best practices](../remotion-best-practices/SKILL.md). Build a representative fully composed moving scene and handoff at its actual narration position in Studio, preserving full audio. Include the intended asset processing, supporting imagery, camera and motion character; a technical diagram-only prototype does not establish the proposed visual quality. Keep episode-specific design in episode code and position/color/opacity values easy to find. Consult [code recipes](references/visual-code-recipes.md) only for a relevant implementation example. Follow the [caption workflow](references/captions.md); default captions highlight each spoken word.

Use [verification](references/verification.md) for still layout and actual moving playback. Compare the actual composition and pace with the adopted reference mechanism. Inspect moving playback and representative states; distinguish creative judgment from technical playback. Verify the same running URL the user will receive. Report placeholders before review; they permit evaluation of implemented composition/motion, not approval of unfinished artwork.

Done when the sample can be reviewed in Studio with scoped verification and remaining asset needs stated. Wait for sample approval and instructions to continue before building the full episode. Earlier explicit instructions still apply; never ask again for an already settled choice or permission.

## Phase 5. Full episode

Carry the sample's liked explanatory mechanism into the remaining narration, designing each passage for its own meaning. Do not repeat its layout, mascot treatment or entrance pattern automatically. Complete visuals, transitions and audio cues; preserve original narration and valid caption alignment. Inspect representative consecutive shots and important moving passages, especially the explanation outside the approved sample.

Done when the entire narration has visuals, targeted checks are complete and the full Studio preview is ready for user review. State separately what was checked for layout, motion and speech sync. A still pass or running playback clock is not a motion/sync pass.

## Phase 6. Revision and export

For local defects, revise affected shots and adjacent transitions. If the user rejects the overall composition or motion language, redesign that affected passage from its visual treatment rather than adding wallpaper to the rejected layout. Preserve unrelated work and reuse valid checks/data. After two unsuccessful fix/retest cycles, report the remaining issue. Export video only on explicit export approval, into the matching episode's out folder. Review scores, stage labels and tools cannot authorize work or establish user approval.

## Progress and review

Maintain production.md as the compact current state and production.json as structured history. Record phase, next action, active visual decisions, actual scoped approvals with user wording, asset blockers/placeholders and verification limits. Update production memory after meaningful feedback, distinguishing reported fixes from user likes.

At review points, give a concise chat summary, relevant preview/images, grouped requests for missing assets and a recommended next decision. Save the detailed storyboard for continuity; do not require the user to read it all. Missing assets do not block independent ready work within the authorized scope.

The imported promptible gate is retired; its manifests and scores are historical, not approval. Mechanical tools handle files and validation; visual explanation remains a creative decision. Token savings require measurement.
