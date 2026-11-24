# Breakdown: 5635c11bf633694e59c65a4246e17d8e_720w.mp4

720x1280, 30 fps, 20.83 s. Camera motion measured with OpenCV LK + RANSAC (numpy fallback).

Pictures: [contact_sheet.jpg](contact_sheet.jpg), [shots_detail.jpg](shots_detail.jpg), [timeline.png](timeline.png)

## At a glance

- **9 shots**, average 2.32 s (median 2.33 s, shortest 1.27 s, longest 3.2 s), 0.38 cuts per second.
- Average shot length by thirds of the video: 2.38 / 2.83 / 1.89 s.
- Cuts per 2 s window: 0 1 1 1 1 0 1 1 1 1 0
- Music: 206.7 BPM (pulse clarity 0.15), 66 onsets, integrated loudness -25.1 LUFS, range 6.1 LU.
- **Cuts on sound:** 50.0% of cuts land within 100 ms of an onset; random cuts would score about 54.8%. Typical offset 26.0 ms (negative = cut comes before the sound).
- **Cuts on the beat grid:** 62.5% (chance 66.1%).

## Hook: the first 2 seconds (measured)

- first cut s: 2.4
- cuts in first 2s: 0
- shot 1 camera: pull out + tilt down > zoom out
- motion first 2s vs rest: 0.64
- sound starts s: 0.02
- first onset s: 0.139
- loudness first 2s lufs: -33.8
- loudness rest lufs: -29.3

**Read (fill in after looking at the contact sheet):** what is the promise or question in frame one, what changes before 0.5 s, and what makes someone stay to 2 s?

## Beat map

| # | time | length | in | camera | what happens | audio |
|---|------|--------|----|--------|--------------|-------|
| 1 | 0:00.00 | 2.40s | start | 0:00.00 pull out + tilt down (x0.637); 0:00.80 zoom out (x0.775) | _ | loudness jump 0:00.60; -34.6 LUFS |
| 2 | 0:02.40 | 2.20s | cut | tilt down + zoom out + roll clockwise (handheld) (30.3%H/s, x0.636, slows down) | _ | on beat (-26 ms); loudness jump 0:02.40; -32.5 LUFS |
| 3 | 0:04.60 | 1.93s | cut | 0:04.60 pan right + roll clockwise + zoom out + tilt down (x0.746); 0:05.53 zoom out + roll clockwise + tilt down (x0.902) | _ | off beat (+138 ms); loudness jump 0:04.70; -27.0 LUFS |
| 4 | 0:06.53 | 3.00s | cut | 0:06.53 pull out + roll clockwise + pan right + tilt down (x0.758); 0:07.07 zoom out + tilt down + pan right + roll clockwise (x0.814); 0:07.87 zoom out + tilt down (x0.936); 0:08.53 static | _ | on beat (+85 ms); loudness jump 0:06.70, 0:09.50; -28.0 LUFS |
| 5 | 0:09.53 | 3.20s | cut | 0:09.53 zoom out + tilt down + roll counter-clockwise + pan left (x0.632); 0:10.20 zoom out + roll counter-clockwise (handheld) (x0.765); 0:11.67 zoom out + roll counter-clockwise (x0.84) | _ | off beat (-101 ms); loudness jump 0:11.30; -25.4 LUFS |
| 6 | 0:12.73 | 2.47s | cut | 0:12.73 zoom out + roll clockwise (x0.713); 0:13.80 roll clockwise + zoom out + tilt down (x0.885) | _ | on beat (-82 ms); loudness jump 0:13.30; -28.1 LUFS |
| 7 | 0:15.20 | 1.27s | cut | tilt down + zoom out + roll clockwise + pan left (6.3%W/s, 38.7%H/s, x0.706, slows down) | _ | off beat (+113 ms); loudness jump 0:15.20; -30.1 LUFS |
| 8 | 0:16.47 | 2.07s | cut | 0:16.47 zoom out + tilt down + pan left + roll clockwise (handheld) (x0.58); 0:17.80 zoom out (x0.949) | _ | on beat (-60 ms); loudness jump 0:17.00; -31.2 LUFS |
| 9 | 0:18.53 | 2.33s | cut | 0:18.53 zoom out + tilt down + roll clockwise (x0.683); 0:19.47 zoom out + tilt down + roll clockwise (x0.891); 0:20.27 zoom out (x0.954) | _ | on beat (-63 ms); loudness jump 0:19.20; -34.1 LUFS |

On-screen text was not checked (tesseract is not installed).

## Remake plan

_Fill this in after looking at the contact sheet, the detail sheet and the timeline. Use the measured numbers above; do not guess timings._

1. **Format:** 720x1280 at 30 fps, 20.83 s.
2. **What makes it work:** the two or three things a viewer would miss if they were gone.
3. **Shot list to build:** one line per shot: what is in frame, lens and camera height, start and end camera position (use the camera path in breakdown.json for keyframes), easing.
4. **Timing:** cut times to copy exactly, and which ones sit on the beat.
5. **Audio:** music tempo, where the loudness jumps are, voice or sound effects to match.
6. **Text and graphics:** what appears, when, and for how long.
7. **Check:** render, then compare side by side with `compare.py` at the same timestamps and fix the biggest difference first.
