# Dukun Bursa video engine

Standalone financial education video workspace, not a website. For episode production/revision use [.agents/skills/dukun-bursa-production/SKILL.md](.agents/skills/dukun-bursa-production/SKILL.md). For engine development inspect the affected code and relevant development skills.

## Workspace invariants

- Episodes live in `episodes/<slug>/`. Preserve original inputs, final narration at 1x and user code edits. Audio determines duration; change it only on explicit user instruction.
- Trust the final user material as editorial input. Never fabricate news, factual evidence, logos or historical data. Report source mismatches; clearly label missing artwork placeholders.
- Production skill owns phases and review; [brand](docs/brand.md) owns identity; [verification](.agents/skills/dukun-bursa-production/references/verification.md) owns checks/retries. Imported skills supply techniques, not alternative workflows. Production-specific rules override imported defaults. Current explicit user instructions and actual scoped approvals govern authorization.
- Production implementation requires real native Codex delegation and pre-production approval. If unavailable, stop; do not simulate delegation or silently build with one agent. Development/maintenance and read-only planning are not subject to this requirement.
- Export only after explicit user authorization, under the matching episode's `out/`. Studio captures are not exports. No approval inferred from a stage, score or tool result.
- Use local regular files and relative paths. For web acquisition use `agent-browser`; consult its help when needed. Routine technical decisions are delegated; ask only material creative/editorial questions.
- For engine changes, verify only affected behavior and relevant tests. Reuse valid checks; do not pursue unrelated fixes or exhaustive testing.
