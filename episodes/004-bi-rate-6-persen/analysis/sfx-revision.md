# Transition and highlight SFX

19 November 2026. User requests simple transition whooshes, SFX for the MSCI highlight, and selected additional element sounds. No render/export authorization.

[Studio](http://localhost:3000/BiRateReview). [New cue placements](sfx-cues.json). All sounds come from the bundled Wyzowl SFX Kit, CC0; no download or generated audio needed.

Eleven soft whooshes start at 2.97, 5.54, 14.42, 26.70, 42.37, 48.20, 64.47, 81.37, 86.22, 109.72, 120.72 seconds. Starts account for the kit's 0.229-second peak so the sweep meets the main movement. Gains 0.25-0.30, using the soft variant rather than hard impacts.

MSCI uses writing-highlighter at 46.35 and 47.02 seconds, matching each visual stroke's start to the nearest frame. Rate 0.85, within the kit's supported range, produces approximately 0.448 seconds per sound. Gains 0.55 and 0.50. The sound covers the main gesture and decays before the visual hold; it is not artificially stretched to the entire highlight animation.

Two additional accents: paper-touch at the contract settle, 65.29 seconds, gain 0.14; data-number-land at 104.29, gain 0.14, for the credit figure's visual arrival. The five earlier tactile cues remain. No music, repeated keyboard sounds, or sound on each caption word.

Original final narration remains untrimmed, unchanged hash, volume 1 and playbackRate 1, covering 135.38 seconds / 4062 frames. Only highlight sound effects use a different rate.

## Checks and remaining playback issue

TypeScript, targeted ESLint, portability and editor diagnostics passed. Fifteen new cue paths and hashes were checked against the local kit catalogue, along with source duration/rate, slot duration and composition bounds. One paper-touch slot was initially too short and corrected to 0.32 seconds; the repeated check passed. No audio mix or video was exported for testing.

The browser used for verification reported `PipelineStatus::PIPELINE_ERROR_READ: FFmpegDemuxer: data source error` for the original narration. Server byte-range requests at the start and inside the file returned valid 206 responses, and the input hash is unchanged. Reopening Studio and then starting a fresh isolated browser did not clear the error. After these two attempts, stopped further playback troubleshooting per project policy.

The media clock moved through the highlight region, but this does not prove audible playback or a successful listening audit. Final perceived SFX/narration balance remains unverified. The user should review the highlights around 46-48 seconds and the main transitions in their Studio tab; the browser read error is recorded as an unresolved verification issue rather than a confirmed issue in every client.

No final result approval or render/export.
