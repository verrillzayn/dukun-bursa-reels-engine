# Episode 009 visual audit

27 November 2026. Review of the current full implementation, not an implementation revision or approval. Latest user request authorizes screenshots/review and supersedes the earlier no-preview request for this audit. No video export was made.

## Conclusion

The user likes the background's direction but finds it plain. Preserve the dark/green base. The repeated empty feeling is primarily composition and spatial staging, not absence of a texture file. Most explanation scenes place left-aligned type and small diagrams on the same static surface without substantial midground/foreground relationships. Adding stronger grain everywhere would leave that design issue intact.

## Evidence and scope

Captured 15 representative scene frames at 2, 10, 19, 30, 42, 56, 73, 86, 94, 103, 109, 118, 126, 140 and 151 seconds. [Contact sheet](contact-sheet.jpg) compares scene composition; [selected comparison](priority-comparison.jpg) contrasts a sparse scene, the investor crop issue and the cargo-context scene.

Captured seven additional targeted frames around the end of investor and scene boundaries at 63.6s, 90.9s and 104.8s. [Before/after pairs](handoff-pairs.jpg) document abrupt replacements. Actual Studio playback was started at 50s and 93s, with live screenshots sampled during progression. This confirms changing states during live playback, not complete perceptual motion quality, smoothness or listened word-level audio synchronization. One Pause selector failed; the snapshot's Pause ref was then used successfully. No code was changed for that UI interaction.

Source review covers Design.tsx, Episode.tsx, OpeningAndInvestor.tsx and DollarFlows.tsx. Existing valid code checks were reused; this audit did not run broad test suites. Crops use the observed preview bounds at x503/y65, 446x794; original full Studio screenshots are retained.

## Findings by priority

### 1. Investor destination leaves unreadable fragments

At 56s and live 57s, the USD result and positive +5.08% are readable, but the previous rupiah amount and simulation heading remain clipped at the left edge. A fragment of the old green return rail remains beside/below the new return figure. This is not useful contextual cropping: semantic text and chart remnants are incomplete.

Source mechanism: the whole investor world translates -560px, while the previous headline, banknote stack and return rail remain mounted/visible. Preserve the transaction identity, but intentionally retire outgoing text/rails or reframe the destination to retain complete small context. Decide explicitly whether the banknote edge is purposeful foreground. Fix this before aesthetic enrichment.

### 2. Main background has surface texture but little spatial character

The Backdrop uses Paper003 at opacity 0.055 with screen blend, a vignette and dark-grain at 0.08. It has no frame-dependent movement. The captures show low-contrast grain across a largely uniform dark plane. That may be a good base; it does not supply foreground/midground separation or scene-specific atmosphere by itself.

Most apparent at two pressures, the initial investment appeal, policy gap, MSCI and the closing. Their important content occupies a relatively small area, with very similar left alignment and extensive uninterrupted gaps. Do not fill all those gaps with text. Recompose the main objects at a useful scale, then select a quiet supporting crop/material plane where it helps.

The corporate/export photo passages establish physical space more effectively. Their cargo framing is a positive comparison, not blanket approval of their current layout. The photograph remains an obvious rectangular panel in some frames; an intentional crop/edge treatment could integrate it better.

### 3. Important chapter handoffs reset rather than connect

Boundary pairs show the investor scene replaced by the Fed scene at 63.6s, the policy-gap scene replaced by the article at 90.9s, and corporate obligations replaced by MSCI at 104.8s. Source sequences are adjacent with no shared outgoing/incoming overlap for these boundaries.

A cut can be right, but repeated full-layout resets weaken the connected attention journey the user has requested. Keep the USD focal object, source-paper edge or another story-relevant anchor across selected boundaries. Camera travel need not be used everywhere. Verify the revised handoff in motion, not just destination stills.

### 4. Supporting imagery and source details need more deliberate scale

The bonds SVG is a small flat green dollar/security symbol, used in both investment and MSCI sections. It is technically an available asset, but its scale and repetition do not add much specificity to the explanation. Treat it as support or replace its role with the actual portfolio relationship, rather than enlarging the same generic icon everywhere.

The ANTARA highlighted excerpt is much smaller than its headline in the sampled live frame. If those words are intended to be read, tighten framing or give them a separate focus/hold. Do not judge highlight accuracy solely from a tiny contact sheet; exact glyph-level alignment was not audited.

Several fixed footnotes are tiny at mobile scale and include process explanations, such as saying a graphic is not a BEA screenshot. Move unnecessary production commentary into documentation. Preserve substantive information such as JISDOR/date/unit, conditional MSCI status, assumed return/period and a qualitative diagram's limits where viewers need them. Credits can be deliberate rather than nearly illegible.

## Scene-level direction

| Passage | Current observation | Revision direction |
|---|---|---|
| Opening 2/10s | Readable dominant figures; large unused lower/middle areas | Keep numerical focus; use money/material depth to frame the idea without ornamental clutter |
| Two pressures 19s | USD and labels separated by broad empty space; relationships develop later | Design the two origins and shared destination as a spatial explanation, not isolated labels |
| Investment 30/42s | Simple icon and small cash stack against a uniform field | Give the capital/portfolio a stronger object relationship and compose to its changing state |
| Investor exit 56-63.5s | Main outgoing text cropped; old return rail still visible | Correct retirement/framing first, then material depth |
| US/PCE 73s | Fed artwork provides context, but chart/type occupy separate bands | Integrate depth and hierarchy; do not mistake an in-progress target reveal for a permanent contrast failure |
| Policy gap 86s | Diagram is clear in principle but visually sparse | Enlarge/compose the narrowing relationship; support it with relevant scale/context, not extra labels |
| Corporate 94/103s | Real article and cargo context supply specificity | Focus readable excerpt, then carry source/context into payment flows |
| MSCI 109s | Logo plus small flat asset during the build | Let portfolio proceeds/branching become the dominant action; avoid filling with unrelated logos |
| Imbalance 118s | Qualitative demand/supply fields are simple and legible | Connect them visually to the demand sources already explained |
| Exports 126s | Physical photo improves context/depth | Retain its contextual role while developing the receipt/conversion fork |
| Wangsit 140s | Mascot is scoped to the close; concept recap is recognizable | Preserve scoped mascot use; tighten return/risk hierarchy rather than adding more decor |
| Closing 151s | Clear large heading; similar left-stack pattern | Purposeful exit/identity settle and a different framing rhythm can finish the piece |

## Recommended revision scope

First fix the investor destination crop and chart remnants. Then revise one sparse representative scene, such as two pressures or policy gap, with the existing dark base and purposeful midground/foreground composition. Compare that result with the current cargo-context scene before extending material treatment across the episode. Add selected attention handoffs alongside those changes. No need for a new global background template, recurring orbit lines or a mascot overlay.

User background feedback is scoped: direction liked, richness insufficient. No full-result approval, export permission, revised visual approval or improvement claim is established by this audit.
