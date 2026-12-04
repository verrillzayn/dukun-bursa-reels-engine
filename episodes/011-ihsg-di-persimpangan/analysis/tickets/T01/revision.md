# T01 revision

Changed only `implementation/sequences/T01-Paradox.tsx` for global frames 0?715 at 30 fps.

- IHSG has zero opacity before 6.52s; the reversal now reveals it instead of exposing an opening ghost.
- DSSA begins oversized and partly cropped, with a 2.25s pullback, perspective flattening and lit/extruded red lettering. The crop resolves into the original reading position before the arrest/ARB beats.
- Foreign buying and both banknotes exit together during 15.18?15.72s. The warning begins at 15.74s on a cleared stage.
- Calendar reading position is lower during the warning. Its later rise resolves at y480, leaving room for the MSCI identity below.

Entry: cropped close DSSA foreground; no visible IHSG. Exit at frame715: settled 30 November calendar, HARI INI, UJIAN DARI and official MSCI identity. Calendar and MSCI remain inside the composition and above the caption area. User backdrop, audio, captions and factual values are untouched.

## Evidence

Actual localhost:3000 Studio captures, composition `IhsgEpisode11`, duration5231: `analysis/revision/T01/frame-{0,196,465,478,500,550,715}.png`. Readable cropped overview: `analysis/revision/T01/contact-sheet.png`. `check.json` reports no missing images for all seven states.

Self-review: f0 confirms absent IHSG and the intentional opening crop; f196 at6.533s shows the first faint reversal reveal. f465 shows the outgoing net-buy group. f478 at15.933s has the warning alone. f500 and f550 show calendar/warning clearance; f715 shows the final calendar/MSCI state. No collision in sampled states. No full 1x playback or speech-sync verification performed; these are Studio stills, not an export. Suggested next action: compact independent review of these states and the 15.18?18.62s handoff.
