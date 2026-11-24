# Episode 6 source acquisition

Reviewed 24 November 2026. User authorized source acquisition: "Oke, coba lo cari dulu. Kalau nggak bisa atau ada aset lo yang gak bisa diakses, baru bilang ke gue."

## Results

| Need | Acquired evidence | Editorial use |
| --- | --- | --- |
| Chip shares -10.7%, spot gold -2.81%, Treasury 10-year yield -10.43 bps | Reuters report by Rodrigo Campos, 20 November 2026, 23:33, syndicated on Euronext. [Original HTML](../assets/sources/originals/reuters-euronext.html) | All three figures are present. Keep spot gold separate from futures. The report says chip-maker shares; do not invent an index ticker. Yield finished at 4.948%; the change is basis points, not percent. |
| Fed expectations and AI financing risk | [Official minutes HTML](../assets/sources/originals/fed-minutes.html) and [PDF](../assets/sources/originals/fed-minutes.pdf), October 27-28 meeting, updated November 18 | Supports policy expectations, AI return uncertainty and leverage amplification. Actual meeting decision held rates at 3.75-4%; do not depict a November 20 rate decision. |
| Roughly US$1.5bn crypto liquidations over 24 hours | CoinDesk article, November 20, 1:13 p.m. EST, attributing the number to CoinGlass. [Browser text extraction](../assets/sources/derivatives/coindesk-browser-text.txt) | Confirmed in article body. Label approximate, derivatives, 24 hours, CoinGlass via CoinDesk. Article is intraday; do not combine its chip percentage with Reuters closing figure as if simultaneous. |
| Gold sold for cash/margin under stress | [World Gold Council original HTML](../assets/sources/originals/wgc-gold-liquidity.html), March 19, 2020 | Historical mechanism only. Does not prove the cause of gold selling on November 20, 2026. |
| AI financing/leverage context | [IMF browser text extraction](../assets/sources/derivatives/imf-browser-text.txt) | Page publication date is October 13, 2026, despite October 12 in supplied URL. Background context, not session-specific causality. |

## Access and remaining scope

- Direct HTTP downloads succeeded for Reuters via Euronext, Fed HTML/PDF and WGC. Hashes, URLs and retrieval time are in [provenance](../assets/sources/provenance.json).
- CoinDesk direct download returned 429; IMF direct download returned 403. Both opened through agent-browser and their rendered text was saved separately as derivatives. These are text extractions, not screenshots or raw HTML originals.
- No core claim currently requires user help obtaining a readable source. A historical CoinGlass export was not acquired; the liquidation figure is supported through its contemporaneous CoinDesk attribution.
- The user-authored research PDF named in the outline is still absent locally, marked `manual_required` if that specific document is needed. External sources now support the core material without it.
- No photo acquired or licensed. Use native conceptual diagrams for data centers, leverage and forced selling; any future documentary photo needs provenance and usage review.
- Acquired source pages support evidence-based graphics. Article screenshots/crops remain to be selected during storyboard asset preparation. Downloading a page does not grant general image reuse rights.

## Next stage

Ready for source review in chat and storyboard planning against the full 147.22-second narration. No implementation or render/export authorized by this source-acquisition request. Preserve supplied inputs.
