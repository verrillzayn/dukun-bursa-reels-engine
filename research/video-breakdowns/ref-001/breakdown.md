# Video Reference — Reverse Engineering Report

**Source**: a3c88584df0f8c20a22c767c768c2b49_720w.mp4 — 720 × 1280, 30 fps, 34.63s

> **Method note:** independent local implementation inspired by the published skill, not a run of its original GitHub scripts. Timecodes are candidate visual scene boundaries verified against sampled frames; some are graphic transitions. No Whisper speech transcript or reliable camera path.

## Summary

- 8 editorial segments and 7 major visual boundaries: 4.37s, 6.43s, 8.33s, 11.43s, 13.47s, 15.37s, 18.30s.
- Average major-segment length: 4.33s; note the long final speaker scene, so this is **not** the average micro-caption edit duration.
- Structure: kinetic typographic hook → statement typography → talking head → chain/document metaphor → talking head → chart/scale payoff → talking head.
- Core visual palette: near-black, emerald green, subdued gray, white. Editorial serif headlines; narrow white centered word captions.

## Timing / Beat map

| Scene | In–out | Duration | Visual mechanics | Asset type |
|---|---|---:|---|---|
| 1 | 0.00–4.37s | 4.37s | Headline “Difficulty”, blurred-to-sharp reveal, large serif display, emerald glow, oversized translucent background words, floating green crosses. | Text & graphic animation |
| 2 | 4.37–6.43s | 2.07s | Text switches to “and I’ve looked / to see it”, green emphasized words, small UI outline and cursor triangle; large green plus sweeps edge. | Text animation & UI composition |
| 3 | 6.43–8.33s | 1.90s | Full-height central speaker, dark curtains, vertical practical lights, plaid shirt; centered white condensed word captions. | Live-action footage + caption overlay |
| 4 | 8.33–11.43s | 3.10s | Angled metallic chains crossing over a paper document, green crosses, title “Don’t Change your Business”; subtle animation. | Compositing & typography |
| 5 | 11.43–13.47s | 2.03s | Return to speaker; centered white word-by-word captions, small subject gestures. | Live-action footage + caption overlay |
| 6 | 13.47–15.37s | 1.90s | Dark pause/sweep transitions to “All businesses are SCALABLE”; glowing green upward line graph and floating plus. | Infographic animation |
| 7 | 15.37–18.30s | 2.93s | Large luminous “SCALE” display title with green sparkles and translucent question marks; oversized green crosses. | Kinetic type & graphic animation |
| 8 | 18.30–34.63s | 16.33s | Speaker remains in same portrait setup with changing individual-word captions; visible gestures; no verified whole-frame scene change. | Live-action footage + timed captions |

## Audio analysis (estimated)

- Audio starts near 0.04s; 150 spectral-flux onset candidates detected.
- 14.3% of major candidate boundaries within 50ms of an estimated onset; approximate random-hit baseline **35.2%**. This is **not proof** that edits are synced to music because speech also creates onsets.
- Music tempo not reported: periodic beat stability not verified. Whisper transcription unavailable.

## Hook (0–2 seconds)

- First image: dark canvas and blurred luminous green word “Difficulty”, quickly resolving to a sophisticated editorial title card.
- Mechanism: blur/focus and scale movement plus extremely strong emerald/black contrast; the large background type and geometric crosses add perceived depth.
- No major scene boundary within 2 seconds; kinetic element changes, not rapid cutting, generate the engagement.

## Remake plan

1. Use 9:16 canvas, 720×1280 at 30 fps; charcoal background, bright emerald, light neutral white.
2. Build typography as editable layers: large green high-contrast serif headline; faint oversized background words; small supporting text.
3. Animate title reveal with blur decrease, subtle scale/position keyframes, and moving cropped plus icons; retain negative space.
4. Assemble graphic cards and talking head in the scene order above; switch at candidate times only after frame-level confirmation.
5. Build chains/document as a layered composite (photoreal render or licensed cutouts), not a single flat infographic.
6. Add line-graph draw-on, shimmering text glow and bright flare at SCALE payoff; avoid constant motion without hierarchy.
7. Create precisely timed center white word captions for speaker passages. Actual word timings require ASR or manual transcription.
8. Compare renders frame-by-frame at the scene boundaries; the original skill’s compare.py can do this when available.

## Files

- `contact_sheet.jpg` — one representative frame per editorial segment
- `shots_detail.jpg` — entering, mid, exiting examples per segment
- `timeline.png` — sections, waveform, estimated onsets, scene boundaries
- `breakdown.json` — structured breakdown and algorithm limitations

## Limitations

- The original GitHub scripts could be inspected publicly, but their files could not be downloaded into this sandbox; no claim that the exact original pipeline ran.
- Tesseract is installed, but bulk OCR was not needed. Text observations were read from sampled frames; not a comprehensive text-timing scan.
- Whisper speech-to-text not installed; no dialogue transcript.
- Camera motion estimates are qualitative, not measurements of camera pan, zoom, roll or 3D parallax.
- Captions that change word-by-word do not imply a camera cut. The 18.3–34.63s section is grouped as a stable visual setup.
