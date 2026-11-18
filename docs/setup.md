# Setup and portability

Open this folder as its own workspace. Install Bun and Node meeting package.json's engines, then `bun install`. Versions are pinned to the known project baseline, not automatically upgraded. The lockfile travels with this folder. Run `bun run dev` to open Studio.

## Python

Core episode tools use Python 3.11+ standard library and PCM WAV input. `python tools/episode.py --help` lists commands. If your Python command is different, invoke it directly. `bun run setup:python` discovers Python or uses the `PYTHON` environment variable, creates `.venv` locally, and installs pinned direct requirements. On Windows use `.venv/Scripts/python.exe`; on macOS/Linux use `.venv/bin/python` for ASR and analysis.

ASR defaults to faster-whisper base on CPU int8. First use downloads model weights through the library's normal cache; `--local-only` forbids download. Do not copy a previous machine's virtual environment or assume cached weights. The requirements file pins direct packages, not every transitive platform wheel. If installation fails, report the actual package/platform error rather than repeatedly changing the environment.

## Optional system tools

- FFmpeg for reference-video analysis and non-WAV media inspection/conversion when explicitly needed. Install it independently and put it on PATH or set `FFMPEG` to the executable.
- Poppler `pdftoppm`/`pdftotext` for PDF evidence raster/text extraction.
- Tesseract on PATH, or set `TESSERACT`, for optional OCR in reference analysis.

These binaries are not bundled or hardcoded to a machine path. WAV inspection, caption structure checks, progress and serving do not require FFmpeg. Studio captures use the version-pinned Remotion renderer browser; its first use may download Chrome Headless Shell.

## Assets and episodes

Authoritative files live in `episodes/<slug>/input` and `assets/source`; derivatives live in `assets/derived`. `sync-assets` makes regular local copies under `public/episodes/<slug>`, which Studio serves through `staticFile('episodes/<slug>/...')`. Run it after adding/changing assets. It skips identical content and does not delete stale files or originals. The generated serving copies can be rebuilt after a clone. No symlinks/junctions or parent-checkout paths are needed.

Copy the entire scaffold, including hidden `.agents` and the bundled `research`/`public/brand` files. No `.git` directory is required. Create a new Git repository yourself when ready; this scaffold does not initialize or link a remote.
