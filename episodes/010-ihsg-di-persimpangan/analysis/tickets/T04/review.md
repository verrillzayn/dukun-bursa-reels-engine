# T04 implementation and self-review

Owned code: `implementation/sequences/T04-Rebalance.tsx`. Global frames 1963–2960, local 0–997, 30 fps. No narration, shared state, Root, timeline, or export edits.

Choreography follows one holding through a connected world. Calendar arrives in 22 frames, the close stamp appears at local 88–110 and implementation underline completes at 215. The 30 November leaf departs only after local 268, revealing 1 December. The calendar reduces, then clears the index heading. BRPT leaves Standard at 307–351 and rests above both index regions. BRMS arcs into Small Cap at 393–437. Seven Small Cap exits resolve as two rows at 474 and 496. At 550–608 the camera follows the same BRPT object down to the fund sheet. Holdings leave only after arrival. A separate Small Cap buying direction for BRMS appears at 674–693. The fund paper moves upward and becomes the Ajaib estimate; Rp700 M, Rp280 M and Rp980 M reveal in that order without fictional count-up values.

Reference inspected: actual `research/visual-references/dukun-bursa-reels/frames/ref-004.jpg`, for paper overlap, crop, depth and strong foreground hierarchy. Episode 8 Mechanism read for causal benchmark-to-fund transfer only. No runtime import from that episode.

Actual integrated Studio evidence supplied by Main: `studio/frame-1963.png`, `frame-2150.png`, `frame-2268.png`, `frame-2398.png`, `frame-2480.png`, `frame-2575.png`, `frame-2645.png`, `frame-2748.png`, `frame-2910.png`, `frame-2960.png`. Initial inspection identified four material defects: BRPT landed inside Small Cap, removal labels wrapped, the fund paper covered BRPT, and the mini calendar collided with the heading. All four were corrected in the owned file.

Corrected actual states inspected: `studio-fixed/frame-2310.png`, `frame-2480.png`, `frame-2575.png`, `frame-2645.png`. BRPT is outside both regions, BRMS alone occupies Small Cap, seven exits form two readable rows, and BRPT visibly arrives over the fund paper. Estimate attribution, potential-versus-realized qualification and separate BRMS Small Cap direction remain visible in the final estimate state. Logo and captions remain clear. No additional material defect found in these sampled states.

Entry: dark after T03, calendar's top edge peeks into the lower visible region and enters immediately. Exit: estimate sheet pulls slightly left and fades over local 984–998, yielding dark space for the separate consultation horizon. At local 997 a faint residual sheet is visible; ticket boundary removes it.

Validation: `bun node_modules/eslint/bin/eslint.js episodes/010-ihsg-di-persimpangan/implementation/sequences/T04-Rebalance.tsx` passes. The broad compiler check reported the existing unrelated episode 006 TextAlign error; it reported no T04 diagnostic. Main owns final scoped typecheck.

Limitations: sampled stills only, no continuous 1x narration playback or perceptual synchronization claim. The calendar's full-size 1 December reading interval and continuous holding transfer should receive attention during playback. Labels and paper graphics are editorial diagrams, not factual source screenshots. No missing artwork placeholder required. Independent critic review and cross-ticket continuity remain Main's next action.
