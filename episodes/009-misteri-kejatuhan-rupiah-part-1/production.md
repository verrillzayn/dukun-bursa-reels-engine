# Episode 009 production

Current stage: full redesign preview, awaiting user review. Open [RupiahPart1Redesign](http://localhost:3000/RupiahPart1Redesign). The previous [RupiahPart1](http://localhost:3000/RupiahPart1) remains available for comparison.

Original audio stays intact at 1x: 156.52s, 4,696 frames at 30fps, 1080x1920. All four input hashes match. No export.

## Authorization and current direction

User previously approved storyboard/direct full implementation without a sample. After rejecting the old composition/motion and requesting skill corrections, user instructed: "Sekarang, tolong implementasi redesign-nya." This authorizes full redesign implementation for this episode, not export or final approval.

The previous design was explicitly rejected as website-like, uniformly slow and plain. Its review passes and Studio-state recovery are historical technical evidence, not visual approval. The redesigned composition has new editorial staging across all narration, with processed source crops, layered cutout imagery, a transaction camera journey and distinct motion profiles. Original implementation files were preserved.

## Current evidence

- [Reference-to-design treatment](analysis/redesign/treatment.md)
- [Implementation review and limits](analysis/redesign/review.md)
- [Representative overview](analysis/redesign/redesign-overview.jpg)
- [Source crop processing](assets/derived/redesign/processing.json)

Targeted ESLint, episode TypeScript, helper checks, editor diagnostics and portability pass. Representative full-story frames and corrected destinations were inspected. Three short technical playback passages completed on the same port 3000 URL. Full perceptual motion/sync and 143 retained ASR review flags remain unresolved. Current aesthetic approval is unknown.

Next: user reviews the new full composition. Keep the actual running URL and composition ID consistent. Export still requires explicit approval. Structured history and actual scoped approvals remain in production.json.

Frame 1454–1513 revision: the moving banknote and fixed Rp18.500 conversion label crossed over each other, then overlapped the dollar result. Their exits now finish before the dollar result appears. Studio captures at frames 1475, 1490 and 1503 show the handoff without text collisions; perceptual playback and speech sync remain unreviewed.

Timing follow-up: user clarified that the Rp18.500 conversion frame should already be established at 00:46.18 (frame 1398). Investor gain now exits during the preceding 15 frames, the conversion frame holds through the narrated exchange rate, and the camera journey starts near "ditukar kembali" at 00:50.58. Studio frames 1398, 1513 and 1560 confirm the retimed states without text collisions; perceptual playback remains unreviewed.

Fed/PCE focus revision: user found the Fed cutout too prominent behind the bar chart around 01:05. The cutout now fades from 0.45 to 0.12 opacity and blurs to 6px as the bar rises. Studio frames 1950 and 2040 confirm the opening cutout remains visible and the finished chart takes focus; user approval of this revision is pending.

Corporate-obligation connector revision: user found the connectors insufficient at frame 3087 (01:42.27). The IMPOR, UTANG and KEWAJIBAN BISNIS paths now converge into one stem touching USD. Studio frames 3050, 3087 and 3105 confirm the three labels feed a common destination; user approval of this revision is pending.

Follow-up feedback: user still found that connector treatment wrong. Replaced the three long converging loops with one continuous main route from IMPOR to USD and shorter branches joining it from UTANG and KEWAJIBAN BISNIS. Studio frames 3050 and 3087 show the revised route; this is an unapproved revision and moving playback has not been judged.

User then requested "balik lagi aja deh ke awal" for the connector scene. Restored the original three connector paths and timings in NewCorporate. Both connector revision attempts above are historical and no longer active; the Fed/PCE focus change remains.

User clarified the intended connector geometry: align IMPOR, UTANG and KEWAJIBAN BISNIS on the left, with straight branches running right into one vertical spine above USD, like a reversed F. Implemented this layout in NewCorporate. Studio frames 3050, 3087 and 3105 show the staged branches and aligned labels; this specific treatment awaits user review.
