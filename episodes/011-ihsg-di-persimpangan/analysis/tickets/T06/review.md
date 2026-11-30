# T06 review

Owned implementation: `implementation/sequences/T06-Macro.tsx`, named export `T06`. Global range 3240–3781 in `IhsgEpisode11`, local time starts at 108.00 seconds.

## Choreography

- Entry at 108.00s has the medium rupiah note in the foreground, JISDOR title and unobscured 18.375 IDR/USD, dated 27 Nov 2026. This is a cut from the consultation deadline paper.
- The chart arrives at local 1.1–1.9s. Six actual observations appear in date order at local 1.85–4.97s. Calendar spacing preserves the gap between 20 and 23 Nov. No weekend observations are added. Lines connect observations without adding samples. The axis explicitly states IDR/USD and its truncated 18.200–18.400 range.
- Spoken number begins at local 5.5s. The headline enlarges slightly, then attention transfers to the outlined final point at local 7.85s on “berdasarkan JISDOR”.
- At local 9.65–10.65s the note accelerates right and enlarges, the chart travels left, and the PCE paper crosses the note edge. This is a spatial handoff into the inflation phrase at global 118.14s.
- PCE bars extend on one 0–4% scale, 3.8% yoy for October 2026 and 2% Fed target. The supplied Fed artwork overlaps the paper as context, without article styling or claims of documentary evidence.
- At local 13.28s on “yield”, UST 10Y arrives below the paper with a damped vertical settle. Its 4.94% gains slight emphasis through “mendekati lima persen”. Exit holds both PCE comparison and the separate yield region readable through the sequence end, then cuts at frame 3782.

## Actual Studio evidence

`preview-final/contact-sheet.png` combines cropped actual Studio compositions. `preview-final/frame-*.png` retains viewport provenance. `preview-final/check.json` reports no missing images.

| Global frame | Time | Inspected state |
| --- | --- | --- |
| 3240 | 108.00s | Entry note and fully readable number |
| 3405 | 113.50s | All six observations and labeled axis |
| 3525 | 117.50s | Final JISDOR point focus |
| 3545 | 118.17s | Money/paper transition midpoint |
| 3750 | 125.00s | PCE comparison and UST yield exit state |

First-pass `preview/` evidence is superseded and invalid for the revised chart placement. It exposed the note overlapping 18.375; the headline and chart were repositioned, and the affected states were recaptured in `preview-final/`.

## Checks and limits

Scoped ESLint passed after revision. Stills show the number no longer covered by the note, all supplied values present, no invented date samples, and meaningful content above captions. No material remaining defect found in sampled frames. Chart points and bars are generated from supplied data and are edited as grouped data graphics; principal authored objects use Interactive.Div.

No perceptual 1x playback or speech-sync listening was performed by this ticket. These Studio captures establish sampled composition states, not motion-quality or audio-sync approval. No export performed. Suggested next action is the parent’s integrated continuity and 1x review.
