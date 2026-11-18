# Dukun Bursa engine

Copy this whole folder, including `.agents`, to your chosen location. Open that folder as the project root. It needs no files or running services from its source repository. This package contains no Git history, existing episodes, node_modules, Python environment, or symlinks.

## Start

Install Bun and a Node.js version supported by package.json, then run:

```powershell
bun install
bun run doctor
bun run dev
```

Studio initially contains only `SetupCheck`, a static logo for testing setup. It is not an episode or visual template. No video export happens during setup.

For episode tools, install Python 3.11 or newer. For local ASR and reference analysis:

```powershell
bun run setup:python
```

This creates this project's own `.venv` and installs pinned Python requirements. Model weights are downloaded separately on first transcription. FFmpeg, Poppler and Tesseract are optional system dependencies for the tasks described in [setup](docs/setup.md).

Use [AGENTS.md](AGENTS.md) with your agent. Production workflow and visual examples are in [.agents/skills/dukun-bursa-production](.agents/skills/dukun-bursa-production/SKILL.md). The seven installed skills are listed in [skills](docs/skills.md).

Every episode starts with three original files in its input folder: audio, transcript and material outline/source brief. The [intake commands and example agent prompt](docs/tools.md) show the workflow. [Production memory](production-memory/README.md) carries local episode 1/2 revision cases and selects up to three recent productions for context, without requiring the old repository.

See [tools](docs/tools.md) for creating episodes, inspecting WAV/assets, checking captions, serving media, saving progress, and capturing selected Studio frames. [Brand](docs/brand.md), [reference index](research/index.md), and [provenance](docs/provenance.md) are included locally.

`bun run check` checks code and portability; `bun run test` runs mechanical-tool tests via Python. Installation needs network access to package registries. See [verification](docs/verification.md) for what was actually tested.
