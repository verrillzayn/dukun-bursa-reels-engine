import {Audio} from '@remotion/media';
import {AbsoluteFill, Easing, Img, Interactive, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import type {Caption} from '@remotion/captions';
import captionData from '../analysis/captions.json';
import {CaptionPlate, InkGrain} from './Material';

const ink = '#0B0D0C';
const paper = '#F2F0E8';
const green = '#A5CA58';
const muted = '#AFB7AA';
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const captions: Caption[] = captionData;
// Absolute narration seconds. No trim or speed changes belong in this sample.
const pages = [86.22, 89.32, 90.7, 93.48, 96.12, 97.52, 98.78, 101.32, 103.44, 105.92, 107.96, 109.96];

const SampleCaptions = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const ms = (frame / fps + 86.2) * 1000;
  const page = pages.findIndex((s, i) => ms >= s * 1000 && ms < (pages[i + 1] ?? s) * 1000);
  const words = captions.filter(w => page >= 0 && w.startMs >= pages[page] * 1000 && w.startMs < pages[page + 1] * 1000);
  return <div style={{position: 'absolute', top: 1540, left: 100, width: 880, minHeight: 140, textAlign: 'center', fontFamily: 'Arial', fontSize: 46, lineHeight: 1.35, fontWeight: 600}}>
    {words.length > 0 && <CaptionPlate>{words.map(w => <span key={w.startMs} style={{color: ms >= w.startMs && ms < w.endMs ? green : paper, opacity: ms < w.startMs ? 0.65 : 1}}>{w.text}</span>)}</CaptionPlate>}
  </div>;
};

export const Mechanism = ({embedded = false}: {embedded?: boolean}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps + 86.2;
  const reveal = (start: number, end = start + 0.6) => interpolate(t, [start, end], [0, 1], clamp);
  const travel = interpolate(t, [86.2, 87.3, 92.9, 94.2, 95.8, 97, 102.6, 104.2], [100, 0, 0, 650, 650, 900, 900, 1350], {...clamp, easing: Easing.bezier(0.65, 0, 0.35, 1)});
  const data = reveal(103.44, 104.3);
  return <AbsoluteFill style={{backgroundColor: ink, color: paper, fontFamily: 'Arial', overflow: 'hidden', opacity: embedded ? 1 : interpolate(t, [86.2, 86.6, 109.6, 109.96], [0, 1, 1, 0], clamp), clipPath: embedded ? `inset(${interpolate(t, [86.2, 86.7], [100, 0], clamp)}% 0 0 0)` : undefined}}>
    <AbsoluteFill style={{backgroundImage: 'radial-gradient(ellipse at 70% 40%, #263221 0%, transparent 65%), repeating-linear-gradient(0deg, transparent 0px, transparent 79px, #ffffff08 80px)', opacity: 0.7}} />
    <InkGrain/>
    {embedded && <>
      <Img src={staticFile('brand/dark-grain.png')} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: 0.1, mixBlendMode: 'screen'}}/>
      <svg width="1080" height="1920" style={{position: 'absolute', opacity: 0.2, translate: `0px ${interpolate(t, [86.2, 94.2, 104.2], [80, -60, -150], clamp)}px`}}><ellipse cx="670" cy="900" rx="550" ry="720" fill="none" stroke={green} strokeWidth="2"/><path d="M65 260 H1010 V1450 H140 M0 1370 L1080 500" stroke={muted} strokeWidth="1" fill="none"/></svg>
    </>}
    <Img src={staticFile('brand/logo-dukun-bursa-white.png')} style={{position: 'absolute', left: 80, top: 72, width: 175, height: 90, objectFit: 'contain'}} />
    <div style={{position: 'absolute', top: 106, right: 82, fontSize: 23, letterSpacing: 4, color: muted}}>BAURAN KEBIJAKAN</div>
    <Interactive.Div name="Camera follows control lines" style={{position: 'absolute', inset: 0, translate: `0px ${travel}px`}}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{position: 'absolute', top: -1350, overflow: 'visible'}}>
        <defs>
          <linearGradient id="metal" x2="1" y2="1"><stop stopColor="#687062"/><stop offset="0.4" stopColor="#30372e"/><stop offset="1" stopColor="#161c16"/></linearGradient>
          <pattern id="tread" width="22" height="30" patternUnits="userSpaceOnUse"><path d="M0 10 H22" stroke="#0B0D0C" strokeWidth="8"/></pattern>
        </defs>
        <g opacity={1 - data * (embedded ? 1 : 0.8)}>
          <path d="M350 2510 V1740 Q350 1680 260 1680 H90 V1065 H135" fill="none" stroke="#6b7563" strokeWidth="9"/>
          <path d="M720 2510 V1890 Q720 1810 820 1810 V1200" fill="none" stroke={green} strokeWidth="9"/>
          <path d="M720 2510 V1890 Q720 1810 820 1810 V1200" fill="none" stroke={paper} strokeWidth="4" pathLength="1" strokeDasharray="1" strokeDashoffset={1 - reveal(91.82, 96.8)}/>
          <g opacity={reveal(93.48)} transform="translate(0 70)">
            <circle cx="260" cy="995" r="125" fill="#151e13" stroke={green} strokeWidth="3"/>
            <text x="260" y="1028" textAnchor="middle" fill={paper} fontFamily="Georgia" fontSize="95">Rp</text>
            <text x="260" y="1215" textAnchor="middle" fill={paper} fontSize="36">Stabilitas rupiah</text>
            <text x="260" y="1270" textAnchor="middle" fill={muted} fontSize="29">BI-Rate 6%</text>
          </g>
          <g opacity={reveal(96.12)}>
            <path d="M575 1190 L790 1085 L1005 1190 Z" fill="url(#metal)" stroke={muted} strokeWidth="3"/>
            <rect x="600" y="1205" width="380" height="295" rx="12" fill="#1d251b" stroke="#66735d" strokeWidth="3"/>
            <text x="790" y="1172" textAnchor="middle" fill={paper} fontSize="37">BANK</text>
            <rect x="638" y="1260" width="118" height="180" rx="6" fill={ink} stroke={muted} strokeWidth="2"/>
            <rect x="643" y={1265 + reveal(97.52, 98.6) * 17} width="108" height={170 - reveal(97.52, 98.6) * 17} fill="#6f8751"/>
            <line x1="632" x2="762" y1="1282" y2="1282" stroke={paper} strokeDasharray="6 7"/>
            <text x="785" y="1320" fill={paper} fontSize="40">9% → 8%</text>
            <text x="785" y="1370" fill={muted} fontSize="26">GWM BUK</text>
            <text x="790" y="1554" textAnchor="middle" fill={paper} fontSize="28">Efektif 1 Nov 2026</text>
            <text x="790" y="1600" textAnchor="middle" fill={muted} fontSize="25">Sumber: BI, RDG Oktober 2026</text>
          </g>
          <g opacity={reveal(98.78)}>
            <path d="M450 1480 H530 V1410 H600" fill="none" stroke={green} strokeWidth="5" strokeDasharray="12 9"/>
            <text x="450" y="1417" textAnchor="end" fill={green} fontSize="43">KLM</text>
            <text x="450" y="1462" textAnchor="end" fill={muted} fontSize="25">Kanal insentif</text>
            <text x="450" y="1502" textAnchor="end" fill={muted} fontSize="25">terpisah</text>
          </g>
        </g>
        <g opacity={reveal(101.32)}>
          <path d="M970 1320 H1030 V550 H810" fill="none" stroke={green} strokeWidth="8"/>
          <circle cx={interpolate(t, [101.32, 102.1, 103.44, 104.2], [970, 1030, 1030, 810], clamp)} cy={interpolate(t, [101.32, 102.1, 103.44, 104.2], [1320, 1320, 550, 550], clamp)} r="15" fill={paper}/>
        </g>
        <g opacity={data} transform="translate(0 180)">
          <path d="M140 1070 V880 L230 820 V880 L330 820 V1070 Z M440 1070 V910 H590 V1070 M700 1070 V860 L790 800 L880 860 V1070" fill="#1f2c1b" stroke="#637952" strokeWidth="4"/>
          <path d="M100 1090 H950 M330 1000 H440 M590 1000 H700" stroke={green} strokeWidth="5"/>
          {[190, 260, 480, 550, 740, 820].map(x => <rect key={x} x={x} y="940" width="24" height="38" fill="#8fa86d"/>)}
        </g>
        <g opacity={1 - reveal(93, 94)}>
          <rect x="160" y="2540" width="770" height="115" rx="20" fill="url(#metal)" stroke="#687062" strokeWidth="3"/>
          {[200, 890].map(x => <g key={x}><circle cx={x} cy="2595" r="18" fill={ink} stroke={muted} strokeWidth="3"/><path d={`M${x - 9} 2595 h18`} stroke={muted} strokeWidth="3"/></g>)}
        </g>
      </svg>
      <Interactive.Div name="Brake pedal stability" style={{position: 'absolute', left: 220, top: 740, width: 270, height: 460, rotate: `${interpolate(t, [90.9, 91.22, 91.55], [-9, 5, 0], clamp)}deg`, transformOrigin: '50% 100%', opacity: 1 - reveal(93, 94), filter: 'drop-shadow(22px 30px 12px #0008)'}}>
        <div style={{position: 'absolute', left: 110, top: 240, width: 46, height: 230, background: 'linear-gradient(90deg,#20291e,#6b7563,#20291e)'}} />
        <div style={{height: 260, borderRadius: 28, border: `3px solid ${muted}`, background: 'repeating-linear-gradient(0deg,#3b4437 0px,#3b4437 16px,#20271d 17px,#20271d 28px)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 74, fontWeight: 800}}>REM</div>
        <div style={{position: embedded ? 'absolute' : 'relative', top: embedded ? -60 : undefined, width: '100%', marginTop: embedded ? 0 : 25, textAlign: 'center', fontSize: 31, color: muted}}>Stabilitas</div>
      </Interactive.Div>
      <Interactive.Div name="Accelerator liquidity" style={{position: 'absolute', left: 620, top: 660, width: 220, height: 540, rotate: `${interpolate(t, [91.5, 91.82, 92.25], [10, -5, 0], clamp)}deg`, transformOrigin: '50% 100%', opacity: reveal(89.5) * (1 - reveal(93, 94)), filter: 'drop-shadow(22px 30px 12px #0008)'}}>
        <div style={{position: 'absolute', left: 90, top: 330, width: 42, height: 220, background: 'linear-gradient(90deg,#20291e,#6b7563,#20291e)'}} />
        <div style={{height: 340, borderRadius: 28, border: `3px solid ${green}`, background: 'repeating-linear-gradient(0deg,#576f39 0px,#576f39 16px,#334626 17px,#334626 28px)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 67, fontWeight: 800}}>GAS</div>
        <div style={{position: embedded ? 'absolute' : 'relative', top: embedded ? -60 : undefined, width: '100%', marginTop: embedded ? 0 : 25, textAlign: 'center', fontSize: 31, color: green}}>Likuiditas</div>
      </Interactive.Div>
    </Interactive.Div>
    <div style={{position: 'absolute', top: 310, left: 100, right: 100, fontFamily: 'Georgia', fontSize: 76, lineHeight: 1.1, opacity: 1 - reveal(93, 93.5)}}>Dua kendali.<br/><span style={{color: green}}>Satu sistem.</span></div>
    <Interactive.Div name="October credit data" style={{position: 'absolute', top: 360, left: 90, width: 900, opacity: data, translate: `0px ${interpolate(t, [103.44, 104.4], [90, 0], clamp)}px`}}>
      <div style={{fontSize: 32, letterSpacing: 5, color: green}}>PERTUMBUHAN KREDIT</div>
      <div style={{fontFamily: 'Georgia', fontSize: 184, letterSpacing: -9, marginTop: 30}}>13,21<span style={{fontSize: 100}}>%</span></div>
      <div style={{fontSize: 40, marginTop: 10}}>Oktober 2026 · yoy</div>
      <div style={{fontSize: 28, color: muted, marginTop: 28}}>Data sebelum keputusan BI 18 November</div>
      <div style={{fontSize: 25, color: muted, marginTop: 38}}>Sumber: Bank Indonesia · RDG 18 Nov 2026</div>
    </Interactive.Div>
    <div style={{position: 'absolute', bottom: 130, left: 85, fontSize: 21, color: muted, letterSpacing: 2}}>DUKUN BURSA <span style={{opacity: 0.45}}> / ILUSTRASI MEKANISME</span></div>
    <SampleCaptions />
  </AbsoluteFill>;
};

export const BiRateSample = () => {
  const {fps} = useVideoConfig();
  return <AbsoluteFill style={{backgroundColor: '#000'}}>
    <Audio
      name="Original narration 135.38 seconds at 1x"
      src={staticFile('episodes/004-bi-rate-6-persen/input/01a1ee9b-33af-7000-8c07-cc54e92bc4f1-1795004652744-6fba4cf3-be9a-4bab-aa69-04a3d54b7a3f-mono.wav')}
      playbackRate={1}
    />
    <Sequence name="Shots 12–14 sample only" from={86.2 * fps} durationInFrames={Math.ceil(109.96 * fps) - 86.2 * fps}><Mechanism /></Sequence>
  </AbsoluteFill>;
};
