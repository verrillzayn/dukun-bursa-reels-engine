import {Audio} from '@remotion/media';
import {AbsoluteFill, Easing, Img, Interactive, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import captions from '../analysis/captions.json';
import {CaptionPlate, PaperGrain} from './Material';

const ink = '#0B0D0C';
const paper = '#F2F0E8';
const green = '#A5CA58';
const muted = '#AFB7AA';
const ease = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.bezier(0.16, 1, 0.3, 1)} as const;
const travel = {...ease, easing: Easing.bezier(0.65, 0, 0.35, 1)};

const OpeningCaptions = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const ms = frame / fps * 1000;
  const words = captions.filter(w => w.startMs >= (ms < 2740 ? 0 : 2740) && w.startMs < (ms < 2740 ? 2740 : 6140));
  return <div style={{position: 'absolute', top: 1550, left: 110, width: 860, minHeight: 140, fontFamily: 'Arial', fontSize: 47, fontWeight: 600, lineHeight: 1.35, textAlign: 'center', color: paper, textShadow: '0 3px 12px #000'}}>
    <CaptionPlate>{words.map(w => <span key={w.startMs} style={{color: ms >= w.startMs && ms < w.endMs ? green : paper, opacity: ms < w.startMs ? 0.65 : 1}}>{w.text}</span>)}</CaptionPlate>
  </div>;
};

export const OpeningArt = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  return <AbsoluteFill style={{backgroundColor: ink, color: paper, overflow: 'hidden'}}>
    <Interactive.Div name="Back wall parallax" style={{position: 'absolute', inset: -150, translate: interpolate(frame, [0, 0.9 * fps, 2.65 * fps, 3.7 * fps, 5.5 * fps, 6.14 * fps], ['35px 90px', '0px 0px', '0px 0px', '-60px -90px', '-60px -90px', '-110px -130px'], travel)}}>
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at 65% 40%, #354627 0%, #172116 36%, #0B0D0C 72%)'}} />
      <svg width="1380" height="2220" viewBox="0 0 1380 2220" style={{position: 'absolute', opacity: 0.5}}>
        <ellipse cx="750" cy="1050" rx="530" ry="690" fill="none" stroke="#6d8755" strokeWidth="2"/>
        <ellipse cx="750" cy="1050" rx="620" ry="800" fill="none" stroke="#59694c" strokeWidth="1"/>
        <path d="M40 410 H1170 V1810 H250 V680 H1320 M0 1910 L1380 250 M0 2020 L1380 360" fill="none" stroke="#79866c" strokeWidth="1" opacity="0.4"/>
        <path d="M90 720 H225 M150 660 V780 M1120 1590 H1260 M1190 1520 V1660" stroke={green} strokeWidth="3" opacity="0.65"/>
      </svg>
      <Img src={staticFile('brand/dark-grain.png')} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: 0.12, mixBlendMode: 'screen'}} />
    </Interactive.Div>

    <Interactive.Div name="Upper foreground bracket" style={{position: 'absolute', left: -100, top: 240, width: 250, height: 300, border: '42px solid #69843e', borderRight: 0, rotate: '-22deg', filter: 'blur(5px)', opacity: 0.65, translate: interpolate(frame, [0, 1.05 * fps, 2.6 * fps, 3.65 * fps, 6.14 * fps], ['-100px -220px', '0px 0px', '0px 0px', '-110px -190px', '-160px -260px'], travel)}} />
    <Interactive.Div name="Lower foreground bracket" style={{position: 'absolute', right: -140, bottom: 200, width: 320, height: 320, border: '66px solid #87a74e', borderLeft: 0, rotate: '32deg', filter: 'blur(10px)', opacity: 0.75, translate: interpolate(frame, [0, 1.15 * fps, 2.55 * fps, 3.8 * fps, 5.4 * fps, 6.14 * fps], ['160px 320px', '0px 0px', '0px 0px', '140px -260px', '140px -260px', '380px -430px'], travel)}} />

    <Interactive.Div name="Rupiah protected hero" style={{position: 'absolute', left: 340, top: 620, width: 560, height: 600,
      translate: interpolate(frame, [0, 0.8 * fps, 2.65 * fps, 3.75 * fps, 5.5 * fps, 6.14 * fps], ['160px 400px', '0px 0px', '0px 0px', '-490px -330px', '-490px -330px', '-760px -560px'], travel),
      scale: interpolate(frame, [0, 0.8 * fps, 2.65 * fps, 3.75 * fps], [1.38, 1, 1, 0.66], {...ease, output: 'perceptual-scale'}),
      rotate: interpolate(frame, [0, 0.85 * fps, 2.65 * fps, 3.75 * fps], ['15deg', '-7deg', '-7deg', '-17deg'], travel),
      filter: `blur(${interpolate(frame, [0, 0.65 * fps, 2.65 * fps, 3.65 * fps], [19, 0, 0, 3], ease)}px)`,
      opacity: interpolate(frame, [0, 0.25 * fps, 5.5 * fps, 6.14 * fps], [0.2, 1, 1, 0], ease)}}>
      <div style={{position: 'absolute', inset: '60px 15px 20px', borderRadius: '50%', background: '#000', filter: 'blur(45px)', translate: '30px 75px', opacity: 0.8}} />
      <svg width="560" height="600" viewBox="0 0 560 600" style={{position: 'absolute', overflow: 'visible'}}>
        <defs>
          <linearGradient id="opening-rim" x2="1" y2="1"><stop stopColor="#d0e6a7"/><stop offset=".3" stopColor="#41562c"/><stop offset=".6" stopColor="#aac879"/><stop offset="1" stopColor="#25381d"/></linearGradient>
          <radialGradient id="opening-face" cx="35%" cy="20%"><stop stopColor="#486036"/><stop offset="1" stopColor="#152310"/></radialGradient>
        </defs>
        <circle cx="291" cy="300" r="225" fill="#25311e" stroke="#394b29" strokeWidth="14"/>
        <circle cx="280" cy="280" r="225" fill="url(#opening-face)" stroke="url(#opening-rim)" strokeWidth="22"/>
        <circle cx="280" cy="280" r="197" fill="none" stroke="#8ca463" strokeWidth="2"/>
        <circle cx="280" cy="280" r="214" fill="none" stroke="#d6e8ae" strokeWidth="5" strokeDasharray="2 15" opacity=".7"/>
        <text x="280" y="328" textAnchor="middle" fontFamily="Georgia" fontSize="172" fill={paper}>Rp</text>
        <text x="280" y="407" textAnchor="middle" fontFamily="Arial" fontSize="19" letterSpacing="8" fill={green}>RUPIAH</text>
        <path d="M280 18 L502 100 V282 Q502 470 280 572 Q58 470 58 282 V100 Z" fill="none" stroke={green} strokeWidth="7" pathLength="1" strokeDasharray="1" strokeDashoffset={interpolate(frame, [1.15 * fps, 2.05 * fps], [1, 0], ease)}/>
        <path d="M459 89 L479 109 L519 62" fill="none" stroke={paper} strokeWidth="8" strokeLinecap="round" opacity={interpolate(frame, [1.75 * fps, 2.1 * fps], [0, 1], ease)}/>
      </svg>
    </Interactive.Div>

    <Interactive.Div name="Rupiah opening type" style={{position: 'absolute', top: 330, left: 100, width: 880, fontFamily: 'Georgia',
      translate: interpolate(frame, [0, 0.72 * fps, 2.65 * fps, 3.45 * fps], ['0px 170px', '0px 0px', '0px 0px', '-280px -220px'], travel),
      opacity: interpolate(frame, [0, 0.3 * fps, 2.65 * fps, 3.35 * fps], [0, 1, 1, 0], ease),
      filter: `blur(${interpolate(frame, [0, 0.6 * fps, 2.65 * fps, 3.4 * fps], [14, 0, 0, 10], ease)}px)`}}>
      <div style={{fontSize: 126, lineHeight: 1}}>Rupiah</div>
      <div style={{fontSize: 67, marginTop: 8, color: green, opacity: interpolate(frame, [1.15 * fps, 1.6 * fps], [0, 1], ease)}}>diselamatkan.</div>
    </Interactive.Div>

    <Interactive.Div name="Portfolio enters foreground and exits past lens" style={{position: 'absolute', left: 260, top: 740, width: 680, height: 680, transformOrigin: '65% 40%',
      translate: interpolate(frame, [2.55 * fps, 3.55 * fps, 5.4 * fps, 6.14 * fps], ['550px 650px', '0px 0px', '0px 0px', '-960px -580px'], travel),
      rotate: interpolate(frame, [2.55 * fps, 3.55 * fps, 5.4 * fps, 6.14 * fps], ['24deg', '7deg', '7deg', '-20deg'], travel),
      scale: interpolate(frame, [2.55 * fps, 3.55 * fps, 5.4 * fps, 6.14 * fps], [0.78, 1, 1, 2.8], {...travel, output: 'perceptual-scale'}),
      opacity: interpolate(frame, [2.55 * fps, 2.9 * fps], [0, 1], ease),
      filter: `blur(${interpolate(frame, [2.55 * fps, 3.4 * fps, 5.5 * fps, 6.14 * fps], [18, 0, 0, 24], ease)}px)`}}>
      <div style={{position: 'absolute', inset: 0, backgroundColor: '#858d79', rotate: '-5deg', translate: '-22px 24px', boxShadow: '15px 35px 50px #0009'}} />
      <div style={{position: 'absolute', inset: 0, backgroundColor: paper, color: ink, padding: 55, boxShadow: '10px 24px 30px #0007', fontFamily: 'Arial'}}>
        <PaperGrain creased strength={0.7}/>
        <div style={{fontSize: 27, letterSpacing: 5, borderBottom: '2px solid #89927e', paddingBottom: 22}}>PORTOFOLIO SAHAM</div>
        <div style={{fontFamily: 'Georgia', fontSize: 84, lineHeight: 1.08, marginTop: 38}}>Bisa jadi<br/>korban<span style={{color: '#8b5347'}}>?</span></div>
        <svg width="550" height="180" style={{position: 'absolute', left: 55, bottom: 65}}>
          <path d="M0 25 H550 M0 90 H550 M0 155 H550" stroke="#8d9781" strokeWidth="1"/>
          {Array.from({length: 12}, (_, i) => <rect key={i} x={(i % 4) * 137 + 8} y={34 + Math.floor(i / 4) * 42} width="108" height="28" rx="2" fill={i < 8 ? '#869766' : '#b69b86'} opacity={interpolate(frame, [3.15 * fps + i * 0.025 * fps, 3.55 * fps + i * 0.025 * fps], [0, 0.7], ease)}/>)}
          <text x="0" y="180" fontSize="18" letterSpacing="2" fill="#68705f">ILUSTRASI RISIKO · BUKAN DATA HARGA</text>
        </svg>
        <div style={{position: 'absolute', top: 290, right: -25, width: 12, height: 180, backgroundColor: '#9d6655', rotate: '15deg', opacity: interpolate(frame, [4.06 * fps, 4.6 * fps], [0, 0.8], ease)}} />
      </div>
    </Interactive.Div>

    <Interactive.Div name="Question handoff type" style={{position: 'absolute', left: 460, top: 350, fontFamily: 'Georgia', fontSize: 85, lineHeight: 1.04,
      translate: interpolate(frame, [2.74 * fps, 3.45 * fps, 5.4 * fps, 6.14 * fps], ['190px 120px', '0px 0px', '0px 0px', '-160px -200px'], travel),
      opacity: interpolate(frame, [2.74 * fps, 3.3 * fps, 5.45 * fps, 6.14 * fps], [0, 1, 1, 0], ease)}}>Tapi saham<br/><span style={{color: green}}>lo?</span></Interactive.Div>
    <Img src={staticFile('brand/logo-dukun-bursa-white.png')} style={{position: 'absolute', top: 75, left: 82, width: 175, height: 90, objectFit: 'contain'}} />
    <div style={{position: 'absolute', left: 85, bottom: 130, color: muted, fontFamily: 'Arial', fontSize: 22, letterSpacing: 3}}>DUKUN BURSA / 004</div>
    <OpeningCaptions />
  </AbsoluteFill>;
};

export const BiRateOpening = () => {
  const {fps} = useVideoConfig();
  return <AbsoluteFill style={{backgroundColor: '#000'}}>
    <Audio name="Original final narration unchanged at 1x" src={staticFile('episodes/004-bi-rate-6-persen/input/01a1ee9b-33af-7000-8c07-cc54e92bc4f1-1795004652744-6fba4cf3-be9a-4bab-aa69-04a3d54b7a3f-mono.wav')} playbackRate={1}/>
    <Sequence name="Scene 1 only — rupiah to portfolio" durationInFrames={Math.ceil(6.14 * fps)}><OpeningArt /></Sequence>
  </AbsoluteFill>;
};
