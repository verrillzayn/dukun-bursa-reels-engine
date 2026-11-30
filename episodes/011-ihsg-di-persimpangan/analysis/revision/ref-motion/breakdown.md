# Breakdown: 744fbcb95c1911a40123c81fcb3af7d8_720w.mp4

720x1080, 24 fps, 14.98 s. Camera motion measured with OpenCV LK + RANSAC (numpy fallback).

Pictures: [contact_sheet.jpg](contact_sheet.jpg), [shots_detail.jpg](shots_detail.jpg), [timeline.png](timeline.png)

## At a glance

- **1 shots**, average 15.0 s (median 15.0 s, shortest 15.0 s, longest 15.0 s), 0.0 cuts per second.
- Average shot length by thirds of the video: 15.0 / - / - s.
- Cuts per 2 s window: 0 0 0 0 0 0 0 0
- Music: 130.0 BPM (pulse clarity 0.53), 52 onsets, integrated loudness -25.3 LUFS, range 5.2 LU.

## Hook: the first 2 seconds (measured)

- cuts in first 2s: 0
- shot 1 camera: jerky moves > zoom out + tilt down + pan right > pan right (handheld) > zoom out + tilt up + pan right > zoom out
- sound starts s: 0.26
- first onset s: 0.262
- loudness first 2s lufs: -36.3
- loudness rest lufs: -28.5

**Read (fill in after looking at the contact sheet):** what is the promise or question in frame one, what changes before 0.5 s, and what makes someone stay to 2 s?

## Beat map

| # | time | length | in | camera | what happens | audio |
|---|------|--------|----|--------|--------------|-------|
| 1 | 0:00.00 | 15.00s | start | 0:00.00 jerky moves; 0:03.50 zoom out + tilt down + pan right (x0.656); 0:04.42 pan right (handheld); 0:06.58 zoom out + tilt up + pan right (x0.566); 0:07.25 zoom out (x0.52) | _ | loudness jump 0:00.30; -29.5 LUFS |

On-screen text was not checked (tesseract is not installed).

## Remake plan

_Fill this in after looking at the contact sheet, the detail sheet and the timeline. Use the measured numbers above; do not guess timings._

1. **Format:** 720x1080 at 24 fps, 14.98 s.
2. **What makes it work:** the two or three things a viewer would miss if they were gone.
3. **Shot list to build:** one line per shot: what is in frame, lens and camera height, start and end camera position (use the camera path in breakdown.json for keyframes), easing.
4. **Timing:** cut times to copy exactly, and which ones sit on the beat.
5. **Audio:** music tempo, where the loudness jumps are, voice or sound effects to match.
6. **Text and graphics:** what appears, when, and for how long.
7. **Check:** render, then compare side by side with `compare.py` at the same timestamps and fix the biggest difference first.
