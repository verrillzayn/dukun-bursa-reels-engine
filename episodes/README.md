# Episodes

Create an episode with `python tools/episode.py init <slug>`, then supply its final narration/transcript. The tool creates input, source/derived assets, analysis, implementation and current progress files. Storyboard and creative implementation are authored for that episode after the corresponding approval.

Keep source inputs immutable. Serving uses regular local copies under public/episodes through sync-assets. Episodes must not import another episode's implementation. No production episode or narration is included in this scaffold.

Input always consists of final audio, transcript and material outline/source brief. Keep all three original files under input and bind roles with the intake command. Historical cases are separate under production-memory, so they are not mistaken for active/runnable episodes.
