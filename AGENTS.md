# Dukun Bursa video engine

This is a standalone financial education video workspace, not a website project.

- For asset planning/acquisition, use the definition of **aset** in [GLOSSARY.md](GLOSSARY.md) and account for every visual layer in the storyboard.

- For production or video revision, use [.agents/skills/dukun-bursa-production/SKILL.md](.agents/skills/dukun-bursa-production/SKILL.md) as the single workflow. It routes motion/camera and other techniques by phase; the user need not invoke them separately. For engine development, inspect affected tools/code and relevant development skills.
- Episodes live in `episodes/<slug>/`. Inputs are immutable. The original final narration determines duration and takes precedence over duration limits or timestamps in outlines and other documents. Keep the audio untrimmed at 1x unless the user explicitly requests a change.
- Save each episode's rendered video under `episodes/<slug>/out/`, beside its `input/` folder. Create `out/` when needed and use the folder for the matching episode.
- New production follows analysis → asset planning → acquisition → storyboard. Stop for review, ideally after asset classification/acquisition and no later than storyboard. Explicit implementation instructions allow a representative moving scene in Studio. Continue the full episode after its approval and instructions to continue. **Render/export always needs explicit approval.**
- Trust the user's final material without independent fact checking. Acquisition obtains every visual layer, including authentic articles for highlighting, artwork and textures. Search relevant assets across episodes and seek missing assets independently before requesting help. Record unavailable evidence as `manual_required`; disclose temporary illustration placeholders. Continue ready work within authorization. Never fabricate news or historical data.
- Logo and mascot are fixed identity. Dark and green are the established theme; fonts and secondary accents remain exploratory. Follow [brand](docs/brand.md). Design complete frames with meaningful support, decor, depth and transitions; layouts and camera techniques remain story-specific.
- For composition and revision, use [creative direction](.agents/skills/dukun-bursa-production/references/creative-direction.md): translate actual local reference imagery/motion into a composed video frame and framing journey. Crop, mask, cut out and composite assets as needed, keeping originals intact. Background/support/decor can create atmosphere and depth; each beat retains a clear focus and essential scales/qualifications. Engineering/token economy must not reduce visual ambition or preserve a rejected UI-like layout.
- Prefer chat questions to document review. Resolve routine technical choices independently. Save current progress and decisions so another session can continue.
- Each episode starts with final audio, transcript and material outline under its input folder, with roles recorded in inputs.json. Before new production, read up to three recent local production-memory summaries; only inspect relevant evidence. Update memory after meaningful feedback without treating reported fixes as user approval.
- Preserve user code edits. Keep simple position/color/opacity values easy to find in episode code. Visual code recipes in the production skill are examples, not an executable template library.
- Verify changed behavior and representative frames/transitions proportionately. Reuse valid checks. After two unsuccessful fix/retest cycles, stop and report the remaining issue. No exhaustive frame inspection or repeated full suites.
- Keep all required files inside this root. Use regular files and relative paths, not parent-repository imports, junctions, or machine-specific paths. See [setup](docs/setup.md) and [tools](docs/tools.md).

## Browser Automation

Use `agent-browser` for web automation. Run `agent-browser --help` for all commands.

Core workflow:
1. `agent-browser open <url>` - Navigate to page
2. `agent-browser snapshot -i` - Get interactive elements with refs (@e1, @e2)
3. `agent-browser click @e1` / `fill @e2 "text"` - Interact using refs
4. Re-snapshot after page changes

## Testing & Verification Policy

- **Prioritize delivery over exhaustive testing.** Keep verification proportional to the scope and risk of changes.
- Run only the most relevant tests needed to verify the requested functionality.
- Avoid unnecessary full test suites, repeated tests, and speculative edge-case testing.
- Reuse existing successful test results unless relevant code has changed.
- After **2 unsuccessful fix-and-retest cycles**, stop and report the issue instead of looping indefinitely.
- For visual/UI changes, prefer targeted checks and allow manual verification by the user.
- Stop testing once acceptance criteria are satisfied. Do not pursue perfection or unrelated fixes.
