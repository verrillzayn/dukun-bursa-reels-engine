# Proportionate production verification

Main Agent owns review state; workers return evidence, not user approval. No creative score or mandatory sample. Check only what changed and the adjacent boundaries. Use `bun run check:episode <slug>` once at appropriate integration points; use narrow checks for local fixes. Do not repeat successful checks without relevant changes.

## Internal ticket review

- Technical: assets load, frame coverage, input integrity, no runtime/type errors in scope, no unintended overlap/clipping. Check actual Studio composition and URL, refresh/restart if served content differs from source. Do not restart unrelated services.
- Composition: inspect actual representative frames at phone size, compare adopted reference mechanisms, scale, overlap, hierarchy, readable source and captions, decor/depth. Check before/during/after important handoffs.
- Temporal: compare successive states at meaningful spoken anchors and transitions. Look for explanatory action/reaction, attention journey, unwanted dead holds or uniform motion, outgoing fragments and collisions. Play at 1x with narration if capability allows. A moving clock, stills and structurally valid captions cannot establish perceptual motion or speech-sync quality. Explicitly report unavailable checks as unverified.

Simple tickets self-review. Complex camera/shared-world sequences, source-heavy handoffs or recurring material problems require the independent native visual_critic. Final integration also requires independent targeted continuity review. Critic findings identify time/frame, concrete problem, evidence and suggested correction; no file edits by critic. If no rendered evidence can be captured, state limitations and leave visual verdict unverified rather than passing it.

Main Agent may schedule at most two automatic revisions per ticket after initial implementation. Unresolved issues become needs_review; proceed with independent work. A dependency that cannot be met is blocked, not silently skipped. For user-directed revisions apply the same budget to the new scope. Never conflate internal acceptance, user approval, or export permission.

## Evidence reuse

The designer captures representative actual composition states once per implementation/revision scope, saving paths, composition ID, frame/time and evidence limits. Prefer cropped composition images or readable contact sheets over full Studio viewport when available; do not crop away needed context or shrink evidence below readability. The independent critic consumes the current evidence first and requests more only for a concrete coverage gap, stale capture or changed scene. After a fix, recapture only affected states and adjacent handoffs; identify superseded evidence. The parent reads concise findings and checks integration boundaries/high-risk joins, not a duplicate full interior review. Reuse does not mean passing unverified motion or audio, and image input still costs tokens when read by another agent.

## Full preview

Inspect actual running Studio URL and the integrated sequence boundaries; check selected high-risk passages, not all frames. Report incomplete coverage, known defects, placeholders, missing evidence and separate technical/layout/temporal/perceptual audio status. Full perceptual viewing remains the user's responsibility when tools cannot support it. Keep the delivered server available when possible, report if it cannot be kept running. Export only on explicit user authorization per AGENTS.md.
