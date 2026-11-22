import {Audio} from '@remotion/media';
import {AbsoluteFill, Easing, Img, Interactive, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import captions from '../analysis/captions.json';

const charcoal = '#121413';
const white = '#F0EFE8';
const lime = '#A5CA58';
const gray = '#93988F';
const red = '#CB8779';
const settle = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.bezier(0.22, 1, 0.36, 1)} as const;
const travel = {...settle, easing: Easing.bezier(0.65, 0, 0.35, 1)};

const RedesignCaptions = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const ms = frame / fps * 1000;
  const ranges = [[0, 2740], [2740, 4060], [4060, 6140], [6140, 7560], [7560, 9480], [9480, 10900], [10900, 12033], [12033, 14292]];
  const range = ranges.find(([start, end]) => ms >= start && ms < end);
  if (!range) return null;
  const words = captions.filter(w => w.startMs >= range[0] && w.startMs < range[1]);
  return <div style={{position: 'absolute', left: 110, top: 1580, width: 860, textAlign: 'center', fontSize: 43, lineHeight: 1.4, fontWeight: 500, color: white}}>
    {words.map(w => <span key={w.startMs} style={{color: ms >= w.startMs && ms < w.endMs ? lime : white, opacity: ms < w.startMs ? 0.56 : 1}}>{w.text}</span>)}
  </div>;
};

const RedesignWorld = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  // Holds share keys with camera destinations; local action follows camera arrival.
  const keys = [0, 0.65, 2.55, 3.35, 5.15, 6.15, 9.48, 10.22, 13.2, 14.3].map(t => t * fps);
  const fx = interpolate(frame, keys, [540, 540, 540, 1540, 1540, 1040, 1040, 1040, 1040, 1040], travel);
  const fy = interpolate(frame, keys, [820, 820, 820, 820, 820, 1750, 1750, 1980, 1980, 1980], travel);
  const zoom = interpolate(frame, keys, [1.17, 1.08, 1.08, 1.02, 1.02, 0.94, 0.94, 0.89, 0.89, 0.89], travel);
  return <Interactive.Div name="Shared world camera - protection, exposure, facts" style={{position: 'absolute', width: 2200, height: 2900, transformOrigin: '0 0', transform: `translate(${540 - fx * zoom}px, ${920 - fy * zoom}px) scale(${zoom})`}}>
    <svg width="2200" height="2900" style={{position: 'absolute'}}>
      <path d="M540 1140 H1540 M1040 1140 V1400" stroke="#363B35" strokeWidth="2" fill="none"/>
      <path d="M1040 1440 V2530" stroke="#40463D" strokeWidth="2"/>
      <path d="M640 2010 H1440" stroke="#40463D" strokeWidth="2"/>
    </svg>

    <Interactive.Div name="Rupiah protection closes before focus handoff" style={{position: 'absolute', left: 190, top: 480, width: 700, height: 680, opacity: interpolate(frame, [5.3 * fps, 6.15 * fps], [1, 0], travel)}}>
      <div style={{position: 'absolute', top: 18, width: '100%', textAlign: 'center', fontSize: 27, letterSpacing: 6, color: gray}}>MATA UANG</div>
      <div style={{position: 'absolute', top: 140, width: '100%', textAlign: 'center', fontFamily: 'Georgia', fontSize: 252, lineHeight: 1, letterSpacing: -17}}>Rp</div>
      <svg width="700" height="680" style={{position: 'absolute'}}>
        <Interactive.Path name="Protective perimeter" d="M350 95 L600 190 V370 Q600 510 350 625 Q100 510 100 370 V190 Z" fill="none" stroke={lime} strokeWidth="7" pathLength="1" strokeDasharray="1" strokeDashoffset={interpolate(frame, [0, 1.72 * fps], [0.98, 0], settle)}/>
        <path d="M318 530 L341 553 L388 501" stroke={white} strokeWidth="7" fill="none" strokeLinecap="round" pathLength="1" strokeDasharray="1" strokeDashoffset={interpolate(frame, [1.72 * fps, 2.08 * fps], [1, 0], settle)}/>
      </svg>
    </Interactive.Div>

    <Interactive.Div name="Stock exposure follows the spoken pivot" style={{position: 'absolute', left: 1170, top: 480, width: 740, height: 680, opacity: interpolate(frame, [5.3 * fps, 6.15 * fps], [1, 0], travel)}}>
      <div style={{textAlign: 'center', marginTop: 18, fontSize: 27, letterSpacing: 6, color: gray}}>PASAR MODAL</div>
      <div style={{position: 'absolute', top: 160, width: '100%', textAlign: 'center', fontSize: 138, fontWeight: 700, letterSpacing: -7}}>SAHAM</div>
      <svg width="740" height="680" style={{position: 'absolute'}}>
        <path d="M90 360 H335 M405 360 H650" stroke="#656E5F" strokeWidth="7"/>
      </svg>
      <Interactive.Div name="Exposed support gives way on korban" style={{position: 'absolute', left: 335, top: 357, width: 70, height: 7, backgroundColor: red, translate: interpolate(frame, [4.35 * fps, 4.84 * fps], ['0px 0px', '0px 75px'], settle), rotate: interpolate(frame, [4.35 * fps, 4.84 * fps], ['0deg', '18deg'], settle)}}/>
      <div style={{position: 'absolute', top: 390, width: '100%', textAlign: 'center', fontFamily: 'Georgia', fontSize: 154, color: red, opacity: interpolate(frame, [3.98 * fps, 4.4 * fps], [0, 1], settle), translate: interpolate(frame, [3.98 * fps, 4.4 * fps], ['0px 22px', '0px 0px'], settle)}}>?</div>
      <div style={{position: 'absolute', top: 620, width: '100%', textAlign: 'center', fontSize: 19, letterSpacing: 2, color: gray}}>ILUSTRASI RISIKO</div>
    </Interactive.Div>

    <Interactive.Div name="BI source excerpt and policy value" style={{position: 'absolute', left: 640, top: 1430, width: 800, height: 550, backgroundColor: charcoal}}>
      <div style={{fontSize: 26, letterSpacing: 4, color: gray}}>BANK INDONESIA / 18 NOV 2026</div>
      <div style={{marginTop: 48, fontSize: 42, fontWeight: 500}}>BI-Rate</div>
      <div style={{position: 'absolute', top: 128, left: -8, fontSize: 238, letterSpacing: -14, fontWeight: 600, lineHeight: 1, fontVariantNumeric: 'tabular-nums'}}>
        <span style={{color: white}}>6</span><span style={{fontSize: 116, letterSpacing: -5, color: lime}}>,00%</span>
      </div>
      <div style={{position: 'absolute', top: 385, fontFamily: 'Georgia', fontSize: 33, lineHeight: 1.5, width: 800}}>
        <svg width="800" height="70" style={{position: 'absolute', left: -7, top: 0}}>
          <defs><clipPath id="bi-marker-reveal"><rect width={interpolate(frame, [8.56 * fps, 9.06 * fps], [0, 640], settle)} height="70"/></clipPath></defs>
          <path d="M3 17 L625 14 L633 48 L8 52 Z" fill="#667D39" opacity="0.66" clipPath="url(#bi-marker-reveal)"/>
        </svg>
        <span style={{position: 'relative'}}>Naik 25 bps menjadi 6,00%</span>
      </div>
      <div style={{position: 'absolute', top: 463, fontSize: 22, color: gray}}>Kutipan rilis BI · 18 November 2026</div>
    </Interactive.Div>

    <Interactive.Div name="Independent market fact - no causal arrow" style={{position: 'absolute', left: 640, top: 2080, width: 800, height: 500, backgroundColor: charcoal, opacity: interpolate(frame, [9.48 * fps, 10.22 * fps], [0.08, 1], travel)}}>
      <div style={{fontSize: 26, letterSpacing: 4, color: gray}}>BURSA EFEK INDONESIA / PENUTUPAN</div>
      <div style={{marginTop: 44, fontSize: 42, fontWeight: 500}}>IHSG</div>
      <div style={{position: 'absolute', left: -5, top: 120, display: 'flex', alignItems: 'baseline', color: red, fontWeight: 600, lineHeight: 1, fontVariantNumeric: 'tabular-nums'}}>
        <span style={{fontSize: 180, letterSpacing: -12}}>−1,07</span><span style={{fontSize: 100, letterSpacing: -6}}>%</span>
      </div>
      <div style={{position: 'absolute', top: 337, fontFamily: 'Georgia', fontSize: 32, lineHeight: 1.5, width: 800}}>
        <svg width="800" height="70" style={{position: 'absolute', left: -7, top: 0}}>
          <defs><clipPath id="ihsg-marker-reveal"><rect width={interpolate(frame, [11.55 * fps, 12.12 * fps], [0, 764], settle)} height="70"/></clipPath></defs>
          <path d="M4 18 L755 14 L761 48 L7 51 Z" fill="#795148" opacity="0.7" clipPath="url(#ihsg-marker-reveal)"/>
        </svg>
        <span style={{position: 'relative'}}>Ditutup di zona merah, melemah 1,07%</span>
      </div>
      <div style={{position: 'absolute', top: 417, fontSize: 22, color: gray}}>Kutipan Bloomberg Technoz · 18 November 2026</div>
    </Interactive.Div>
  </Interactive.Div>;
};

export const BiRateRedesign = () => {
  const {fps} = useVideoConfig();
  return <AbsoluteFill style={{backgroundColor: charcoal, color: white, fontFamily: 'Arial', overflow: 'hidden'}}>
    <Audio name="Original narration unchanged, full source, 1x" src={staticFile('episodes/004-bi-rate-6-persen/input/01a1ee9b-33af-7000-8c07-cc54e92bc4f1-1795004652744-6fba4cf3-be9a-4bab-aa69-04a3d54b7a3f-mono.wav')} playbackRate={1}/>
    <Audio name="Existing background music and gain" src={staticFile('audio/backgorund-music/mmaudio-start-somewhere-good-512524.mp3')} volume={0.025} loop/>
    <Sequence name="Protection closes - existing latch" from={Math.round(1.72 * fps)} durationInFrames={fps}><Audio src={staticFile('audio/sfx-kit-main/sounds/mechanical/mechanical-latch-light.wav')} volume={0.09}/></Sequence>
    <Sequence name="Spoken pivot - existing soft whoosh" from={Math.round(2.55 * fps)} durationInFrames={Math.ceil(0.55 * fps)}><Audio src={staticFile('audio/sfx-kit-main/sounds/whooshes/whoosh-medium-soft.wav')} volume={0.2}/></Sequence>
    <Sequence name="Pause to factual comparison - existing soft whoosh" from={Math.round(5.15 * fps)} durationInFrames={Math.ceil(0.55 * fps)}><Audio src={staticFile('audio/sfx-kit-main/sounds/whooshes/whoosh-medium-soft.wav')} volume={0.2}/></Sequence>
    <Sequence name="BI marker - existing highlighter" from={Math.round(8.56 * fps)} durationInFrames={Math.ceil(0.5 * fps)}><Audio src={staticFile('audio/sfx-kit-main/sounds/writing-and-drawing/writing-highlighter.wav')} playbackRate={0.85} volume={0.3}/></Sequence>
    <Sequence name="IHSG marker - existing highlighter" from={Math.round(11.55 * fps)} durationInFrames={Math.ceil(0.57 * fps)}><Audio src={staticFile('audio/sfx-kit-main/sounds/writing-and-drawing/writing-highlighter.wav')} playbackRate={0.85} volume={0.3}/></Sequence>
    <Sequence name="Redesigned opening through sentence end" durationInFrames={Math.ceil(14.29 * fps)}>
      <RedesignWorld/>
      <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 220, backgroundColor: charcoal}}/>
      <Img src={staticFile('brand/logo-dukun-bursa-white.png')} style={{position: 'absolute', left: 82, top: 72, width: 175, height: 90, objectFit: 'contain'}}/>
      <div style={{position: 'absolute', right: 85, top: 107, fontSize: 23, color: gray, letterSpacing: 3}}>004</div>
      <div style={{position: 'absolute', left: 0, top: 1520, width: 1080, height: 400, backgroundColor: charcoal}}/>
      <RedesignCaptions/>
    </Sequence>
  </AbsoluteFill>;
};
