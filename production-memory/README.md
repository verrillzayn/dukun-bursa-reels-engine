# Production memory

Before a new episode, run `python tools/episode.py history --exclude current-slug`. Read the short records for up to three most recent recorded productions. For a specific mechanism or recurring issue, add `--query "camera-travel cropping"` (use relevant terms) to retrieve up to three matching findings from older records. Optional finding tags improve exact keyword matching; no vector database or automatic preference inference. Open evidence/images only when relevant to the current visual challenge. All history and evidence needed for these records is bundled locally.

Each produced episode gets one directory under episodes with record.json and selected evidence. The production agent maintains this record after meaningful user feedback/revision, keeping one current summary rather than every tool log. Preserve older records; the tool selects only the latest three by explicit production sequence, not filesystem timestamps. Sample-only experiments do not get a new episode sequence.

Record these fields: episodeId, sequence, productionState, finalApproval, summary, findings, and local evidence links. Each finding states its scope, status, summary and evidence. Use these statuses:

- `documented_approval`: approval explicitly described in the available evidence, limited to the stated scope.
- `requested_change`: user criticism/request, not evidence that the eventual result was liked.
- `reported_fixed`: production/QA says the change was implemented, with final user satisfaction still unknown.
- `reported_like`: a production note describes something as liked, but a direct user statement is not bundled.
- `hypothesis`: interpretation to test, never a preference fact.

Use `explicit_like` only when an actual user statement is recorded with local evidence. No complaint, implementation, successful lint or instruction to continue establishes approval of the full episode. Unknown finalApproval stays null. Later feedback may supersede an earlier preference; preserve the old record with its scope/status and describe the change.

Use history to avoid repeated mistakes and remember context. Do not promote an episode's layout, object, transition or caption coordinate into a global rule. New user instructions and the current story take precedence. The agent still chooses fresh composition and references deliberately.

The seeded episode 1/2 records contain concise production/revision history and selected PNGs, not source code, narration, news assets or complete episode exports. They are retrospective cases, not runnable episodes. Later records are historical evidence too; do not invent missing approvals.
