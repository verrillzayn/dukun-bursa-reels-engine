# Narration and captions

The user's audio is normally final. Do not cut, speed up, replace or re-encode it to fit the brief. WAV metadata determines the composition length, rounded up to cover the final sample. Precise shot timing follows measured word timing.

Use the local ASR tool documented in [tools](../../../../docs/tools.md). Its output follows the Caption JSON contract: text, startMs, endMs, timestampMs and confidence. The supplied transcript is authoritative for wording. ASR matching and interpolation estimate timing; they are not phonetic forced alignment or proof of correct synchronization.

Retain raw ASR and review flags. Inspect uncertain names, numbers, low-confidence words, mismatch/interpolated spans and conspicuous early/late captions. A valid monotonic array only proves structural validity. Correct selected timestamps against the audio; reuse the result on visual-only revisions.

Highlight the spoken word by default, as in the brand guide. Group phrases for readable pages and keep captions clear of the hero, evidence, metadata and platform UI areas. Choose location after considering camera travel and outgoing/incoming shots. There is no universally mandatory caption y-coordinate.
