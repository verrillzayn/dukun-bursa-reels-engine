/** Mechanical frame math; scene timing remains an episode decision. */
export const frameAt = (seconds: number, fps: number): number => Math.round(seconds * fps);
export const frameRange = (startSeconds: number, endSeconds: number, fps: number) => {
  const from = frameAt(startSeconds, fps);
  const durationInFrames = frameAt(endSeconds, fps) - from;
  if (durationInFrames <= 0) throw new Error('Empty timeline range');
  return {from, durationInFrames};
};
