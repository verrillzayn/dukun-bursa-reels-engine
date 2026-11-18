# Scaffold verification

18 November 2026. Tested on Windows in an independent temporary copy outside the source checkout, without parent node_modules, junctions, source episode imports or the old Python environment.

Passed:

- Fresh `bun install`, resolving 323 packages, and generation of the included bun.lock.
- `bun run check`: scaffold ESLint, TypeScript and local portability/navigation checks.
- Seven mechanical tests covering sample-based WAV duration rounding and source integrity, invalid/overlapping captions, transcript matching, path traversal, regular-copy asset synchronization, interpolated ASR review flags, progress data preserving approval records, three-file intake, and latest-three history selection without inventing likes. The two intake/history tests were added after the initial scaffold verification; all seven pass.
- The history command was exercised against the two bundled episode records. Authored navigation and the newly bundled local evidence links pass the portability checker. No old source checkout is required to read the cases.
- Fresh `bun run setup:python`, followed by imports of faster_whisper, NumPy and OpenCV from the new .venv. Both transcription and reference-analysis CLI help loaded.
- Studio started on a separate local port with the bundled SetupCheck composition. The preview tool captured frames 0 and 15, with no missing images. Frame 15 was visually inspected: the bundled white logo appears on the dark canvas in Studio.
- New production and adapted reference-analysis SKILL.md passed the skill frontmatter validator. Seven entry points are bundled; technical references are loaded on demand.

Limits: no full narration transcription/model download test, new reference analysis run, Linux/macOS installation, production episode, full motion/audio-sync review, or video render/export. System-font metrics and Python wheels can differ across machines. The preview helper uses a version-pinned Studio adapter; update it deliberately when upgrading Remotion. Bundled third-party study material's redistribution rights were not independently established.
