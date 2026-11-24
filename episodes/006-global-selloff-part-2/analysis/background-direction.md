# Main dark background discussion

User likes episode 3 dark background color and some supporting elements, with optional grid. User finds its decoration too busy because it competes with the main content. Scope is the recurring main dark background, excluding special scenes such as war and scene transitions.

Inspected episode 3 Opening.tsx, Scenes.tsx and analysis/revision-chart.png. The opening uses near-black #0B0D0C with a dark olive tonal area #293226, fine grain, faint grid, plus separate orbital lines, crosses, lettering and edge details. These decorative layers are distinct from the underlying color/material.

Proposed discussion direction: near-black with subdued olive depth, fine grain, optional quiet grid. Use sparse supporting forms near frame edges only when they frame the focal content. Avoid repeating the tilted accounting-sheet treatment and stacking crosses, orbit lines, ghost text and other accents together. Keep source labels, captions and hero areas visually clear.

User subsequently requested implementation: "Coba implementasikan, Bro." Direction implementation is authorized; satisfaction with the revised result is still unknown.


## Implemented revision

Main dark scenes and leverage now share the episode-local DarkBackground component. It uses episode 3 exact dark tonal colors, #0B0D0C and #293226, fine grain at 0.13 opacity, and a 100px grid at 0.045 opacity. The neutral olive tonal shading follows the specific user-directed episode 3 reference; no neon or luminous accents were added.

Removed the large tilted accounting-material planes, foreground sheet edges, duplicate grain and fiber overlays from dark scenes. Reduced the accounting world's nonessential ledger guide opacity from 0.24 to 0.12. Content bars, figures, captions, identity, timing, camera movement and the light Fed insert are preserved. No crosses, orbital stacks or ghost text added.

TypeScript, targeted ESLint and editor diagnostics pass. Five actual Studio viewport captures at 5.33s, 12.5s, 34.5s, 76s and 91s load without missing images. Contact sheet inspected: dark opening and leverage use the quieter field; light Fed insert retains its existing material. The first capture attempt found Studio stopped, so it was started again on localhost:3000 and capture succeeded. No video export or listening verification performed.

Evidence: [contact sheet](dark-background-v2/contact-sheet.jpg) and [capture checks](dark-background-v2/check.json). Await user review of the revised background.
