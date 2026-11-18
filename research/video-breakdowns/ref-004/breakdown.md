# Breakdown: ref-1.mp4

720x1280, 29.97 fps, 17.89 s. Camera motion measured with OpenCV LK + RANSAC (numpy fallback).

Pictures: [contact_sheet.jpg](contact_sheet.jpg), [shots_detail.jpg](shots_detail.jpg), [timeline.png](timeline.png)

## At a glance

- **4 shots**, average 4.47 s (median 4.34 s, shortest 0.87 s, longest 8.34 s), 0.17 cuts per second.
- Average shot length by thirds of the video: 3.18 / 8.34 / - s.
- Cuts per 2 s window: 1 1 0 0 1 0 0 0 0
- Music: no steady beat (pulse clarity 0.06), 87 onsets, integrated loudness -13.2 LUFS, range 3.2 LU.
- **Cuts on sound:** 33.3% of cuts land within 50 ms of an onset; random cuts would score about 41.4%. Typical offset -13.4 ms (negative = cut comes before the sound).

## Hook: the first 2 seconds (measured)

- first cut s: 1.635
- cuts in first 2s: 1
- shot 1 camera: zoom in (handheld)
- motion first 2s vs rest: 2.55
- sound starts s: 0.0
- first onset s: 0.047
- loudness first 2s lufs: -21.4
- loudness rest lufs: -14.9
- first words: Did you know research shows
- first word s: 0.0
- text first 2s: ['research']

Hook memakai pertanyaan atau pernyataan untuk membuka ide. Lihat contact sheet dan timeline untuk perubahan pada detik awal.

## Beat map

| # | time | length | in | camera | what happens | audio |
|---|------|--------|----|--------|--------------|-------|
| 1 | 0:00.00 | 1.64s | start | zoom in (handheld) (x1.288, speeds up) | Hook pertanyaan | loudness jump 0:00.60, 0:01.30; -24.6 LUFS; "Did you know research shows" |
| 2 | 0:01.64 | 0.87s | cut | zoom in + pan left (8.4%W/s, x1.218, slows down) | Research sebagai pengantar | off beat (-126 ms); -10.8 LUFS; "that your"; text: research / that / Your |
| 3 | 0:02.50 | 7.04s | cut | 0:02.50 tilt down + pan left; 0:04.20 roll clockwise (handheld) | Otak, counter dan metode | on beat (-13 ms); loudness jump 0:07.00; -13.5 LUFS; "brain makes over 35 ,000 decisions every single day. When you learn structured problem solving methods,"; text: Your / Your Brain / Your Brain / Makes / Your Brain / Me / Sover / 3 / Your Brain / 22,671 / ae / Zh / JU / decisions / we / 35,000 / decisions / every single day / When / Whe. / When you learn / Structured / Struc / Probie / When learn / Struc / Struc / When learn / Problem / Struc / Problem / Problem / Meth / olvine / Struc / Problem / Method |
| 4 | 0:09.54 | 8.34s | cut | roll counter-clockwise (handheld) (eases in and out) | Manfaat dan penutup | off beat (-111 ms); loudness jump 0:13.90; -16.2 LUFS; "your decisions become faster, sharper, and more effective. Smart decisions aren't luck. They're trained skills."; text: Your / Your / decisions hecome / Your / e / sffective / decisions become / ‘il / Faster / Sharper / Effective / Faster / Sharper / Smart decisions / aren't Luck / they re / they're / Trained / SKILLS |

## Transcript

Did you know research shows that your brain makes over 35,000 decisions every single day. When you learn structured problem solving methods, your decisions become faster, sharper, and more effective. Smart decisions aren't luck. They're trained skills.

## On-screen text

- 0:01.75 to 0:02.00: research
- 0:02.00 to 0:02.25: that
- 0:02.50 to 0:02.75: Your
- 0:02.75 to 0:03.00: Your Brain
- 0:03.00 to 0:03.25: Your Brain / Makes
- 0:03.25 to 0:03.50: Your Brain / Me / Sover / 3
- 0:03.50 to 0:04.00: Your Brain / 22,671
- 0:04.00 to 0:04.25: ae / Zh
- 0:04.50 to 0:04.75: JU / decisions
- 0:04.75 to 0:06.25: we / 35,000 / decisions / every single day
- 0:06.50 to 0:06.75: When
- 0:06.75 to 0:07.00: Whe.
- 0:07.00 to 0:07.25: When you learn
- 0:07.25 to 0:08.00: Structured
- 0:08.00 to 0:08.25: Struc / Probie
- 0:08.25 to 0:08.50: When learn / Struc
- 0:08.50 to 0:08.75: Struc / When learn / Problem
- 0:08.75 to 0:09.00: Struc / Problem
- 0:09.00 to 0:09.25: Problem / Meth / olvine
- 0:09.25 to 0:09.50: Struc / Problem / Method
- 0:09.75 to 0:10.00: Your
- 0:10.00 to 0:10.50: Your / decisions hecome
- 0:10.50 to 0:13.50: Your / e / sffective / decisions become / ‘il / Faster / Sharper
- 0:13.50 to 0:13.75: Effective / Faster / Sharper
- 0:14.00 to 0:15.75: Smart decisions / aren't Luck
- 0:15.75 to 0:16.00: they re
- 0:16.00 to 0:18.00: they're / Trained / SKILLS

## Arah adaptasi

Lihat [proposal integrasi](../Proposal_Integrasi.md). Belum ada remake yang dibuat.

## Batas pembacaan

Deteksi cut dapat menggabungkan perubahan grafis atau menganggap transisi sebagai shot terpisah. Gerak kamera adalah estimasi gerak gambar, bukan bukti gerak kamera fisik. OCR dan transkrip otomatis dapat salah. Toleransi dan chance audio tercantum di atas.
