---
name: dukun-bursa-production
description: Produce and revise Dukun Bursa videos with one pre-production review followed by serial native-subagent ticket implementation and full Studio review.
---

# Dukun Bursa production

Single entry point. Follow [AGENTS.md](../../../AGENTS.md) for invariants and authorization. Read the episode's current production state and latest request; resume at the affected phase. Main Agent owns planning, shared files, queue, approvals and integration. Subagents read their assigned packet, not this entire workflow as a new job.

## Phase 1 — Pre-production

1. Bind original audio, transcript and outline plus optional supporting materials via [mechanical tools](../../../docs/tools.md). Inspect WAV metadata; align narration using [captions](references/captions.md). Trust final material; acquisition is not a second fact-check.
2. Read [brand](../../../docs/brand.md), [creative direction](references/creative-direction.md) and relevant [memory](../../../production-memory/README.md). Recall relevant prior feedback in addition to recent cases; distinguish requested changes from approval. Locate visual references in the [reference index](../../../research/index.md). Inspect actual relevant imagery/passage for a new direction; reuse valid studies.
3. Outline narrative beats and rough visual relationships before acquiring artwork. Follow [asset planning](references/asset-planning.md), search existing episodes, acquire suitable assets, plan crop/cutout/scale and record provenance. Unavailable illustrative artwork becomes an explicitly labeled simple placeholder, not a blocker by itself. Never imitate a missing factual article. Report consequential evidence/editorial issues.
4. Write [storyboard](references/storyboard.md) for the full narration; record concrete reference-to-design choices and evolving action/handoffs. Read [motion graphics](../motion-graphics/SKILL.md) for object/type choreography, [cinematic camera](../cinematic-camera/SKILL.md) for framing; other techniques only when relevant. Read article highlights for source inserts, terminal inserts only for genuine CLI topics, and reverse-engineer-video only when existing studies are insufficient.
5. Stop for **one consolidated creative review** in chat: concise story/visual direction, theme/accents/fonts, important asset candidates (show actual thumbnails when useful), missing items/placeholders, and only material questions. Do not assign the user code or long document review. Record the user's actual approval and scope. No moving sample or additional mandatory intermediate approval. If already explicitly approved, do not ask again.

## Phase 2 — Ticket production

Before writing scene code, verify native delegation in the current harness by actually spawning and waiting for the configured agents in read-only probe mode (serially, then close them). Both motion_designer and visual_critic must be usable. Verify real tool events, not a claimed string. If unavailable or lost during work, persist the blocker and stop production; ask the user to switch to a supporting Codex harness. No single-agent fallback. See [ticket contract](references/ticket-contract.md).

After pre-production approval:

- Main Agent creates the episode's tickets.json from aligned storyboard beats, prepares episode-local shared art direction, timeline/registration, audio and captions. Reuse stable primitives in src/primitives where appropriate; retain creative choices in episode code. Use relevant Remotion technical references, not their alternate lifecycle rules.
- Work serially. Choose a ready ticket in timeline order when possible. Spawn a fresh native motion_designer with bounded context and explicit file ownership; do not fork the full parent conversation if the harness provides that option. Wait, collect changes and evidence, close the worker before starting another. Do not let workers edit shared queue, approval, Root or other tickets. Main Agent is sole state writer.
- Each ticket receives local choreography planning, implementation and proportionate review of actual Studio states. Simple tickets get self-review; complex motion, causal shared worlds, tricky source/camera handoffs or repeated defects get independent visual_critic review. Follow [verification](references/verification.md). No mandatory sample, score, extra approval or MP4 export.
- Main Agent records review evidence and verdict. Fix material defects with at most two automatic revision attempts per ticket after the initial implementation. If unresolved, mark needs_review and continue independent ready work. Block dependent tickets only when their required state is unavailable. Missing artwork placeholders remain visible and tracked. Never claim unavailable visual or audio verification passed.
- Integrate each completed ticket into the actual episode composition so previews use real global timing/audio and adjacent states. Main Agent owns integration and checks cross-ticket boundaries. Independently review final continuity with visual_critic, targeting problematic joins rather than rechecking every frame. Persist progress and next action before switching sessions.

Deliver the full Studio preview with known limitations, placeholders and any unresolved/blocked tickets. If full coverage is not implemented, call it incomplete, not finished. Review the actual running composition/URL. The user reviews the whole video, not each ticket. No final export unless explicitly requested.

## Phase 3 — Revision and export

Apply user feedback to affected tickets and adjacent handoffs; preserve unrelated work. Reopen only affected tickets, reset automatic retry budget for this new user-directed revision, delegate implementation serially using the same native-agent requirement. Update relevant storyboard decisions, evidence, and [production memory](../../../production-memory/README.md). For a material new editorial/creative direction, clarify that change in chat; do not restart intake or impose a sample gate. Export only within actual explicit export authorization and disclose remaining placeholders/limitations before export.

## State and resume

production.json is canonical for current decisions, actual approvals, blockers, history and next action; production.md is a generated compact summary. tickets.json holds execution state and evidence pointers. Main Agent uses the mechanical status/ticket commands documented in [tools](../../../docs/tools.md). On resume verify current files and approvals, recover an interrupted ticket rather than blindly marking it done, and reuse valid checks. A stage or ticket status is never authorization.
