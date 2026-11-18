import {AbsoluteFill, Composition, Img, staticFile} from 'remotion';

// A setup check, not an episode or reusable scene template.
const SetupCheck = () => (
  <AbsoluteFill style={{backgroundColor: '#0B0D0C', justifyContent: 'center', alignItems: 'center'}}>
    <Img src={staticFile('brand/logo-dukun-bursa-white.png')} style={{width: 240, height: 120, objectFit: 'contain'}} />
  </AbsoluteFill>
);

export const RemotionRoot = () => (
  <Composition id="SetupCheck" component={SetupCheck} durationInFrames={30} fps={30} width={1080} height={1920} />
);
