# Production workflow V2 — agreed specification

Scope: comprehensive but minimal improvements, based on main at b6ba7d7. No old episode migration, portability/audio distribution work, extra infrastructure, parallelism or mandatory creative scoring.

## Contract

1. Pre-production: intake (three required inputs plus optional supporting material), alignment, recent/relevant memory, reference-led visual direction, asset acquisition and storyboard. One chat review of creative direction, actual assets, placeholders and material questions. Record actual approval. Missing illustrative artwork uses a plain labeled box. Missing factual evidence is never fabricated.
2. Production: verify native Codex motion_designer and visual_critic via actual delegation; stop if unavailable. Plan serial tickets by connected narrative mechanism (10–20 seconds is guidance). Fresh worker per ticket, reuse for revisions, no moving sample, no user review per ticket. Self-review simple tickets, independent critic for complex ones, two automatic retries at most. Persist needs_review/blocked and continue independent work. Main Agent integrates, checks continuity independently, and delivers full Studio preview with limitations.
3. Revision: user feedback reopens affected tickets, not the whole episode; use native delegation. Export explicitly authorized only.

## Ownership and artifacts

AGENTS.md = invariants and permissions. Production SKILL = workflow. Technique guides = creative/technical reference. Canonical production.json = decisions, approvals, blockers and progress; production.md = compact generated summary. Storyboard and asset plan = creative specification. tickets.json = work queue. Evidence in analysis. Main Agent owns queue, shared files, audio, captions, registration, and integration. Workers own assigned implementation/sequences/*.tsx and scoped evidence. Reviewer does not edit files. Shared primitives are opt-in mechanical functions, not visual templates. Existing episodes remain untouched.

## Development tickets

| Ticket | Deliverable |
|---|---|
| T01 | Trim AGENTS, scope Ponytail, resolve Remotion lifecycle precedence |
| T02 | One semi-autonomous workflow, no sample, placeholder/creative review |
| T03 | Canonical state helpers and persistent validated ticket queue |
| T04 | Two native custom agent definitions and serial capability gate |
| T05 | New episode ownership structure, caption, audio, logo, timeline primitives |
| T06 | Selective critique, temporal assessment, bounded revisions and continuity |
| T07 | Keyword recall, mechanism index, supporting inputs, scoped checks |
| T08 | Local validation and integration review; PR without auto-merge |

## Local acceptance

Start a fresh Codex session at the project root (trust project configuration). Native configuration is based on [Codex subagents](https://developers.openai.com/codex/subagents). Verify the actual client loads both roles, using a read-only test with one worker turn at a time. During ticket production keep the designer idle while the critic reviews; resume the same designer for revisions and close both at the ticket boundary. Do not manually read the TOML token and claim a spawn. If unavailable, stop production and switch to a supported harness. No fallback to one-agent video generation.

Run `bun run test:workflow` for the focused state/queue checks; run `bun run check:episode <new-episode-slug>` during actual production. No full repository test run is required for this scope. When creating episode 10, use the production skill. Confirm pre-production stops for a concise creative review; after approval check actual serial delegation, ticket updates, targeted evidence and integrated Studio preview, without a sample gate. Review motion and audio yourself before export. Compare revision counts and actual creative outcome, not unmeasured token savings.

V2.1 keeps at most two open threads but serial worker turns, scopes context packets and shares current visual evidence. Status mutations emit compact summaries; persisted state is unchanged. Model/effort, ticket sizing and retry budget are unchanged.

This implementation defines an agent-driven orchestration contract with small deterministic validators, not a separate runtime scheduler. Native delegation and visual quality remain to be validated in the local harness. Project config does not change model, approval or sandbox permissions. Historical verification notes remain historical.

## V2.2 — Lightweight parent execution experiment

The two audited sessions reported approximately 83% and 81% of raw tokens in the parent, with most input cached. Raw tokens are not equivalent to quota consumption. Keep creative roles, effort, serial design, ticket size, selective independent critique and retry policy unchanged. V2.2 adds a compact handoff after the existing approval, optional fresh-session resume, project-local auto-compaction at 80,000 tokens, fewer parent polling/read/check calls, and `tools/production_step.py` for bounded queue transactions. The threshold may also apply to workers; it is a trigger, not a hard cap or guarantee of savings. Do not change the model context window.

Use `python tools/production_step.py resume <slug>` to recover stage and queue pointers, `start <slug>` to obtain one pending ticket, and `finish <slug> Txx --verdict accepted|needs_review|retry --note "actual review"` to record the result. Optional `--evidence` is repeatable. The parent remains sole writer; no new scheduler or external API. Existing status commands remain available. After a user-approved creative checkpoint, optionally start a fresh Codex session and say: “Resume production of episode <slug> using the existing approved handoff and canonical state; do not repeat pre-production.” This is not another approval. By default production continues without manual session switching.

Validate with `bun run test:workflow`, then start a new trusted project session. Compare actual rate-limit deltas within the same reset window, parent input per event, compaction frequency, uncached/output usage and visual results with V2.1. If repeated compaction or lost context increases work, remove or raise the threshold; keep the handoff and batching improvements. No guaranteed usage reduction.
