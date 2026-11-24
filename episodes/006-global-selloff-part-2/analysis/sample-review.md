# Studio sample, shots 10-13

## Scope and authorization

User requested storyboard, then authorized the proposed leverage-to-margin-call sample with "gas bro" and reminded the agent to use relevant skills. Authorization covers this sample, not the entire episode or video export. Production, Remotion create/markup/interactivity/captions, ponytail, and motion/camera guidance were consulted. Existing storyboard supplies portrait format and dark surface choice.

## Preview

- Composition: `GlobalSelloffPart2Sample`, 1080x1920, 30 fps, 4417 frames.
- Studio: http://localhost:3000/GlobalSelloffPart2Sample
- Sample starts at 69 seconds, frame 2070. Ends at 96.2 seconds, frame 2886. Review slates occupy the other sections while the complete original narration plays at 1x.
- Source: [LeverageSample.tsx](../implementation/LeverageSample.tsx). Colors, positions, seconds and camera destinations are local. Independent authored groups use Interactive layers; internal SVG arithmetic is programmatic.
- Caption words are supplied-transcript text imported from [sample-captions.json](sample-captions.json). They are maintained through JSON/source rather than inline Studio Caption-editor controls.

## What was built

One connected accounting world. Equity enters first, debt joins, and the total investment appears. Asset value falls from 30 to 27 while the debt obligation stays 20. Residual equity falls from 10 to 7; its original extent remains visible for the 30% loss comparison. That same green block travels into a conditional collateral illustration. The requirement has no invented numerical threshold. A collateral request and the name margin call complete the sequence.

## Timing and limitations

Local ASR completed and saved raw words, but full-transcript matching stopped on an unmeasured opening mismatch. That failed result was not presented as valid full captions. A separate match of the sample interval produced 45 caption words and 33 review flags, including digit-to-spoken-number replacements and wording mismatches. See [review flags](sample-caption-review.json). Transcript wording is preserved; suspected additions or differences in audio have not been independently confirmed by listening.

Sample anchors follow raw ASR: Bayangin 69.44, modal 70.62, debt 72.22, total 73.94, asset decline 77.22, after debt 81.02, seven million 83.66, loss payoff 86.22-87.98, collateral condition 89.06-91.60, broker request 92.18-93.76, margin call 94.72-95.92. Treat as timing candidates. Word-level audible synchronization is still unverified.

## Targeted checks

- TypeScript and ESLint on the changed episode file and root passed, including after corrections. Editor diagnostics reported no errors.
- Six initial Studio frames captured at 72, 76, 81, 88, 93.5 and 95.67 seconds. Loaded images succeeded.
- Initial close camera on the payoff clipped the accounting context. Revised destination preserves the full debt/asset diagram and avoids the logo. Equity label reduced to fit its seven-million block.
- Six targeted revised captures examined the payoff and collateral handoff. A transient overlapping collateral label was delayed until the traveling block arrived; two final handoff captures were taken. No repeated full suite or video render.
- Browser playback was exercised across the sample handoff; this does not establish subjective motion approval or audible speech sync. Studio left paused at the sample start.
- [Revised contact sheet](sample-revised/contact-sheet.jpg), [final handoff frames](sample-handoff-final/check.json). Frames during camera travel naturally crop the outgoing diagram; settled reading destinations retain the essential values.
- Motion-graphics build gate passed for the fifteen-second arithmetic beat. Render/delivery gate was not run because this is a Studio preview and video export was not requested. No MP4 was made.

## Next action

User reviews sample clarity, diagram motion and camera handoff. Correct the sample if requested. Full episode requires sample approval and instructions to continue. Before full production, resolve flagged caption timing against actual speech. No final approval is inferred from checks.
