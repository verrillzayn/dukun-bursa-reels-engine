# Opening redesign, 22 November 2026

Studio: http://localhost:3000/BiRateRedesign. Separate comparison composition; existing episode implementation preserved.

User authorized redesign from scratch to approximately 13.20 seconds, with existing logo, dark surfaces, original voiceover and background sound. New installed motion skills take precedence over older density/decor preferences. Terminal is optional and was omitted because the finance story has no CLI action.

## Scope and timing

Opening visuals occupy frames 0–428 at 30fps, through the existing sentence boundary around 14.29 seconds. This avoids ending the preview mid numerical phrase. The final camera destination and marker actions finish before 13.2 seconds and hold. Full composition remains 4062 frames so the original 135.38-second narration remains untrimmed at 1x. Visuals after the opening are intentionally outside this comparison's scope.

The source WAV is unchanged. Music reuses the actual existing code gain 0.025, rather than the stale 0.015 value in previous production notes. Existing latch, two soft whooshes and two highlighter sounds are retimed to the redesigned actions. No new audio assets or narration.

## Beat map

| Time | Action and attention |
| --- | --- |
| 0–2.55 | Tight Rp symbol. Protective perimeter completes before its confirmation mark; hold. |
| 2.55–3.35 | Shared camera follows the spoken pivot to stock exposure. |
| 3.35–5.15 | Hold; uncertainty appears, then the exposed support gives way on the risk phrase. This is a labelled conceptual illustration, not a price chart. |
| 5.15–6.15 | Narration pause carries the downward camera move to the factual comparison; departed concepts fade before the destination. |
| 6.15–9.48 | BI rate is dominant. Marker begins at 8.56 after camera arrival. IHSG is subdued until its cue. |
| 9.48–10.22 | Camera lowers to include IHSG; market source gains emphasis during the handoff. |
| 11.55–12.12 | Physical marker behind the market excerpt; no causal arrow from the BI rate. |
| 12.12–14.29 | Stable hold through the numerical phrase and sentence end. |

## Sources and reference

Reuse locally acquired BI release and Bloomberg Technoz source texts. The displayed excerpts are attributed editorial extracts, not fabricated screenshots or trading UI. The existing transcript and caption candidates are retained, including their unresolved alignment uncertainty.

Motion research, source limits and reference observations are under [.promptible](.promptible/research-brief.md). The gate printed BUILD AUTHORIZED after validating the reference video/contact-sheet hashes. Actual pipeline video, article-highlight video and the pipeline contact sheet were inspected. Three-to-five prior approved renders do not exist locally; prior episode evidence includes scoped feedback without final render approval. User's explicit fresh aesthetic direction supersedes old style constraints.

## Verification and status

TypeScript and targeted ESLint pass. Studio frame captures verify initial and final marker states, focal destinations, stock risk state and end hold. Image loading passed. Browser playback ran at approximately 30fps with no reported page errors; this is a technical playback check, not a claim of perceptual audio balance or word-perfect synchronization.

An independent visual critic inspected actual screenshots and requested removal of cropped departing concepts and reduction of early IHSG emphasis. Both were corrected. The critic inspected fresh frames 240 and 265 and passed the result for Studio review. This does not claim subjective user approval or MP4 delivery approval.

No MP4 was rendered or exported. The skill's MP4 candidate/probe/independent critic delivery gate is pending explicit export authorization; Studio review is the current deliverable. Two filter-based reference contact-sheet extraction attempts failed; reference inspection used actual browser video frames instead. No further filter retries.
