import {AbsoluteFill, Composition, Img, staticFile} from 'remotion';
import {KastaUangReview} from '../episodes/003-kasta-uang-likuiditas/implementation/Opening';
import {BiRateReview} from '../episodes/004-bi-rate-6-persen/implementation/Episode';
import {BiRateRedesign} from '../episodes/004-bi-rate-6-persen/implementation/RedesignOpening';
import {GlobalSelloffReview} from '../episodes/005-misteri-kejatuhan-pasar-global/implementation/Episode';
import {GlobalSelloffPart2Review} from '../episodes/006-global-selloff-part-2/implementation/Episode';
import {GlobalSelloffPart3Sample} from '../episodes/007-global-selloff-part-3/implementation/CurrencySample';
import {GlobalSelloffPart3Review} from '../episodes/007-global-selloff-part-3/implementation/Episode';
import {MsciMechanismSample} from '../episodes/008-msci-klarifikasi/implementation/MechanismSample';
import {MsciKlarifikasiReview} from '../episodes/008-msci-klarifikasi/implementation/Episode';
import {RupiahPart1} from '../episodes/009-misteri-kejatuhan-rupiah-part-1/implementation/Episode';
import {RupiahPart1Redesign} from '../episodes/009-misteri-kejatuhan-rupiah-part-1/implementation/RedesignEpisode';
import {IhsgPersimpangan} from '../episodes/010-ihsg-di-persimpangan/implementation/Episode';
import {IhsgEpisode11} from '../episodes/011-ihsg-di-persimpangan/implementation/Episode';

// A setup check, not an episode or reusable scene template.
const SetupCheck = () => (
  <AbsoluteFill style={{backgroundColor: '#0B0D0C', justifyContent: 'center', alignItems: 'center'}}>
    <Img src={staticFile('brand/logo-dukun-bursa-white.png')} style={{width: 240, height: 120, objectFit: 'contain'}} />
  </AbsoluteFill>
);

export const RemotionRoot = () => (
  <>
  <Composition id="IhsgEpisode11" component={IhsgEpisode11} durationInFrames={5231} fps={30} width={1080} height={1920} />
  <Composition id="IhsgPersimpangan" component={IhsgPersimpangan} durationInFrames={5135} fps={30} width={1080} height={1920} />
  <Composition id="RupiahPart1Redesign" component={RupiahPart1Redesign} durationInFrames={4696} fps={30} width={1080} height={1920} />
  <Composition id="RupiahPart1" component={RupiahPart1} durationInFrames={4696} fps={30} width={1080} height={1920} />
  <Composition id="MsciKlarifikasiReview" component={MsciKlarifikasiReview} durationInFrames={4186} fps={30} width={1080} height={1920} />
  <Composition id="MsciMechanismSample" component={MsciMechanismSample} durationInFrames={4186} fps={30} width={1080} height={1920} />
  <Composition id="SetupCheck" component={SetupCheck} durationInFrames={30} fps={30} width={1080} height={1920} />
  <Composition id="GlobalSelloffPart3Sample" component={GlobalSelloffPart3Sample} durationInFrames={3828} fps={30} width={1080} height={1920} />
  <Composition id="GlobalSelloffPart3Review" component={GlobalSelloffPart3Review} durationInFrames={3828} fps={30} width={1080} height={1920} />
  <Composition id="GlobalSelloffPart2Review" component={GlobalSelloffPart2Review} durationInFrames={4417} fps={30} width={1080} height={1920} />
  <Composition id="GlobalSelloffReview" component={GlobalSelloffReview} durationInFrames={3818} fps={30} width={1080} height={1920} />
  <Composition id="BiRateReview" component={BiRateReview} durationInFrames={4062} fps={30} width={1080} height={1920} />
  <Composition id="BiRateRedesign" component={BiRateRedesign} durationInFrames={4062} fps={30} width={1080} height={1920} />
  <Composition id="KastaUangReview" component={KastaUangReview} durationInFrames={4227} fps={30} width={1080} height={1920} />
  </>
);
