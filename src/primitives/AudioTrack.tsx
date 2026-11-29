import {Html5Audio, Loop, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
/** Loop length belongs to the track, fade length to the composition. */
export const BackgroundTrack = ({src, loopFrames, volume, fadeInFrames = 0, fadeOutFrames = 0}: {
  src: string; loopFrames: number; volume: number; fadeInFrames?: number; fadeOutFrames?: number;
}) => {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  if (!Number.isInteger(loopFrames) || loopFrames < 1) throw new Error('loopFrames must be positive');
  const inGain = fadeInFrames > 0 ? Math.min(1, Math.max(0, frame / fadeInFrames)) : 1;
  const outGain = fadeOutFrames > 0 ? Math.min(1, Math.max(0, (durationInFrames - 1 - frame) / fadeOutFrames)) : 1;
  return <Loop durationInFrames={loopFrames}><Html5Audio src={staticFile(src)} volume={volume * Math.min(inGain, outGain)}/></Loop>;
};
