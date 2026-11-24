# Gold, voice cues, paper and Wangsit revision

Studio: http://localhost:3000/GlobalSelloffReview

## User feedback and scope

User liked the opening motion and IMF highlight treatment, while requesting cleaner settled placement, supplied gold artwork, rupiah foreground decor, voice-cued market rows, removal of the blink Treasury scene, paper texture and visible light/dark transitions, plus a centered Wangsit parallax treatment. These scoped likes are not final episode approval.

## Implemented

- Replaced all generated gold shapes with the supplied gold-3.svg through the shared MarketObject component. Original4000x2000 source is preserved. Its visible gold stack was offset right with large empty padding; the derivative changes root canvas to viewBox2450 520 1370 1080 and keeps illustration paths unchanged. Gold fits without stretching. The main gold data shot was resized and separated from its label/value.
- Replaced the duplicate foreground stock illustration in the hook with the supplied episode3 rupiah illustration. Artwork/watermark retained. The bill is a dim cropped decoration, not a cash-total claim.
- Preserved early hook motion. The settled three assets now occupy a clear upper band; the hero statement/question occupies its own lower reading area. The long down arrow exits before it can cut through the settled composition.
- Return-market rows are unrotated, equally aligned and reveal object/text together from the existing word timings: shares83.52, gold84.66, Bitcoin85.10seconds. No money-flow links or redundant lower explanatory line.
- Deleted the standalone short Treasury stage. The actual source insert supplies the Treasury context with a readable hold instead of a blink interstitial.
- IMF paper enters upward91.60-92.26, holds, then exits upward97.68-98.43 to reveal the Cash chapter. The paper has its own warm surface, neutral contact shadow, mild perspective/rotation, fiber and crease textures reused from episode4. The physical marker remains behind the authentic excerpt. Morning timestamp and non-close qualification stay visible.
- The logo variant follows the moving paper boundary at the logo position to preserve transition contrast.
- One mascot element appears dim and partially cropped on the right before Wangsit. Cash text exits1280px while the mascot moves550px toward center, restores opacity and sharpness. Wangsit title reveals from its104.52-second cue and is centered above the supplied character. No separate leaking mascot remains in the following camera world.

## Verification

TypeScript, targeted ESLint and portability pass. Representative Studio captures include before/after voice cues, the opening settle, gold data shot, paper entry/no-marker/mid-marker/hold/exit and Cash-to-Wangsit parallax. Independent visual review passed; its two polish observations, gold-label overlap and transitional logo contrast, were corrected and recaptured. Source gold copy hash matches the supplied original. Provenance records local sources and derivative framing.

No video rendered/exported. Original narration is untrimmed at1x. Precise audible synchronization remains unverified because of the existing automation-browser WAV read issue. Cue timing is driven by the previously aligned transcript; still captures do not prove playback smoothness. No additional assets or placeholders are required.
