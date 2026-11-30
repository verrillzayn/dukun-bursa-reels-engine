# T04 review

Implemented `T04-Rebalance.tsx`, named export T04. Global range [1989,2555), 30 fps. No shared files changed.

Entry cuts to a large paper 30 November closing calendar. The camera approaches gently; HARI INI lands at local 2.14s. At local 6.45s the page curls upward and clears to the 1 DES / MSCI index composition by local 8.46s. BRPT anticipates then accelerates left at local 10.08s. BRMS drops along an offset arc during local 12.92-14.40s, with a small camera follow that settles by 15.30s. The seven Small Cap labels travel out in two groups during local 16.52-18.05s.

Actual Studio evidence for `IhsgEpisode11`, captured after integration:

| Global frame | Global time | Local time | Inspected state |
| --- | --- | --- | --- |
| 2090 | 69.667s | 3.367s | Calendar closing date and HARI INI |
| 2250 | 75.000s | 8.700s | Both regions, BRPT and BRMS initially in Standard |
| 2320 | 77.333s | 11.033s | BRPT exit in progress, BRMS remains above |
| 2399 | 79.967s | 13.667s | BRMS movement midpoint and visible seven names |
| 2554 | 85.133s | 18.833s | BRMS in Small Cap; BRPT and seven tickers out |

See `preview/contact-sheet.png`, `preview/composition-FRAME.png`, original `preview/frame-FRAME.png`, and `preview/check.json`. First pre-integration backdrop-only captures were superseded in the same paths. All inspected subjects stay within content bounds and clear of the caption area. The Studio capture check reports no missing images.

Final world coordinates, with camera settled: Global Standard x100 y385 w880 h310. Small Cap x100 y930 w880 h445. BRMS top-left x438 y1038, font size96. BRPT is fully outside frame and faded; BRPT KELUAR annotation remains x102 y735. Seven other tickers are outside frame; 7 SAHAM KELUAR remains x102 y1420. These are illustrative membership regions, not exhaustive index holdings.

Scoped ESLint passed with exit code0. No material visual defect found in the sampled states. Evidence is temporal stills only: full 1x playback and audible narration sync were not verified. No export performed. Suggested next action: parent review of the T03/T04 cut and T04/T05 spatial handoff, then full integrated playback.
