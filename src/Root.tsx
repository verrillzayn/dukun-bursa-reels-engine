import {AbsoluteFill, Composition, Img, staticFile} from 'remotion';
import {KastaUangReview} from '../episodes/003-kasta-uang-likuiditas/implementation/Opening';
import {BiRateSample} from '../episodes/004-bi-rate-6-persen/implementation/Sample';
import {BiRateOpening} from '../episodes/004-bi-rate-6-persen/implementation/Opening';
import {BiRateReview} from '../episodes/004-bi-rate-6-persen/implementation/Episode';
import {BiRateRedesign} from '../episodes/004-bi-rate-6-persen/implementation/RedesignOpening';
import {GlobalSelloffSample} from '../episodes/005-misteri-kejatuhan-pasar-global/implementation/ValuationSample';
import {GlobalSelloffReview} from '../episodes/005-misteri-kejatuhan-pasar-global/implementation/Episode';

// A setup check, not an episode or reusable scene template.
const SetupCheck = () => (
  <AbsoluteFill style={{backgroundColor: '#0B0D0C', justifyContent: 'center', alignItems: 'center'}}>
    <Img src={staticFile('brand/logo-dukun-bursa-white.png')} style={{width: 240, height: 120, objectFit: 'contain'}} />
  </AbsoluteFill>
);

export const RemotionRoot = () => (
  <>
  <Composition id="SetupCheck" component={SetupCheck} durationInFrames={30} fps={30} width={1080} height={1920} />
  <Composition id="GlobalSelloffSample" component={GlobalSelloffSample} durationInFrames={3818} fps={30} width={1080} height={1920} />
  <Composition id="GlobalSelloffReview" component={GlobalSelloffReview} durationInFrames={3818} fps={30} width={1080} height={1920} />
  <Composition id="BiRateSample" component={BiRateSample} durationInFrames={4062} fps={30} width={1080} height={1920} />
  <Composition id="BiRateOpening" component={BiRateOpening} durationInFrames={4062} fps={30} width={1080} height={1920} />
  <Composition id="BiRateReview" component={BiRateReview} durationInFrames={4062} fps={30} width={1080} height={1920} />
  <Composition id="BiRateRedesign" component={BiRateRedesign} durationInFrames={4062} fps={30} width={1080} height={1920} />
  <Composition id="KastaUangReview" component={KastaUangReview} durationInFrames={4227} fps={30} width={1080} height={1920} />
  </>
);
