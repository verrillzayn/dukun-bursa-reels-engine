# Skill map

For episode work, invoke [dukun-bursa-production](../.agents/skills/dukun-bursa-production/SKILL.md). It owns the single semi-autonomous workflow: one creative review, serial native tickets, full Studio review and revisions. AGENTS.md owns authorization. Read technique guides only when useful. Users do not need to invoke a bundle of skills.

| Guide | Read when |
|---|---|
| [motion-graphics](../.agents/skills/motion-graphics/SKILL.md) | Planning explanatory objects, composition and evolving actions |
| [cinematic-camera](../.agents/skills/cinematic-camera/SKILL.md) | During visual planning to choose framing, scale/focus changes and handoffs; implement the selected camera mechanism where useful |
| [article-highlights](../.agents/skills/article-highlights/SKILL.md) | Authentic article/document crops and animated marker layers are needed |
| [terminal-inserts](../.agents/skills/terminal-inserts/SKILL.md) | The story actually concerns CLI activity |
| [remotion-best-practices](../.agents/skills/remotion-best-practices/SKILL.md) | Implementing the relevant technical mechanism |
| [reverse-engineer-video](../.agents/skills/reverse-engineer-video/SKILL.md) | Existing local reference analysis is insufficient |

Other tasks have separate entry points: [grilling](../.agents/skills/grilling/SKILL.md) for a requested interview, [domain-modeling](../.agents/skills/domain-modeling/SKILL.md) for terminology/ADRs, [writing-for-agents](../.agents/skills/writing-for-agents/SKILL.md) for instructions, and [ponytail](../.agents/skills/ponytail/SKILL.md) for proportionate engine development (not creative production).

The imported promptible gate is retired. Historical manifests and scores are not approval. Production uses existing episode progress records and Studio verification, with explicit user approval for export. Technical examples are not a scene generator or mandatory visual template. See [development decisions](production-workflow-plan.md) for the approved scope and remaining validation.

For creative work, [creative direction](../.agents/skills/dukun-bursa-production/references/creative-direction.md) owns reference-to-design decisions, [asset planning](../.agents/skills/dukun-bursa-production/references/asset-planning.md) owns crop/cutout/composite treatment, and [verification](../.agents/skills/dukun-bursa-production/references/verification.md) separates visual judgment from technical checks. The local engineering skill does not lower the visual target.

Native agents are configured in `.codex/agents/`. They are required for ticket production; see the [V2 workflow](production-workflow-v2.md) for the capability probe and local validation. The earlier workflow plan is historical.
