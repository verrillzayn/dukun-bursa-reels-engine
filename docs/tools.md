# Mechanical tools

Run commands from this project root. Substitute an actual episode slug and filenames. Paths passed to episode tools are relative to that episode; traversal outside it is rejected. Production permissions still come from the user's instructions, not a command or stage label.

## Episode intake

```powershell
python tools/episode.py init episode-slug
```

Add all three original input files under that episode's input folder: final audio, transcript, and material outline/source brief. Keep original filenames; the following names are examples. Bind roles, then inspect and serve:

```powershell
python tools/episode.py intake episode-slug --audio input/narration.wav --transcript input/transcript.txt --outline input/alur-materi.md
python tools/episode.py inspect episode-slug --audio input/narration.wav --fps 30
python tools/episode.py sync-assets episode-slug
```

Intake writes inputs.json, validates three distinct files inside input, and does not alter them. For additional originals, repeat `--supporting input/raw-material.pdf` as needed. Do not rewrite existing input bindings merely to resume a production. The agent reads the transcript and outline to understand the story, facts and sources; intake does not creatively interpret them. The outline's duration suggestions do not override actual narration.

You may simply place the files and ask the production agent to start that episode. It can run these commands and ask grouped questions when something is missing; you do not have to execute each command yourself. A practical prompt is: "Use Dukun Bursa Production for episode-slug. The three files are in its input folder. Read the last three production records, analyze the material, classify/acquire assets, then stop for one consolidated creative review before ticket implementation."

Inspect writes file inventory/hashes and PCM WAV metadata to analysis/inventory.json. The composition should cover `durationInFrames`. Native float/extensible WAV unsupported by Python wave may need another read-only metadata tool; do not transcode the user's original in place. Sync copies input/assets as ordinary files. Before implementation, create the episode storyboard and register an episode-specific composition in src/Root.tsx after authorization. There is no full-scene generator.

## Captions

```powershell
.venv/Scripts/python.exe tools/transcribe.py episode-slug --audio input/narration.wav --transcript input/transcript.txt
python tools/episode.py validate-captions episode-slug --audio input/narration.wav --transcript input/transcript.txt
```

For macOS/Linux use `.venv/bin/python`. Raw ASR, Caption JSON and review flags are stored in analysis. `--model`/`--language` override defaults; `--local-only` uses cached model weights only. Caption mismatches interpolate time with null confidence and create review flags. Invalid/zero-length timing intervals fail with an explanation rather than inventing valid sync. Data validation checks finite timestamps, order, overlaps, duration and exact transcript words; it does not listen to the narration.

## Progress

```powershell
python tools/episode.py status episode-slug --stage acquisition --note "Classified assets; waiting for original news screenshot."
```

The tool updates canonical production.json and generates a compact production.md summary from its latest note, decisions, blockers and next action. `--next-action` is optional. The tool accepts legacy string/object notes when a state is explicitly updated; it does not migrate old episodes proactively. Record actual user approvals with their wording in the JSON approvals array; the tool never creates approvals or interprets a stage change as permission. Keep shot-specific decisions in storyboard/analysis, with a pointer in the current note.

## Last three productions

```powershell
python tools/episode.py history --exclude episode-slug
```

The command reads local production-memory records, excludes the current episode and selects up to three highest production sequence numbers. It returns short findings and local evidence pointers. An optional `--query "currency camera"` adds up to three matching findings from older records; keyword matches are retrieval candidates, not preferences. See [memory policy](../production-memory/README.md) for statuses, evidence and agent update responsibilities. Selection is code; identifying actual taste and judging a revision remains the agent's evidence-based work. The command does not scrape chat logs, infer likes, or automatically approve a result.

## Studio frames

Start Studio and use the URL it actually prints. Example for the setup composition:

```powershell
bun run preview:frames --url http://localhost:3000 --id SetupCheck --frames 0,15 --duration 30
```

Output is selected Studio viewport PNGs and check.json under .cache/preview, or `--out episodes/episode-slug/analysis/preview`. No bundle, MP4, or audio export is produced. The helper uses a version-pinned Studio seek/CDP adapter; if Studio changes, it fails and should be updated against the installed version. Missing images fail capture. Inspect actual playback separately for motion/sync. Capture output is not automatically a contact sheet.

## Verification

```powershell
bun run check
python tools/test_episode.py
```

Lint changed episode files explicitly, for example `bunx eslint episodes/episode-slug/implementation`. Do not rerun completed checks without a relevant change. The portability checker checks local authored links, escaping relative code imports, and symlinks; it cannot prove every third-party external URL remains available.

## Ticket execution (new episodes)

Main Agent authors `tickets.json` after pre-production approval, following the [ticket contract](../.agents/skills/dukun-bursa-production/references/ticket-contract.md).

```powershell
python tools/episode.py ticket-check episode-slug
python tools/episode.py ticket-status episode-slug T01 --status in_progress
python tools/episode.py ticket-status episode-slug T01 --status implemented --note "Worker returned code"
python tools/episode.py ticket-status episode-slug T01 --status pending --retry --note "Fix cropped label"
python tools/episode.py ticket-status episode-slug T01 --status needs_review --note "Unresolved issue"
bun run check:episode episode-slug
bun run test:workflow
```

The status lines are individual examples, not a single valid sequence: after a retry returns to pending, resume the existing designer for the same ticket and record its implementation before reviewing it. Use `--evidence analysis/tickets/T01/review.md` (repeatable) and `--note` for findings. `--reopen` with pending and a user-directed revision note resets retry count only for an explicitly reopened scope. The tool validates frame coverage, unique ownership, dependency order, serial state, transitions and retry count; it does not spawn agents or grant approval. `status`, `ticket-status` and `ticket-check` emit compact summaries; full state is still persisted. Use `ticket-check episode-slug --full` only when the entire validated queue is needed, or read specific JSON fields from disk. `nextCandidate` is advisory: assess unresolved dependencies before starting work.

`check:episode` lints the selected implementation and shared primitives and typechecks that scope with the existing TS settings. It intentionally excludes Root's imports of unrelated historical episodes. Check Root registration separately when changed; existing `bun run check` is the repository-wide check.
