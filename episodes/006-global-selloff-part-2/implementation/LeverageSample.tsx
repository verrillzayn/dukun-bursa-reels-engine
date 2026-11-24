import type {CSSProperties} from 'react';
import {AbsoluteFill, Audio, Easing, Img, Interactive, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import captions from '../analysis/sample-captions.json';
import {DarkBackground} from './DarkBackground';

// Episode controls: seconds refer to the original audio, never a retimed copy.
const START = 69;
const END = 96.2;
const INK = '#10130F';
const PAPER = '#F2F0E8';
const GREEN = '#A5CA58';
const LOSS = '#F05248';
const MUTED = '#AFB7AA';
const UNIT = 23;
const LEFT = 190;
const DEBT_WIDTH = 20 * UNIT;
const label: CSSProperties = {position: 'absolute', margin: 0, fontVariantNumeric: 'tabular-nums'};
const move = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.bezier(0.65, 0, 0.25, 1)} as const;
const enter = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)} as const;

const SampleCaptions = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const ms = (frame / fps + START) * 1000;
  const active = captions.findIndex(w => ms >= w.startMs && ms < w.endMs);
  const prior = captions.reduce((last, w, i) => w.startMs <= ms ? i : last, -1);
  const index = active >= 0 ? active : prior;
  if (index < 0 || ms > captions[captions.length - 1].endMs + 220) return null;
  const page = captions.slice(Math.floor(index / 5) * 5, Math.floor(index / 5) * 5 + 5);
  return <div style={{position: 'absolute', left: 95, top: 1570, width: 890, fontSize: 46, lineHeight: 1.5, textAlign: 'center'}}>
    <span style={{backgroundColor: INK, padding: '10px 14px', boxDecorationBreak: 'clone'}}>
      {page.map(w => <span key={w.startMs} style={{color: ms >= w.startMs && ms < w.endMs ? INK : PAPER, backgroundColor: ms >= w.startMs && ms < w.endMs ? GREEN : 'transparent', padding: '3px 1px'}}>{w.text}</span>)}
    </span>
  </div>;
};

const AccountingWorld = ({leadIn = 0}: {leadIn?: number}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps - leadIn;
  // Funding -> loss -> residual equity -> conditional collateral requirement.
  const keys = [-7, -0.7, 0.7, 1, 3.4, 5.1, 7.8, 8.6, 12.2, 13.1, 16.1, 17.1, 19.7, 21.2, 26.7, 27.2];
  const cx = interpolate(t, keys, [535, 535, leadIn ? 535 : 700, leadIn ? 535 : 700, 535, 535, 535, 535, 535, 600, 600, 600, 600, 1660, 1660, 1660], move);
  const cy = interpolate(t, keys, [1030, 1030, 1030, 1030, 880, 880, 880, 880, 880, 950, 950, 940, 940, 950, 950, 950], move);
  const zoom = interpolate(t, keys, [1, 1, 1.28, 1.28, 1, 1, 1, 1.04, 1.04, 1.05, 1.05, 1.05, 1.05, 1, 1, 1], move);
  const borrowed = interpolate(t, leadIn ? [-4.4, -3.5] : [3.2, 4.05], [0, 1], enter);
  const own = interpolate(t, leadIn ? [-5.5, -4.7] : [1.55, 2.35], [0, 1], enter);
  const total = interpolate(t, [5.1, 6.1], [0, 1], enter);
  const drop = interpolate(t, [8.85, 10.7], [0, 3], move);
  const residual = interpolate(t, [13.5, 14.65], [0, 3], move);
  const loss = interpolate(t, [17.6, 18.55], [0, 1], enter);
  const handoff = interpolate(t, [19.7, 21.2], [0, 1], move);
  const accounting = interpolate(t, [19.8, 21.2], [1, 0.12], move);
  const collateral = interpolate(t, [20.1, 21.4], [0, 1], enter);
  const request = interpolate(t, [23.2, 24.4], [0, 1], enter);
  const marginTitle = interpolate(t, [25.2, 26.2], [0, 1], enter);
  const currentEquity = 10 - residual;

  return <Interactive.Div name="Connected leverage and collateral world" style={{position: 'absolute', width: 2450, height: 1800, transformOrigin: '0 0', transform: `translate(${540 - cx * zoom}px, ${870 - cy * zoom}px) scale(${zoom})`}}>
    <div style={{...label, left: 190, top: 420, fontFamily: 'Georgia', fontSize: 137, opacity: leadIn ? interpolate(t, [-6.94, -6.4, -0.7, -0.2], [0, 1, 1, 0], enter) : 0}}>Leverage</div>
    <svg width="2450" height="1800" style={{position: 'absolute', inset: 0}}>
      <defs>
        <pattern id="debt-hatch" width="22" height="22" patternUnits="userSpaceOnUse" patternTransform="rotate(-35)"><line x1="0" y1="0" x2="0" y2="22" stroke={INK} strokeWidth="3" opacity="0.2"/></pattern>
        <filter id="account-contact" x="-20%" y="-25%" width="160%" height="170%"><feDropShadow dx="0" dy="14" stdDeviation="8" floodColor="#000000" floodOpacity="0.28"/></filter>
      </defs>
      {/* Quiet ledger rules preserve context without decorative text. */}
      <g opacity="0.12" stroke="#68735D" strokeWidth="1">
        <path d="M60 610 H2240 M60 940 H2240 M60 1240 H2240 M160 310 V1480 M920 310 V1480"/>
      </g>
      <g opacity={accounting}>
        <path d="M190 925 H880 M190 913 V937 M880 913 V937" stroke={MUTED} strokeWidth="2" opacity={total}/>
        <path d="M190 1230 H880 M190 1218 V1242 M880 1218 V1242" stroke={MUTED} strokeWidth="2"/>
        <rect x={LEFT} y="650" width={30 * UNIT} height="220" fill="none" stroke={MUTED} strokeWidth="2" strokeDasharray="8 8" opacity={total * 0.55}/>
        <rect x={LEFT} y="650" width={(30 - drop) * UNIT} height="220" fill={PAPER} opacity={total} filter="url(#account-contact)"/>
        <rect x={LEFT + (30 - drop) * UNIT} y={650 - drop * 26} width={drop * UNIT} height="220" fill={LOSS} opacity={total * Math.min(drop, 1) * 0.7}/>
        <path d={`M${LEFT + (30 - drop) * UNIT} 630 V895`} stroke={LOSS} strokeWidth="3" opacity={Math.min(drop, 1)}/>
        <rect x={LEFT} y={990 + (1 - borrowed) * 90} width={DEBT_WIDTH} height="210" fill={PAPER} opacity={borrowed} filter="url(#account-contact)"/>
        <rect x={LEFT} y={990 + (1 - borrowed) * 90} width={DEBT_WIDTH} height="210" fill="url(#debt-hatch)" opacity={borrowed}/>
        <path d="M190 963 V975 M190 969 H650 M650 963 V975" stroke={MUTED} strokeWidth="2" opacity={borrowed}/>
        <rect x="650" y="990" width={10 * UNIT} height="210" fill="none" stroke={GREEN} strokeDasharray="7 7" strokeWidth="2" opacity={loss * (1 - handoff)}/>
        <rect x={650 + currentEquity * UNIT} y="990" width={residual * UNIT} height="210" fill={LOSS} opacity={residual > 0 ? 0.2 * (1 - handoff) : 0}/>
        <path d="M435 1190 V1370 H727 V1220" fill="none" stroke={MUTED} strokeWidth="2" opacity={loss * 0.4}/>
      </g>
      {/* The same equity block travels to become the collateral example. */}
      <rect x={650 + handoff * 825} y={990 - handoff * 10 + (1 - own) * 100} width={currentEquity * UNIT + handoff * (360 - currentEquity * UNIT)} height={210 - handoff * 10} fill={GREEN} opacity={own} filter="url(#account-contact)"/>
      <g opacity={collateral}>
        <path d="M1370 1200 H2040" stroke={MUTED} strokeWidth="2"/>
        <path d="M1370 740 H2040" stroke={PAPER} strokeDasharray="13 10" strokeWidth="3"/>
        <path d="M1870 765 V955 M1858 765 H1882 M1858 955 H1882" stroke={LOSS} strokeWidth="4"/>
        <rect x="1475" y="740" width="360" height="240" fill="none" stroke={LOSS} strokeDasharray="10 9" strokeWidth="2" opacity={request}/>
        <path d="M2110 845 H1925 l22 -15 M1925 845 l22 15" fill="none" stroke={PAPER} strokeWidth="4" pathLength="1" strokeDasharray="1" strokeDashoffset={1 - request}/>
      </g>
    </svg>

    <Interactive.Div name="Investment asset value" style={{...label, left: LEFT, top: 385, width: 760, opacity: total * accounting}}>
      <div style={{fontSize: 44, color: MUTED, marginBottom: 12}}>Nilai aset</div>
      <div style={{fontFamily: 'Georgia', fontSize: 116, lineHeight: 1.1}}>{drop > 1.5 ? 'Rp27 juta' : 'Rp30 juta'}</div>
    </Interactive.Div>
    <Interactive.Div name="Asset loss - ten percent" style={{...label, left: 780, top: 555 - drop * 23, color: LOSS, fontSize: 50, opacity: interpolate(t, [8.8, 9.3], [0, 1], enter) * accounting}}>−10%</Interactive.Div>
    <Interactive.Div name="Debt remains twenty million" style={{...label, left: 220, top: 1020 + (1 - borrowed) * 90, width: 410, color: INK, opacity: borrowed * accounting}}>
      <div style={{fontSize: 43}}>Utang</div><div style={{fontFamily: 'Georgia', fontSize: 76, marginTop: 9, opacity: interpolate(t, [0, 0.6], [0, 1], enter)}}>Rp20 juta</div>
    </Interactive.Div>
    <Interactive.Div name="Unchanged debt qualification" style={{...label, left: 190, top: 1260, width: 440, fontSize: 40, color: MUTED, opacity: interpolate(t, [12.2, 13.1], [0, 1], enter) * accounting}}>Utang tetap</Interactive.Div>
    <Interactive.Div name="Equity amount follows its block" style={{...label, left: 664 + handoff * 825, top: 1020 - handoff * 10 + (1 - own) * 100, width: 230, color: INK, opacity: own * (1 - handoff)}}>
      <div style={{fontSize: 39}}>Modal</div><div style={{fontFamily: 'Georgia', fontSize: residual > 1.5 ? 48 : 58, marginTop: 15, whiteSpace: 'nowrap', opacity: interpolate(t, [0, 0.6], [0, 1], enter)}}>{residual > 1.5 ? 'Rp7 jt' : 'Rp10 jt'}</div>
    </Interactive.Div>
    <Interactive.Div name="Equity loss payoff" style={{...label, left: 570, top: 1280, width: 360, opacity: loss * (1 - handoff)}}>
      <div style={{fontSize: 42, color: MUTED}}>Rugi modal</div><div style={{fontFamily: 'Georgia', fontSize: 112, color: LOSS, marginTop: 7}}>−30%</div>
    </Interactive.Div>
    <Interactive.Div name="Conditional collateral diagram" style={{...label, left: 1350, top: 440, width: 670, opacity: collateral}}>
      <div style={{fontFamily: 'Georgia', fontSize: 94, lineHeight: 1.1}}>Kalau jaminan<br/>kurang...</div>
    </Interactive.Div>
    <Interactive.Div name="Collateral requirement is schematic" style={{...label, left: 1380, top: 665, fontSize: 44, color: PAPER, opacity: collateral}}>Syarat jaminan</Interactive.Div>
    <Interactive.Div name="Remaining collateral" style={{...label, left: 1500, top: 1040, width: 330, fontSize: 46, color: INK, opacity: interpolate(t, [21.15, 21.5], [0, 1], enter)}}>Jaminan</Interactive.Div>
    <Interactive.Div name="Broker requests more collateral" style={{...label, left: 1920, top: 900, width: 280, fontSize: 43, lineHeight: 1.25, color: LOSS, opacity: request}}>Tambah<br/>jaminan</Interactive.Div>
    <Interactive.Div name="Margin call name" style={{...label, left: 1370, top: 1280, width: 780, fontFamily: 'Georgia', fontSize: 100, color: PAPER, opacity: marginTitle, translate: interpolate(t, [25.2, 26.2], ['0px 30px', '0px 0px'], enter)}}>Margin call</Interactive.Div>
  </Interactive.Div>;
};

export const LeverageVisuals = ({showCaptions = true, leadIn = 0}: {showCaptions?: boolean; leadIn?: number}) => {
  return <AbsoluteFill style={{backgroundColor: INK, color: PAPER, fontFamily: 'Arial', overflow: 'hidden'}}>
    <DarkBackground/>
    <AccountingWorld leadIn={leadIn}/>
    <Img name="Original Dukun Bursa logo" src={staticFile('brand/logo-dukun-bursa-white.png')} style={{position: 'absolute', left: 82, top: 70, width: 175, height: 90, objectFit: 'contain'}}/>
    {showCaptions ? <SampleCaptions/> : null}
  </AbsoluteFill>;
};

export const GlobalSelloffPart2Sample = () => {
  const {fps} = useVideoConfig();
  return <AbsoluteFill style={{backgroundColor: INK, fontFamily: 'Arial', color: PAPER}}>
    <Audio name="Complete original narration at 1x" src={staticFile('episodes/006-global-selloff-part-2/input/01a20223-9e09-7996-bf4f-52bf70a8c8a0-1795332371139-27143171-01f6-4eb4-ae69-fc4fab4997c8-mono.wav')} playbackRate={1}/>
    <Sequence name="Review context before authorized sample" durationInFrames={Math.round(START * fps)}>
      <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', gap: 30}}><Img src={staticFile('brand/logo-dukun-bursa-white.png')} style={{width: 230}}/><div style={{fontFamily: 'Georgia', fontSize: 68}}>Leverage → margin call</div><div style={{fontSize: 40, color: MUTED}}>Sampel mulai 01:09</div></AbsoluteFill>
    </Sequence>
    <Sequence name="Shots 10-13 - leverage to conditional margin call" from={Math.round(START * fps)} durationInFrames={Math.round((END - START) * fps)}><LeverageVisuals/></Sequence>
    <Sequence name="Review context after authorized sample" from={Math.round(END * fps)}>
      <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', gap: 30}}><Img src={staticFile('brand/logo-dukun-bursa-white.png')} style={{width: 230}}/><div style={{fontFamily: 'Georgia', fontSize: 68}}>Akhir sampel</div><div style={{fontSize: 40, color: MUTED}}>Menunggu review adegan 10–13</div></AbsoluteFill>
    </Sequence>
  </AbsoluteFill>;
};

