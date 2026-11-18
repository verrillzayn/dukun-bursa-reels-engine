---
name: reverse-engineer-video
description: Analyze reference video cuts, candidate image motion, audio onsets and sampled frames to inform a Remotion remake. Use when an existing local breakdown is insufficient or the user requests reference analysis.
---

# Reference video analysis

Read [setup](../../../docs/setup.md) and use this project's `.venv` Python, not an interpreter inside another skill. Bundled scripts require NumPy and FFmpeg. OpenCV improves tracking; Tesseract enables optional OCR. Whisper is optional and may need model downloads.

From the project root, on Windows:

```powershell
.venv/Scripts/python.exe .agents/skills/reverse-engineer-video/scripts/analyze.py research/video-breakdowns/ref-001/source.mp4 -o .cache/reference-study
```

On macOS/Linux replace the interpreter with `.venv/bin/python`.

Check existing local breakdowns first. For a fresh study, sample the relevant time range when possible. Write analysis to a separate output directory and preserve source media. Inspect detected cuts and contact sheets; adjust sensitivity only if actual misses/false positives justify it.

Describe what is visible separately from inferred techniques. Optical flow/RANSAC measures image motion, not an original 3D camera track. A shot label or keyframe candidate is not proof of source technique. Report skipped OCR/transcription. Compare onset/beat hit rates with chance rates and avoid claiming music sync from a weak pulse.

Use [reference.md](reference.md) for script options and method limits. Video comparison/re-encoding requires explicit export approval; still comparison is available without exporting a video. Production decisions and narration timing follow the Dukun Bursa production skill.
