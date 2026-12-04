# Breakdown: f5e7b0c1e9abb325ad0e749ea04fab6a_720w.mp4

720x1280, 24 fps, 27.13 s. Camera motion measured with OpenCV LK + RANSAC (numpy fallback).

Pictures: [contact_sheet.jpg](contact_sheet.jpg), [shots_detail_01.jpg](shots_detail_01.jpg), [shots_detail_02.jpg](shots_detail_02.jpg), [timeline.png](timeline.png)

## At a glance

- **11 shots**, average 2.47 s (median 2.17 s, shortest 0.33 s, longest 7.17 s), 0.37 cuts per second.
- Average shot length by thirds of the video: 4.79 / 1.63 / 3.08 s.
- Cuts per 2 s window: 0 0 0 1 1 0 2 1 2 1 1 0 0 1
- Music: no steady beat (pulse clarity 0.05), 191 onsets, integrated loudness -14.3 LUFS, range 2.1 LU.
- **Cuts on sound:** 90.0% of cuts land within 125 ms of an onset; random cuts would score about 92.1%. Typical offset -23.5 ms (negative = cut comes before the sound).

## Hook: the first 2 seconds (measured)

- first cut s: 7.167
- cuts in first 2s: 0
- shot 1 camera: zoom in + tilt up + pan right > pan right > pan left + zoom out > pan right + zoom in
- motion first 2s vs rest: 0.75
- sound starts s: 0.0
- first onset s: 0.025
- loudness first 2s lufs: -21.9
- loudness rest lufs: -15.0

**Read (fill in after looking at the contact sheet):** what is the promise or question in frame one, what changes before 0.5 s, and what makes someone stay to 2 s?

## Beat map

| # | time | length | in | camera | what happens | audio |
|---|------|--------|----|--------|--------------|-------|
| 1 | 0:00.00 | 7.17s | start | 0:00.00 zoom in + tilt up + pan right (x2.673); 0:02.50 pan right; 0:03.83 pan left + zoom out (x0.485); 0:05.67 pan right + zoom in (x1.136) | _ | loudness jump 0:00.60, 0:03.80; -17.5 LUFS |
| 2 | 0:07.17 | 2.42s | cut | 0:07.17 pan right + zoom out (x0.715); 0:08.00 zoom in (x1.414) | _ | on beat (-36 ms); loudness jump 0:09.10; -14.8 LUFS |
| 3 | 0:09.58 | 3.00s | cut | tilt down + zoom out + pan right (handheld) (3.8%W/s, 14.3%H/s, x0.699, slows down) | _ | on beat (+0 ms); -13.8 LUFS |
| 4 | 0:12.58 | 0.83s | cut | tilt down + zoom in (34.8%H/s, x1.256, speeds up) | _ | on beat (-67 ms); -14.9 LUFS |
| 5 | 0:13.42 | 1.50s | cut | tilt down + zoom in (handheld) (71.4%H/s, x1.275, eases in and out) | _ | off beat (+237 ms); -16.6 LUFS |
| 6 | 0:14.92 | 2.17s | cut | 0:14.92 push in + pan left (x1.467); 0:15.50 zoom in (x1.12) | _ | on beat (+11 ms); -16.0 LUFS |
| 7 | 0:17.08 | 0.33s | cut | zoom out + tilt up (16.2%H/s, x0.882, steady) | _ | on beat (+41 ms); -15.5 LUFS |
| 8 | 0:17.42 | 0.58s | cut | pan left (33.4%W/s, speeds up) | _ | on beat (-26 ms); -15.4 LUFS |
| 9 | 0:18.00 | 3.00s | cut | 0:18.00 tilt down + pan right; 0:19.67 zoom in + pan right + tilt up + roll clockwise (x1.695) | _ | on beat (-23 ms); -13.9 LUFS |
| 10 | 0:21.00 | 5.58s | cut | 0:21.00 zoom in + pan right (x1.567); 0:22.00 pan right + tilt down + zoom in (x1.072); 0:25.42 tilt up + zoom in (x1.133) | _ | on beat (-5 ms); -14.1 LUFS |
| 11 | 0:26.58 | 0.58s | fade to black 10f | static | _ | on beat (-75 ms); -22.3 LUFS |

On-screen text was not checked (tesseract is not installed).

## Remake plan

_Fill this in after looking at the contact sheet, the detail sheet and the timeline. Use the measured numbers above; do not guess timings._

1. **Format:** 720x1280 at 24 fps, 27.13 s.
2. **What makes it work:** the two or three things a viewer would miss if they were gone.
3. **Shot list to build:** one line per shot: what is in frame, lens and camera height, start and end camera position (use the camera path in breakdown.json for keyframes), easing.
4. **Timing:** cut times to copy exactly, and which ones sit on the beat.
5. **Audio:** music tempo, where the loudness jumps are, voice or sound effects to match.
6. **Text and graphics:** what appears, when, and for how long.
7. **Check:** render, then compare side by side with `compare.py` at the same timestamps and fix the biggest difference first.
