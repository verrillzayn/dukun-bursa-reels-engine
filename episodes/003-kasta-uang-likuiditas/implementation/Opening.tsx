import {Audio} from '@remotion/media';
import {AbsoluteFill, Easing, Img, Interactive, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import captions from '../analysis/captions.json';
import {RemainingScenes} from './Scenes';

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const ease = {...clamp, easing: Easing.bezier(0.22, 1, 0.36, 1)};

const EditorialDecor = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  return <AbsoluteFill style={{pointerEvents: 'none'}}>
    <div style={{position: 'absolute', inset: 55, border: '1px solid #A5CA5829', borderRadius: '46% / 3%'}} />
    <Interactive.Div name="Ghost money lettering" style={{position: 'absolute', left: -120, top: 1040, fontFamily: 'Georgia', fontStyle: 'italic', fontSize: 480, color: '#F2F0E8', opacity: 0.035, rotate: '-12deg', translate: interpolate(frame, [0, 11.3 * fps, 14.5 * fps], ['0px 90px', '120px -60px', '-100px -450px'], ease)}}>Uang</Interactive.Div>
    <Interactive.Div name="Orbital linework" style={{position: 'absolute', left: -460, top: 100, width: 1700, height: 1700, rotate: interpolate(frame, [0, 18 * fps], ['-25deg', '18deg'], clamp), translate: interpolate(frame, [0, 18 * fps], ['0px 0px', '80px -130px'], clamp)}}>
      <svg width="1700" height="1700" viewBox="0 0 1700 1700"><ellipse cx="850" cy="850" rx="760" ry="370" fill="none" stroke="#A5CA58" strokeWidth="2" opacity="0.22"/><ellipse cx="850" cy="850" rx="530" ry="810" fill="none" stroke="#AFB7AA" strokeWidth="1" opacity="0.14"/></svg>
    </Interactive.Div>
    <Interactive.Div name="Upper cropped cross" style={{position: 'absolute', left: 880, top: -60, width: 260, height: 260, rotate: interpolate(frame, [0, 6 * fps, 11.5 * fps, 14 * fps], ['-18deg', '-6deg', '14deg', '55deg'], ease), translate: interpolate(frame, [0, 6 * fps, 12 * fps], ['80px -80px', '0px 0px', '35px -100px'], ease), opacity: 0.55, filter: 'blur(3px)'}}><div style={{position: 'absolute', width: 260, height: 72, top: 94, background: '#83AD39'}}/><div style={{position: 'absolute', height: 260, width: 72, left: 94, background: '#83AD39'}}/></Interactive.Div>
    <Interactive.Div name="Near lens lower cross" style={{position: 'absolute', left: -160, top: 1480, width: 430, height: 430, rotate: interpolate(frame, [0, 8 * fps, 11.2 * fps, 12.5 * fps], ['-25deg', '-8deg', '12deg', '60deg'], ease), translate: interpolate(frame, [0, 8 * fps, 11.2 * fps, 12.5 * fps], ['0px 120px', '60px 0px', '70px -70px', '-500px -750px'], ease), filter: 'blur(12px)', opacity: 0.34}}><div style={{position: 'absolute', width: 430, height: 110, top: 160, background: '#A5CA58'}}/><div style={{position: 'absolute', height: 430, width: 110, left: 160, background: '#A5CA58'}}/></Interactive.Div>
    <div style={{position: 'absolute', left: 950, top: 360, fontFamily: 'Arial', fontSize: 22, color: '#AFB7AA', letterSpacing: 5, writingMode: 'vertical-rl', opacity: 0.4}}>UANG + KREDIT + ARUS</div>
    <div style={{position: 'absolute', left: 70, top: 1440, width: 150, height: 38, opacity: 0.18, background: 'repeating-linear-gradient(90deg,#A5CA58 0px 2px,transparent 2px 6px, #A5CA58 6px 7px,transparent 7px 13px)'}} />
  </AbsoluteFill>;
};

const OpeningCaptions = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const ms = frame / fps * 1000;
  const words = captions.filter(w => w.startMs < 17500);
  const index = words.findIndex(w => ms >= w.startMs && ms < w.endMs);
  if (index < 0) return null;
  let sentenceStart = index;
  while (sentenceStart > 0 && !/[.!?]$/.test(words[sentenceStart - 1].text)) sentenceStart--;
  const start = sentenceStart + Math.floor((index - sentenceStart) / 4) * 4;
  const page = [];
  for (const word of words.slice(start, start + 4)) {
    page.push(word);
    if (/[.!?]$/.test(word.text)) break;
  }
  return <div style={{position: 'absolute', bottom: 200, left: 90, right: 90, textAlign: 'center', fontFamily: 'Arial', fontSize: 46, lineHeight: 1.5, color: '#F2F0E8'}}>
    <span style={{background: '#0B0D0C', padding: '14px 18px', boxDecorationBreak: 'clone'}}>
      {page.map(w => <span key={w.startMs} style={{color: ms >= w.startMs && ms < w.endMs ? '#A5CA58' : '#F2F0E8', fontWeight: ms >= w.startMs && ms < w.endMs ? 700 : 400}}>{w.text}</span>)}
    </span>
  </div>;
};

const Opening = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  return <AbsoluteFill style={{backgroundColor: '#0B0D0C', color: '#F2F0E8', overflow: 'hidden'}}>
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 70% 40%, #293226 0%, #0B0D0C 67%)'}} />
    <Img src={staticFile('brand/dark-grain.png')} style={{position: 'absolute', width: '100%', height: '100%', objectFit: 'cover', opacity: 0.13}} />
    <Interactive.Div name="Background market grid" style={{position: 'absolute', inset: -200, opacity: 0.12, backgroundImage: 'linear-gradient(#AFB7AA 1px, transparent 1px),linear-gradient(90deg,#AFB7AA 1px,transparent 1px)', backgroundSize: '120px 120px', translate: interpolate(frame, [0, 18 * fps], ['0px 0px', '-100px 65px'], clamp)}} />
    <EditorialDecor />
    <Img name="Dukun Bursa identity" src={staticFile('brand/logo-dukun-bursa-white.png')} style={{position: 'absolute', left: 84, top: 85, width: 210, height: 105, objectFit: 'contain'}} />

    <Interactive.Div name="Chart and funding camera" style={{position: 'absolute', inset: 0, translate: interpolate(frame, [0, 2.6 * fps, 4.5 * fps, 5.4 * fps, 8.5 * fps, 10.7 * fps, 12.3 * fps], ['0px 70px', '0px 15px', '-25px -20px', '0px 0px', '0px -380px', '-25px -415px', '100px -600px'], ease), scale: interpolate(frame, [0, 2.6 * fps, 4.5 * fps, 5.4 * fps, 8.5 * fps, 11.2 * fps, 12.3 * fps], [1.06, 1, 1.035, 1, 0.93, 0.97, 0.82], ease), opacity: interpolate(frame, [11.2 * fps, 12.2 * fps], [1, 0], ease)}}>
      <Interactive.Div name="Opening question" style={{position: 'absolute', top: 300, left: 92, fontFamily: 'Georgia', fontSize: 106, lineHeight: 1.05, letterSpacing: -5, opacity: interpolate(frame, [0, 0.6 * fps, 6 * fps, 7.2 * fps], [0, 1, 1, 0], ease), translate: interpolate(frame, [0, 0.8 * fps], ['0px 55px', '0px 0px'], ease)}}>
        Saham bagus.<br /><span style={{color: '#A5CA58', fontStyle: 'italic'}}>Kok seret?</span>
      </Interactive.Div>
      <div style={{position: 'absolute', top: 655, left: 100, width: 870, height: 530, borderBottom: '2px solid #6A7564', borderLeft: '2px solid #6A7564'}}>
        <div style={{position: 'absolute', top: -55, left: 0, fontFamily: 'Arial', fontSize: 24, letterSpacing: 4, color: '#AFB7AA'}}>PERGERAKAN HARGA · ILUSTRASI</div>
        <svg width="870" height="530" viewBox="0 0 870 530" style={{overflow: 'visible'}}>
          <defs><linearGradient id="chartShade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#A5CA58" stopOpacity="0.25"/><stop offset="1" stopColor="#A5CA58" stopOpacity="0"/></linearGradient></defs>
          <path d="M0 410 L100 360 L180 385 L270 260 L350 300 L440 140 L510 170 L570 110 L620 205 L680 195 L725 280 L770 264 L820 315 L860 310 L860 530 L0 530Z" fill="url(#chartShade)" />
          <path d="M0 410 L100 360 L180 385 L270 260 L350 300 L440 140 L510 170 L570 110 L620 205 L680 195 L725 280 L770 264 L820 315 L860 310" fill="none" stroke="#A5CA58" strokeWidth="9" strokeLinejoin="round" pathLength="1" strokeDasharray="1" strokeDashoffset={interpolate(frame, [0, 4.4 * fps], [1, 0], clamp)} />
          <circle cx="860" cy="310" r={interpolate(frame, [3.6 * fps, 4.4 * fps, 5 * fps, 5.5 * fps, 6.2 * fps], [7, 17, 9, 14, 8], clamp)} fill="#F2F0E8" opacity={interpolate(frame, [3.5 * fps, 4.4 * fps], [0, 1], clamp)} />
          <circle cx="860" cy="310" r={interpolate(frame, [4.4 * fps, 6.3 * fps], [15, 100], clamp)} fill="none" stroke="#A5CA58" strokeWidth="3" opacity={interpolate(frame, [4.4 * fps, 4.7 * fps, 6.3 * fps], [0, 0.7, 0], clamp)} />
        </svg>
      </div>
      <Img name="Mascot inspecting market" src={staticFile('brand/mascot-pointing.png')} style={{position: 'absolute', left: 560, top: 850, width: 430, height: 550, objectFit: 'contain', filter: 'drop-shadow(0 28px 24px #0008)', translate: interpolate(frame, [0, 1.3 * fps, 7 * fps, 9 * fps], ['150px 60px', '0px 0px', '0px 0px', '160px 130px'], ease), opacity: interpolate(frame, [7 * fps, 8.6 * fps], [1, 0.25], ease)}} />
      <Interactive.Div name="Funding channel" style={{position: 'absolute', left: 100, top: 1310, width: 870, height: 220, opacity: interpolate(frame, [5.3 * fps, 7.8 * fps], [0, 1], ease)}}>
        <div style={{fontFamily: 'Arial', fontSize: 30, letterSpacing: 5, color: '#AFB7AA', marginBottom: 35}}>ALIRAN PENDANAAN</div>
        <svg width="870" height="140" viewBox="0 0 870 140">
          <path d="M0 70H870" stroke="#46533D" strokeWidth="70" />
          <path d="M0 70H870" stroke="#11180F" strokeWidth="48" />
          <path d="M0 70H870" stroke="#A5CA58" strokeWidth="24" strokeDasharray="70 45" strokeDashoffset={-interpolate(frame, [5 * fps, 8.6 * fps, 11.2 * fps], [0, 650, 710], clamp)} opacity={interpolate(frame, [8.6 * fps, 11.1 * fps], [0.95, 0.25], clamp)} />
          <g style={{transformOrigin: '590px 70px', rotate: interpolate(frame, [8.6 * fps, 10.7 * fps], ['0deg', '78deg'], ease)}}><rect x="570" y="5" width="40" height="130" rx="8" fill="#F2F0E8"/><circle cx="590" cy="70" r="12" fill="#0B0D0C"/></g>
        </svg>
      </Interactive.Div>
    </Interactive.Div>

    <Interactive.Div name="Liquidity flowing object" style={{position: 'absolute', left: 80, top: 310, width: 920, height: 1060, opacity: interpolate(frame, [11.15 * fps, 11.75 * fps, 14.15 * fps, 14.6 * fps], [0, 1, 1, 0], ease), translate: interpolate(frame, [11.15 * fps, 11.85 * fps, 12.2 * fps, 14.6 * fps], ['0px 70px', '0px 15px', '0px 0px', '0px -15px'], ease), rotate: interpolate(frame, [11.15 * fps, 12.2 * fps, 14.6 * fps], ['-3deg', '0deg', '0deg'], ease)}}>
      <svg width="920" height="1060" viewBox="0 0 920 1060">
        <defs><radialGradient id="liquidGlass" cx="30%" cy="25%" r="80%"><stop offset="0" stopColor="#D2E8A4" stopOpacity="0.38"/><stop offset="0.5" stopColor="#83AD39" stopOpacity="0.08"/><stop offset="1" stopColor="#A5CA58" stopOpacity="0.25"/></radialGradient><linearGradient id="liquidFill" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#D7E8AB"/><stop offset="0.55" stopColor="#A5CA58"/><stop offset="1" stopColor="#436419"/></linearGradient><clipPath id="orbClip"><circle cx="460" cy="400" r="260"/></clipPath></defs>
        <ellipse cx="460" cy="730" rx="240" ry="34" fill="#000" opacity="0.35"/>
        <circle cx="460" cy="400" r="300" fill="none" stroke="#A5CA58" strokeWidth="1" opacity="0.3"/>
        <circle cx="460" cy="400" r="260" fill="url(#liquidGlass)" stroke="#D7E8AB" strokeOpacity="0.45" strokeWidth="3"/>
        <g clipPath="url(#orbClip)"><path d="M-500 420 Q-350 340 -200 420 T100 420 T400 420 T700 420 T1000 420 T1300 420 V900H-500Z" fill="url(#liquidFill)" style={{translate: interpolate(frame, [11 * fps, 14.7 * fps], ['0px 20px', '-110px 0px'], clamp)}}/><path d="M-500 460 Q-350 380 -200 460 T100 460 T400 460 T700 460 T1000 460 T1300 460" fill="none" stroke="#F2F0E8" strokeWidth="3" opacity="0.35" style={{translate: interpolate(frame, [11 * fps, 14.7 * fps], ['-100px 10px', '0px 0px'], clamp)}}/></g>
        <path d="M280 250 Q340 170 460 180" fill="none" stroke="#F2F0E8" strokeWidth="12" strokeLinecap="round" opacity="0.35"/>
        <path d="M-100 750 C100 750 110 180 460 110 C820 30 900 600 1050 600" fill="none" stroke="#A5CA58" strokeWidth="3" strokeDasharray="8 16" strokeDashoffset={-interpolate(frame, [11 * fps, 14.7 * fps], [0, 70], clamp)} opacity="0.25"/>
        <circle cx="460" cy="110" r="12" fill="#F2F0E8"/>
      </svg>
    </Interactive.Div>
    <Interactive.Div name="Liquidity reveal" style={{position: 'absolute', left: 60, right: 60, top: 990, opacity: interpolate(frame, [11.7 * fps, 12.12 * fps, 14.1 * fps, 14.65 * fps], [0, 1, 1, 0], ease), translate: interpolate(frame, [11.7 * fps, 12.2 * fps, 12.5 * fps, 14.65 * fps], ['0px 30px', '0px 0px', '0px 0px', '0px 0px'], ease), scale: interpolate(frame, [11.7 * fps, 12.25 * fps, 12.65 * fps, 14.65 * fps], [0.98, 1, 1, 1], ease), filter: `blur(${interpolate(frame, [11.7 * fps, 12.15 * fps], [4, 0], ease)}px)`}}>
      <div style={{fontFamily: 'Arial', fontSize: 28, letterSpacing: 7, textAlign: 'center', color: '#AFB7AA'}}>YANG MENGALIR DI BALIK PASAR</div>
      <div style={{fontFamily: 'Georgia', fontStyle: 'italic', fontSize: 154, letterSpacing: -7, textAlign: 'center', marginTop: 20, color: '#A5CA58', textShadow: '0 8px 35px #000'}}>Likuiditas.</div>
    </Interactive.Div>

    <Interactive.Div name="Four money aggregates title" style={{position: 'absolute', inset: 0, backgroundColor: '#F2F0E8', color: '#0B0D0C', translate: interpolate(frame, [14.1 * fps, 15.1 * fps], ['0px 1920px', '0px 0px'], ease)}}>
      <div style={{position: 'absolute', inset: 55, border: '1px solid #0B0D0C33', borderRadius: '48% / 3%'}}/>
      <div style={{position: 'absolute', left: -300, top: 240, width: 1500, height: 900, border: '2px solid #83AD3955', borderRadius: '50%', rotate: '-32deg', translate: interpolate(frame, [14.1 * fps, 18 * fps], ['0px 80px', '50px -60px'], clamp)}}/>
      <div style={{position: 'absolute', left: 330, top: 180, fontFamily: 'Georgia', fontStyle: 'italic', fontSize: 330, color: '#0B0D0C', opacity: 0.04, rotate: '-10deg'}}>Uang</div>
      <div style={{position: 'absolute', left: -80, top: 250, fontFamily: 'Georgia', fontSize: 1050, lineHeight: 1, color: '#A5CA58', translate: interpolate(frame, [14.5 * fps, 15.4 * fps, 17.6 * fps], ['-140px 100px', '15px -10px', '0px -35px'], ease)}}>4</div>
      <div style={{position: 'absolute', left: 420, top: 720, fontFamily: 'Georgia', fontSize: 132, letterSpacing: -6, lineHeight: 0.95}}>Kasta<br /><i>uang.</i></div>
      <div style={{position: 'absolute', left: 100, right: 100, top: 1320, display: 'flex', justifyContent: 'space-between', fontFamily: 'Arial', fontSize: 44, borderTop: '2px solid #0B0D0C', paddingTop: 28}}><span>M0</span><span>M1</span><span>M2</span><span>M3</span></div>
      <div style={{position: 'absolute', left: 100, top: 1450, fontFamily: 'Arial', fontSize: 25, color: '#49533E'}}>Definisi mengikuti negara masing-masing.</div>
    </Interactive.Div>
    <OpeningCaptions />
  </AbsoluteFill>;
};

export const KastaUangReview = () => {
  const {fps} = useVideoConfig();
  const transitions = [18, 20.2, 27.3, 37.3, 45.4, 49.6, 58, 65.4, 71.7, 83.4, 89.9, 95.8, 109.4, 118.8, 127.2];
  const sfx = [
    {at: 11.45, id: 'whoosh-slow-medium', file: 'whooshes/whoosh-slow-medium.wav', duration: 1.002, sync: 0.438, volume: 0.71},
    {at: 14.55, id: 'whoosh-slow-medium', file: 'whooshes/whoosh-slow-medium.wav', duration: 1.002, sync: 0.438, volume: 0.71},
    {at: 21.8, id: 'writing-marker-draw', file: 'writing-and-drawing/writing-marker-draw.wav', duration: 0.483, sync: 0, volume: 0.89},
    {at: 22.9, id: 'money-coin-drop', file: 'money/money-coin-drop.wav', duration: 0.681, sync: 0.01, volume: 0.71},
    {at: 40.6, id: 'mechanical-latch-light', file: 'mechanical/mechanical-latch-light.wav', duration: 0.112, sync: 0.052, volume: 0.79},
    {at: 76.5, id: 'data-number-land', file: 'data/data-number-land.wav', duration: 0.233, sync: 0.011, volume: 0.79},
    {at: 90.6, id: 'money-notes', file: 'money/money-notes.wav', duration: 0.808, sync: 0, volume: 0.71},
    {at: 105.2, id: 'mechanical-switch-light', file: 'mechanical/mechanical-switch-light.wav', duration: 0.032, sync: 0.01, volume: 0.79},
    {at: 118.2, id: 'money-card-tap', file: 'money/money-card-tap.wav', duration: 0.274, sync: 0.113, volume: 0.71},
  ];
  const transitionCues = transitions.map((at) => ({at: at + 0.375, id: 'whoosh-medium-soft', file: 'whooshes/whoosh-medium-soft.wav', duration: 0.543, sync: 0.229, volume: 0.71}));
  return <AbsoluteFill style={{backgroundColor: '#000'}}>
    <Audio name="Original final narration full length" src={staticFile('episodes/003-kasta-uang-likuiditas/input/01a1ed42-2a64-7000-88d9-8a0657f9103e-1794982045322-8df72afd-59d2-4cfb-8c22-eb83c2a81df8-mono.wav')} />
    <Audio name="Sound4Stock marimba background music" src={staticFile('audio/backgorund-music/sound4stock-marimba-cinematic-background-473499.mp3')} volume={0.05} loop />
    {sfx.concat(transitionCues).map((cue) => <Sequence key={`${cue.id}-${cue.at}`} from={Math.round((cue.at - cue.sync) * fps)} durationInFrames={Math.ceil(cue.duration * fps)}>
      <Audio name={`SFX ${cue.id}`} src={staticFile(`audio/sfx-kit-main/sounds/${cue.file}`)} volume={cue.volume} />
    </Sequence>)}
    <Sequence name="Scene 01 opening review" durationInFrames={Math.round(18.55 * fps)}><Opening /></Sequence>
    <RemainingScenes />
  </AbsoluteFill>;
};
