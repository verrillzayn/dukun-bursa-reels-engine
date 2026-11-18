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

Intake writes inputs.json, validates three distinct files inside input, and does not alter them. The agent reads the transcript and outline to understand the story, facts and sources; intake does not creatively interpret them. The outline's duration suggestions do not override actual narration.

You may simply place the files and ask the production agent to start that episode. It can run these commands and ask grouped questions when something is missing; you do not have to execute each command yourself. A practical prompt is: "Use Dukun Bursa Production for episode-slug. The three files are in its input folder. Read the last three production records, analyze the material, classify/acquire assets, then stop for our chat review before implementation."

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

The tool updates current production.json and its production.md summary. Record actual user approvals with their wording in the JSON approvals array; the tool never creates approvals or interprets a stage change as permission. Keep shot-specific decisions in storyboard/analysis, with a pointer in the current note.

## Last three productions

```powershell
python tools/episode.py history --exclude episode-slug
```

The command reads local production-memory records, excludes the current episode and selects up to three highest production sequence numbers. It returns short findings and local evidence pointers. Two seeded episode 1/2 records are included; there is no fabricated third entry. See [memory policy](../production-memory/README.md) for statuses, evidence and agent update responsibilities. Selection is code; identifying actual taste and judging a revision remains the agent's evidence-based work. The command does not scrape chat logs, infer likes, or automatically approve a result.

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
