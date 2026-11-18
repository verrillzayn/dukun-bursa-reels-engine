# Breakdown: ref-3.mp4

540x960, 30 fps, 39.40 s. Camera motion measured with OpenCV LK + RANSAC (numpy fallback).

Pictures: [contact_sheet.jpg](contact_sheet.jpg), [shots_detail_01.jpg](shots_detail_01.jpg), [shots_detail_02.jpg](shots_detail_02.jpg), [timeline.png](timeline.png)

## At a glance

- **11 shots**, average 3.58 s (median 3.07 s, shortest 0.07 s, longest 10.0 s), 0.25 cuts per second.
- Average shot length by thirds of the video: 4.63 / 6.53 / 2.07 s.
- Cuts per 2 s window: 0 1 0 0 0 1 1 0 0 0 0 1 0 1 0 1 0 4 0 0
- Music: no steady beat (pulse clarity 0.05), 150 onsets, integrated loudness -14.2 LUFS, range 2.0 LU.
- **Cuts on sound:** 0.0% of cuts land within 50 ms of an onset; random cuts would score about 36.3%.

## Hook: the first 2 seconds (measured)

- first cut s: 3.033
- cuts in first 2s: 0
- shot 1 camera: pan left + roll clockwise (handheld)
- motion first 2s vs rest: 0.64
- sound starts s: 0.0
- first onset s: 0.186
- loudness first 2s lufs: -21.8
- loudness rest lufs: -17.0
- first words: You use API's a hundred times
- first word s: 0.0
- text first 2s: ['You', 'You use', 'APIs', 'You', 'APis']

Hook memakai pertanyaan atau pernyataan untuk membuka ide. Lihat contact sheet dan timeline untuk perubahan pada detik awal.

## Beat map

| # | time | length | in | camera | what happens | audio |
|---|------|--------|----|--------|--------------|-------|
| 1 | 0:00.00 | 3.03s | start | pan left + roll clockwise (handheld) (3.4%W/s, slows down) | API dan angka | loudness jump 0:00.50; -19.3 LUFS; "You use API's a hundred times a day, but"; text: You / You use / APIs / You / APis / 93 / tim / 100 / tim / You use / 100 / limes a day / But |
| 2 | 0:03.03 | 8.83s | cut | pan right (13.3%W/s, slows down) | Pertanyaan dan contoh aplikasi | off beat (+268 ms); loudness jump 0:05.60, 0:07.10, 0:08.90, 0:10.10; -17.0 LUFS; "do you really know what they are? Ordering food, booking a cab, checking the weather. All of it runs on API's."; text: But / But do / But do you / But do you / really know / what they are? / ou / y are? / Ordering food / Order #2741 / On its way to you / PI / d / On th / Cooking / Arriving in / e GET /orders/2741 / Order #274 / Onits / Pla / d / ol / Arriving in / Driver arriving / booking a cab / Driver arrivi ig / booking a cab / @> / Driver arriving / e POST /rides / checking the / 9PM / Driver ar / TODAY / 28° / 9AM / 12 PM / 3PM / 6PM / checking the weather / 9PM / GET /weather / TODAY / 4 / 28° / 9AM / 12 PM / 3PM / 6PM / All of it runs / RS / All of it runs on / G-G / 4 |
| 3 | 0:11.87 | 2.03s | cut | 0:11.87 tilt up + pan left + roll clockwise (handheld); 0:12.47 static | Analogi restoran | off beat (+620 ms); loudness jump 0:12.50; -20.2 LUFS; "Think of a restaurant."; text: All of it runs on / G-G / 4 / Think / Think / £ / Think of a / Think of a / restaurant. |
| 4 | 0:13.90 | 10.00s | cut | 0:13.90 tilt down + pan right + zoom in (x1.098); 0:14.50 static | Pelanggan, pelayan dan server | off beat (-345 ms); loudness jump 0:13.90, 0:15.30, 0:17.80, 0:20.20; -17.2 LUFS; "You're the customer, the kitchen is the server. And the waiter, that's the API. He takes your request to the kitchen and brings back the response."; text: a / THE RESTAURANT / YOU'RE THE / customer / THE WAITER / KITCHEN / the server / YOU'RE THE / © the server / fe) / customer / THE WAITER / API / CE) / KITCHEN / YOU'RE THE / je) / customer / THE WAITER / S / API / KITCHEN / the server / THE RESTAURANT / KITCHEN / the server / 7 / YOU'RE THE / fe) / customer / THE WAITER / API / THE RESTAURANT / YOU'RE THE / customer / THE WAITER / API / S / KITCHEN / the server / THE RESTAURANT / KITCHEN / the server / YOU'RE THE / customer / THE WAITER / API / © / je) / customer |
| 5 | 0:23.90 | 3.07s | cut | 0:23.90 zoom out + tilt down (x0.878); 0:24.50 static | Penekanan dapur | off beat (+385 ms); loudness jump 0:24.50, 0:25.90; -15.8 LUFS; "You never enter the kitchen. You don't need to. That's"; text: je) / customer / You / You never / You never / enter the kitchen. / You don't need to. |
| 6 | 0:26.97 | 3.17s | cut | tilt down (11.7%H/s, slows down) | Diagram app, API dan server | off beat (-68 ms); -16.0 LUFS; "exactly how apps talk to servers."; text: You never / enter the kitchen. / You don't need to. / en / en. / That's / That's exactly / © / API / That's exactly how / That's exactly how / abbs / © / That's exactly how / apps talk / to servers. / App / API / Server / That's exactly how / ipps talk / to / er |
| 7 | 0:30.13 | 4.50s | cut | pan left (20.2%W/s, slows down) | Developer dan kode | off beat (+352 ms); loudness jump 0:30.50, 0:34.60; -15.6 LUFS; "Every full -stack developer builds APIs every single day. Want"; text: That's exactly how / ipps talk / to / er / Every / full stac / full stack / dd, / Every / full stack / developer / builds / Every / every single day. / full stack / developer / builds / pp.get("/api/orders", / (req, / es) => / res. json(orders); |
| 8 | 0:34.63 | 0.07s | cut | ? | Transisi | off beat (+154 ms); -27.2 LUFS; text: Every / every single day. / full stack / developer / builds / pp.get("/api/orders", / (req, / es) => / res. json(orders); |
| 9 | 0:34.70 | 0.07s | cut | ? | Transisi | off beat (+221 ms); -24.0 LUFS; text: Every / every single day. / full stack / developer / builds / pp.get("/api/orders", / (req, / es) => / res. json(orders); |
| 10 | 0:34.77 | 0.07s | cut | ? | Transisi | off beat (-277 ms); -20.9 LUFS |
| 11 | 0:34.83 | 4.57s | cut | static | Ajakan belajar | off beat (-211 ms); -18.4 LUFS; "to build your own? Learn full -stack development at Seven Mentor."; text: Wantto / 4 / Wantto build / your own? / Full Stack / F / Full Stack / Development / — / Learn / Full Stack / Development / SevenMentor / Full Stack / Development / Full Stack / Development / Sevenivientor / F / Learn / Full Stack / Development |

## Transcript

You use API's a hundred times a day, but do you really know what they are? Ordering food, booking a cab, checking the weather. All of it runs on API's. Think of a restaurant. You're the customer, the kitchen is the server. And the waiter, that's the API. He takes your request to the kitchen and brings back the response. You never enter the kitchen. You don't need to. That's exactly how apps talk to servers. Every full-stack developer builds APIs every single day. Want to build your own? Learn full-stack development at Seven Mentor.

## On-screen text

- 0:00.00 to 0:00.50: You
- 0:00.50 to 0:00.75: You use
- 0:00.75 to 0:01.25: APIs
- 0:01.50 to 0:01.75: You
- 0:01.75 to 0:02.00: APis
- 0:02.00 to 0:02.25: 93 / tim
- 0:02.25 to 0:02.50: 100 / tim
- 0:02.50 to 0:03.00: You use / 100 / limes a day
- 0:03.00 to 0:03.25: But
- 0:03.25 to 0:03.75: But do
- 0:03.75 to 0:04.00: But do you
- 0:04.00 to 0:05.75: But do you / really know / what they are?
- 0:05.75 to 0:06.00: ou / y are?
- 0:06.00 to 0:07.00: Ordering food / Order #2741 / On its way to you / PI / d / On th / Cooking / Arriving in / e GET /orders/2741
- 0:07.00 to 0:07.25: Order #274 / Onits / Pla / d / ol / Arriving in / Driver arriving
- 0:07.25 to 0:07.50: booking a cab / Driver arrivi ig
- 0:07.50 to 0:08.25: booking a cab / @> / Driver arriving / e POST /rides
- 0:08.25 to 0:08.50: checking the / 9PM / Driver ar / TODAY / 28° / 9AM / 12 PM / 3PM / 6PM
- 0:08.50 to 0:09.75: checking the weather / 9PM / GET /weather / TODAY / 4 / 28° / 9AM / 12 PM / 3PM / 6PM
- 0:10.00 to 0:11.00: All of it runs / RS
- 0:11.00 to 0:12.00: All of it runs on / G-G / 4
- 0:12.25 to 0:12.50: Think
- 0:12.50 to 0:12.75: Think / £
- 0:12.75 to 0:13.00: Think of a
- 0:13.00 to 0:13.75: Think of a / restaurant.
- 0:14.25 to 0:21.50: a / THE RESTAURANT / YOU'RE THE / customer / THE WAITER / KITCHEN / the server
- 0:21.50 to 0:22.00: YOU'RE THE / © the server / fe) / customer / THE WAITER / API / CE) / KITCHEN
- 0:22.00 to 0:22.25: YOU'RE THE / je) / customer / THE WAITER / S / API / KITCHEN / the server
- 0:22.25 to 0:23.25: THE RESTAURANT / KITCHEN / the server / 7 / YOU'RE THE / fe) / customer / THE WAITER / API
- 0:23.25 to 0:23.50: THE RESTAURANT / YOU'RE THE / customer / THE WAITER / API / S / KITCHEN / the server
- 0:23.50 to 0:23.75: THE RESTAURANT / KITCHEN / the server / YOU'RE THE / customer / THE WAITER / API / ©
- 0:23.75 to 0:24.00: je) / customer
- 0:24.00 to 0:24.25: You
- 0:24.25 to 0:24.75: You never
- 0:24.75 to 0:27.00: You never / enter the kitchen. / You don't need to.
- 0:27.00 to 0:27.25: en / en.
- 0:27.25 to 0:27.75: That's
- 0:27.75 to 0:28.00: That's exactly / © / API
- 0:28.00 to 0:28.50: That's exactly how
- 0:28.50 to 0:28.75: That's exactly how / abbs / ©
- 0:28.75 to 0:30.00: That's exactly how / apps talk / to servers. / App / API / Server
- 0:30.00 to 0:30.25: That's exactly how / ipps talk / to / er
- 0:30.25 to 0:30.75: Every
- 0:30.75 to 0:31.00: full stac
- 0:31.00 to 0:31.25: full stack / dd,
- 0:31.25 to 0:32.50: Every / full stack / developer / builds
- 0:32.50 to 0:34.75: Every / every single day. / full stack / developer / builds / pp.get("/api/orders", / (req, / es) => / res. json(orders);
- 0:35.00 to 0:35.25: Wantto
- 0:35.25 to 0:36.25: 4 / Wantto build / your own?
- 0:36.50 to 0:37.00: Full Stack
- 0:37.00 to 0:37.75: F / Full Stack / Development / —
- 0:37.75 to 0:38.00: Learn / Full Stack / Development / SevenMentor
- 0:38.00 to 0:38.25: Full Stack / Development
- 0:38.25 to 0:38.50: Full Stack / Development / Sevenivientor
- 0:38.50 to 0:39.50: F / Learn / Full Stack / Development

## Arah adaptasi

Lihat [proposal integrasi](../Proposal_Integrasi.md). Belum ada remake yang dibuat.

## Batas pembacaan

Deteksi cut dapat menggabungkan perubahan grafis atau menganggap transisi sebagai shot terpisah. Gerak kamera adalah estimasi gerak gambar, bukan bukti gerak kamera fisik. OCR dan transkrip otomatis dapat salah. Toleransi dan chance audio tercantum di atas.
