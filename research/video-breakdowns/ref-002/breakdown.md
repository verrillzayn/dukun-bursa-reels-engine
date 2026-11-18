# Breakdown: ref-2.mp4

640x1136, 30 fps, 33.47 s. Camera motion measured with OpenCV LK + RANSAC (numpy fallback).

Pictures: [contact_sheet.jpg](contact_sheet.jpg), [shots_detail_01.jpg](shots_detail_01.jpg), [shots_detail_02.jpg](shots_detail_02.jpg), [timeline.png](timeline.png)

## At a glance

- **13 shots**, average 2.57 s (median 1.67 s, shortest 0.07 s, longest 11.03 s), 0.36 cuts per second.
- Average shot length by thirds of the video: 2.72 / 2.2 / 2.38 s.
- Cuts per 2 s window: 2 1 0 2 1 1 0 0 0 0 1 1 0 0 2 1 0
- Music: 185.7 BPM (pulse clarity 0.35), 153 onsets, integrated loudness -14.9 LUFS, range 2.3 LU.
- **Cuts on sound:** 50.0% of cuts land within 50 ms of an onset; random cuts would score about 43.5%. Typical offset 18.3 ms (negative = cut comes before the sound).
- **Cuts on the beat grid:** 33.3% (chance 31.1%).

## Hook: the first 2 seconds (measured)

- first cut s: 0.1
- cuts in first 2s: 2
- shot 1 camera: ?
- motion first 2s vs rest: 0.96
- sound starts s: 0.04
- first onset s: 0.048
- loudness first 2s lufs: -22.4
- loudness rest lufs: -17.6
- first words: We don't start with ads. We
- first word s: 0.0
- text first 2s: ['SOLUTION’ / WAGON / We don’t / start with / Ad', 'wae']

Hook memakai pertanyaan atau pernyataan untuk membuka ide. Lihat contact sheet dan timeline untuk perubahan pada detik awal.

## Beat map

| # | time | length | in | camera | what happens | audio |
|---|------|--------|----|--------|--------------|-------|
| 1 | 0:00.00 | 0.10s | start | ? | Pernyataan pembuka | -70.0 LUFS; "We"; text: SOLUTION’ / WAGON / We don’t / start with / Ad |
| 2 | 0:00.10 | 1.67s | cut | 0:00.10 pan left + zoom out (x0.895); 0:00.70 static | Ads dan roket | off beat (-56 ms); loudness jump 0:00.60, 0:01.50; -23.6 LUFS; "don't start with ads."; text: SOLUTION’ / WAGON / We don’t / start with / Ad / wae |
| 3 | 0:01.77 | 2.17s | cut | static | Clarity dan kaca pembesar | on beat (+21 ms); loudness jump 0:03.70; -16.6 LUFS; "We start with clarity."; text: SOLUTION’ / WAGON / We / SOLUTION / We / St / SOLUTION |
| 4 | 0:03.93 | 2.90s | cut | 0:03.93 pan left + roll counter-clockwise; 0:04.53 roll counter-clockwise | Percakapan marketing | off beat (-77 ms); -15.0 LUFS; "Most marketing conversations begin here."; text: SOLUTION / WAGON / Most / SOLUTION / WAGON / Most / Py / Market / Conversations / Begin here |
| 5 | 0:06.83 | 1.10s | cut | static | Budget dan kartu | off beat (-63 ms); -16.0 LUFS; "Budget,"; text: Budget / EE / AAA / OLUTION / WAGON |
| 6 | 0:07.93 | 1.27s | cut | tilt down (6.2%H/s, slows down) | Platforms dan ikon | off beat (+80 ms); -16.8 LUFS; "platforms,"; text: OLUTION / WAGON / Platforms / J / Platforms / Q / WAGON |
| 7 | 0:09.20 | 1.53s | cut | static | Campaign ideas | off beat (+58 ms); loudness jump 0:09.50; -17.2 LUFS; "campaign ideas."; text: WAGON / Campaign / Campaign / ideas / SOLUTION / WAGON / Campaign / ideas / Campaign / ideas |
| 8 | 0:10.73 | 11.03s | cut | zoom out (x0.641, speeds up) | Tiga pertanyaan | off beat (-65 ms); loudness jump 0:10.80, 0:12.50, 0:14.80, 0:16.80; -15.6 LUFS; "But before ads, three things need to be clear. Who exactly is the customer? Why should they choose you? And what happens after they show interest? Without those answers,"; text: Campaign / ideas / SOLUTION’ / WAGON / «t before ads... / 3 things / 3 things / Need to be clear / SOLUTION’ / WAGON / 3 things / Need to be clear / is the / SOLUTION’ / WAGON / 3 things / Need to be clear / Who is the custorner? / Arid after they show interest? / SOLUTION / WAGON / Without those / Answers / x / Vy |
| 9 | 0:21.77 | 2.20s | cut | 0:21.77 zoom out + tilt down (x0.699); 0:22.97 static | Ads versus growth | on beat (+16 ms); loudness jump 0:22.30, 0:23.90; -16.9 LUFS; "ads don't create growth."; text: SOLUTION / WAGON / Don't create / Ads / Meta / Ads / Don't create / h / G / Ads / Meta / SOLUTION / WAGON / Ads / Don't create / -Grewth- / 4 / Ogle / Meta / WAGON / Ads / Growth |
| 10 | 0:23.97 | 5.77s | cut | tilt up (3.1%H/s, speeds up) | Activity dan clarity | on beat (-36 ms); loudness jump 0:29.40; -16.8 LUFS; "They create activity. Clarity turns marketing into leverage."; text: WAGON / Ads / Growth / SOLUTION’ / WAGON / They create / Activity / They create / Activity / Activity / thie / WAGON / Clarity / Turns marketing / Clarity / Turns marketing / SOLUTION / WAGON / Clarity / Turns marketing / Into lev / e / Clarity / Into Tey ge / Turns marketing / Into le |
| 11 | 0:29.73 | 0.07s | cut | ? | Transisi logo | off beat (-86 ms); -13.6 LUFS; text: Turns marketing / Into le |
| 12 | 0:29.80 | 0.20s | cut | static (lots of movement inside the frame) | Transisi warna | on beat (-19 ms); -12.4 LUFS |
| 13 | 0:30.00 | 3.47s | cut | static | Logo penutup | off beat (-143 ms); -29.1 LUFS; text: W / Cc / Systems- / SOLUTION / WAGON / Systems-First Growth Agency / www.solutionwagon.com |

## Transcript

We don't start with ads. We start with clarity. Most marketing conversations begin here. Budget, platforms, campaign ideas. But before ads, three things need to be clear. Who exactly is the customer? Why should they choose you? And what happens after they show interest? Without those answers, ads don't create growth. They create activity. Clarity turns marketing into leverage.

## On-screen text

- 0:00.00 to 0:01.25: SOLUTION’ / WAGON / We don’t / start with / Ad
- 0:01.25 to 0:01.50: wae
- 0:02.50 to 0:02.75: SOLUTION’ / WAGON / We
- 0:02.75 to 0:03.00: SOLUTION / We / St
- 0:03.00 to 0:03.25: SOLUTION
- 0:04.25 to 0:04.75: SOLUTION / WAGON / Most
- 0:04.75 to 0:06.75: SOLUTION / WAGON / Most / Py / Market / Conversations / Begin here
- 0:07.00 to 0:07.75: Budget / EE / AAA
- 0:07.75 to 0:08.00: OLUTION / WAGON
- 0:08.00 to 0:08.50: Platforms
- 0:08.50 to 0:09.00: J / Platforms / Q
- 0:09.00 to 0:09.25: WAGON
- 0:09.50 to 0:09.75: Campaign
- 0:09.75 to 0:10.25: Campaign / ideas
- 0:10.25 to 0:10.50: SOLUTION / WAGON / Campaign / ideas
- 0:10.50 to 0:10.75: Campaign / ideas
- 0:10.75 to 0:12.25: SOLUTION’ / WAGON / «t before ads...
- 0:12.50 to 0:13.00: 3 things
- 0:13.00 to 0:14.50: 3 things / Need to be clear
- 0:14.50 to 0:18.25: SOLUTION’ / WAGON / 3 things / Need to be clear / is the
- 0:18.25 to 0:19.75: SOLUTION’ / WAGON / 3 things / Need to be clear / Who is the custorner? / Arid after they show interest?
- 0:20.50 to 0:21.75: SOLUTION / WAGON / Without those / Answers / x / Vy
- 0:22.00 to 0:22.50: SOLUTION / WAGON / Don't create / Ads / Meta
- 0:22.50 to 0:23.00: Ads / Don't create / h / G / Ads / Meta
- 0:23.00 to 0:23.75: SOLUTION / WAGON / Ads / Don't create / -Grewth- / 4 / Ogle / Meta
- 0:23.75 to 0:24.00: WAGON / Ads / Growth
- 0:24.25 to 0:24.50: SOLUTION’ / WAGON / They create
- 0:24.50 to 0:24.75: Activity
- 0:24.75 to 0:25.00: They create / Activity
- 0:25.00 to 0:25.25: Activity
- 0:25.25 to 0:25.50: thie
- 0:26.25 to 0:26.50: WAGON
- 0:26.75 to 0:27.00: Clarity
- 0:27.00 to 0:27.50: Turns marketing
- 0:27.50 to 0:27.75: Clarity / Turns marketing
- 0:27.75 to 0:29.25: SOLUTION / WAGON / Clarity / Turns marketing / Into lev / e
- 0:29.25 to 0:29.50: Clarity / Into Tey ge
- 0:29.50 to 0:29.75: Turns marketing / Into le
- 0:30.00 to 0:30.25: W / Cc / Systems-
- 0:30.25 to 0:33.50: SOLUTION / WAGON / Systems-First Growth Agency / www.solutionwagon.com

## Arah adaptasi

Lihat [proposal integrasi](../Proposal_Integrasi.md). Belum ada remake yang dibuat.

## Batas pembacaan

Deteksi cut dapat menggabungkan perubahan grafis atau menganggap transisi sebagai shot terpisah. Gerak kamera adalah estimasi gerak gambar, bukan bukti gerak kamera fisik. OCR dan transkrip otomatis dapat salah. Toleransi dan chance audio tercantum di atas.
