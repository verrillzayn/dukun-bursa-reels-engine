# Production workflow development

Status: first implementation on branch `dev/production-workflow-optimization`, following the user's approval after the grilling interview. This supersedes the earlier proposal; the [retro](retro-2026-11-27.md) remains historical diagnosis. Active agent instructions live in [production](../.agents/skills/dukun-bursa-production/SKILL.md), not this development record.

## Approved decisions

- Visual quality takes priority. Reduce avoidable repeated work; do not promise a token-saving percentage without measurements.
- One production invocation routes other techniques. Adapt/merge the useful parts of motion graphics and cinematic camera freely after examining them.
- Trust the user's final material without fact checking again. Acquisition obtains all visual layers, including articles for highlighting, objects, icons, textures and decor.
- Search local assets across episodes and acquire missing artwork independently with agent-browser before asking the user. Decide native versus external artwork by visual quality and complexity. Deliver the visual asset list before coding.
- Placeholders may support preview with their status disclosed. Approval of implemented motion/layout does not approve unfinished artwork. Missing factual sources are never replaced with invented evidence.
- Keep original logo/mascot and the dark/green direction. Fonts and secondary accents remain exploratory. Layouts, objects, camera, materials and transitions follow the story.
- Experiment with storyboards that answer purpose, selected assets, evolving actions and handoffs rather than prescribing repeated shots. Give difficult passages more detail.
- Review direction/assets/storyboard before implementation, then a moving sample before the full episode. Review primarily through concise chat and relevant previews. Preserve existing scoped permissions; export needs explicit instruction.
- First development changes workflow/skills and conflicting gates. A collection system, reusable background presets, intake/logo automation and old episode revisions are deferred.

## Changes and reasoning

| Area | Adaptation |
|---|---|
| Production | Six internal phases with completion criteria, one review/approval workflow and concise resume state |
| Acquisition | Whole-frame asset planning, cross-episode search, independent acquisition, native/external decisions and disclosed placeholders |
| Storyboard | Episode-specific explanation and concrete changing actions, with detail proportional to difficulty |
| Motion graphics | Retained meaningful objects, causal choreography, hierarchy and depth; removed second research/intake/critic/export workflow |
| Cinematic camera | Retained the shared-coordinate rig and attention handoffs; removed render quotas, warm-light fallback and mandatory shot sequence |
| Article highlights | Retained real-source fidelity, layered marker, coordinate alignment and mobile readability; removed fixed typography and separate delivery flow |
| Terminal inserts | Retained authentic commands, readable surfaces and meaningful timing; removed forced glyphs, repeated fake install structures and independent export steps |
| Legacy gate | Retired with a nonzero migration message and no writes. It cannot issue build or delivery authorization. Existing historical manifests remain untouched |
| Brand and routing | Dark/green identity and exploratory fonts/accents documented; one entry point with conditional technique reads |

The gate's old asset integrity checks were coupled to fixed reference hashes, brief lengths, score thresholds and required candidate exports. Retirement does not claim those checks were reimplemented. Acquisition still requires suitable authentic local assets, provenance and SVG inspection; existing mechanical tools remain available. A dedicated automated asset validator is not part of this phase.

## Verification and remaining work

Completed checks on 27 November 2026:

- The five revised skill entry points pass the skill frontmatter validator.
- The repository portability checker and focused local-link check pass.
- All five legacy gate commands exit with a migration message, produce no authorization output and preserve an existing manifest byte-for-byte in an isolated temporary directory.
- Gate JavaScript syntax and editor diagnostics pass. Git whitespace checks pass.
- Reviewed the intake, placeholder, sample/full continuation, revision and export permission paths for consistency with the approved interview decisions.

No episode code or input was changed. No video render or broad episode suite was run for these instruction edits. The existing user edit to the ignore file was preserved.

Production behavior still needs a real, authorized episode/sample trial. Inspect whether the agent acquires visual assets broadly, avoids repeated research, explains its native/artwork decisions, and carries motion throughout narration. Compare rework and token usage only when actual measurements exist. No existing episode is migrated just to test the new instructions.

## Follow-up subtraction audit

Removed four remaining redundant/obsolete files: the optional critic instructions and score template, the rejected-pattern checklist, and the duplicate product acquisition guide. Product-surface fidelity now lives with asset planning. Creative direction owns composition principles, motion graphics owns choreography, storyboard owns episode design questions, and verification owns review procedure.

Shortened creative direction and the production entry point, removed inherited numeric world-size/travel defaults from the camera guide, and removed a stale unidentified-episode approval statement from the camera cookbook. Kept the cookbook, technical recipes and media examples as optional technique resources, with conditional links. Kept the retired gate stub to give historical callers an explicit migration failure rather than silently authorize work.

Revalidated all five skill entry points, their local reference links, repository portability and whitespace after pruning. Searches of active skills/docs/tools found no remaining references to the four deleted files. No episode behavior or video output was tested in this audit.

## Creative correction after episode 9 rejection

The user explicitly rejected episode 9 as website-like, uniform/sluggish and visually plain, then authorized reworking skills and agent instructions. This feedback supersedes any assumption that shorter instructions or technical checks established creative success.

Replaced vague design guidance with reference-to-design work in the existing storyboard: inspect the relevant imagery/passage, identify visible composition/motion relationships, and state the adopted treatment and adaptation. Reviewed static references 004–006 and sampled the first five seconds of videos 001–002; existing breakdowns remain the source of study context. Sampled frames do not establish exact original easing.

Asset planning now covers actual crop/mask/cutout/composite treatment and viewed derivatives when needed, retaining originals and factual source fidelity. Creative direction explains full-frame scale, overlap, focus, supporting decor and material. Motion graphics separates timing profiles by action instead of relying on one universal curve. Camera planning chooses a framing journey before implementation. Article inserts participate in that composition rather than defaulting to a small centered card.

Corrected local ponytail guidance so engineering economy cannot lower visual ambition or preserve rejected layout. Removed its legacy argument-hint frontmatter field, which the current skill validator rejects; level selection instructions remain in the body. Verification now requires checking the delivered Studio URL and distinguishes visual/motion judgment from file checks or technical playback.

Manual workflow walkthroughs cover a new episode, a rejection of overall visual language, and user-directed full implementation without a sample. They require reference-based visual decisions and actual verification within the authorized scope, without adding another approval gate. These are instruction reviews, not empirical proof of future agent behavior. No episode code or runtime was changed in this correction; the redesigned visual result still needs a real production trial.
