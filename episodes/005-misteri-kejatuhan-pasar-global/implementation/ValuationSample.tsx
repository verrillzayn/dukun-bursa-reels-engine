import type {CSSProperties} from 'react';
import {AbsoluteFill, Audio, Easing, Img, Interactive, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import captions from '../analysis/captions.json';

// Episode controls. All world positions, colors and speech triggers stay local.
const BG = '#111410';
const FG = '#F2F0E8';
const OLIVE = '#A5CA58';
const RED = '#D98A77';
const MUTED = '#AFB7AA';
const START = 47.54;
const END = 82.92;
const movement = {easing: Easing.bezier(0.65, 0, 0.25, 1), extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const settle = {easing: Easing.out(Easing.cubic), extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const text: CSSProperties = {position: 'absolute', margin: 0, fontVariantNumeric: 'tabular-nums'};

const SceneAtmosphere = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const drift = interpolate(t, [0, 7.7, 8.7, 12.4, 13.15, 18.9, 20, 28.1, 29.1, 35.38], [0, 0, -80, -80, 0, 0, 38, 38, 65, 65], movement);
  const math = interpolate(t, [0, 18.9, 20, 35.38], [1, 1, 0.3, 0.3], movement);
  return <AbsoluteFill style={{overflow: 'hidden', pointerEvents: 'none'}}>
    <AbsoluteFill style={{background: 'linear-gradient(125deg, #1C201A 0%, #111410 46%, #0B0E0B 100%)'}}/>
    {/* Far plane: multiplication belongs to the valuation, not a new stock unit. */}
    <div style={{position: 'absolute', right: -210 + drift * 0.2, top: 160, fontFamily: 'Georgia', fontSize: 880, lineHeight: 1, color: '#63714F', opacity: 0.12 * math, rotate: '-14deg', filter: 'blur(3px)'}}>×</div>
    {/* Mid plane: supplied brand character frames the explanation from outside it. */}
    <Img src={staticFile('brand/mascot-pointing.png')} style={{position: 'absolute', left: -690 + drift * 0.45, top: 800 + drift * -2, width: 1420, opacity: 0.18, filter: 'blur(5px)', maskImage: 'linear-gradient(to right, black 0%, black 45%, transparent 90%)'}}/>
    {/* Near edge: oversized equals sign echoes the calculation, never the data. */}
    <div style={{position: 'absolute', right: -315 + drift, top: 1150, fontFamily: 'Georgia', fontSize: 740, lineHeight: 1, color: '#80945D', opacity: 0.15 * math, rotate: '-16deg', filter: 'blur(4px)'}}>=</div>
  </AbsoluteFill>;
};

const SurfaceTexture = () => <AbsoluteFill style={{pointerEvents: 'none'}}>
  <svg width="1080" height="1920" style={{position: 'absolute', inset: 0, opacity: 0.13, mixBlendMode: 'soft-light'}}>
    <filter id="valuation-fibers"><feTurbulence type="fractalNoise" baseFrequency="0.012 0.18" numOctaves="3" seed="15" stitchTiles="stitch"/><feColorMatrix type="saturate" values="0"/></filter>
    <rect width="1080" height="1920" filter="url(#valuation-fibers)"/>
  </svg>
  <Img src={staticFile('brand/dark-grain.png')} style={{position: 'absolute', width: '100%', height: '100%', objectFit: 'cover', filter: 'grayscale(1) contrast(1.25)', mixBlendMode: 'soft-light', opacity: 0.21}}/>
</AbsoluteFill>;

const Person = ({x, y, buyer}: {x: number; y: number; buyer: boolean}) => <g transform={`translate(${x} ${y})`}>
  <ellipse cx="0" cy="155" rx="95" ry="12" fill="#000000" opacity="0.35"/>
  <circle cy="-47" r="43" fill={buyer ? OLIVE : FG}/>
  <path d="M-76 118 V42 Q-76 6 -40 6 H40 Q76 6 76 42 V118 Z" fill={buyer ? OLIVE : FG}/>
  <path d="M-38 40 V117 M38 40 V117" stroke={BG} strokeWidth="3" opacity="0.4"/>
  <text y="227" textAnchor="middle" fontFamily="Arial" fontSize="46" letterSpacing="4" fill={FG}>{buyer ? 'PEMBELI' : 'PENJUAL'}</text>
</g>;

const SampleCaptions = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const ms = (frame / fps + START) * 1000;
  const words = captions.filter(w => w.startMs >= START * 1000 && w.startMs < END * 1000);
  const active = words.findIndex(w => ms >= w.startMs && ms < w.endMs);
  const prior = words.reduce((last, word, i) => word.startMs <= ms ? i : last, -1);
  const index = active >= 0 ? active : prior;
  if (index < 0) return null;
  const pageStart = Math.floor(index / 5) * 5;
  const page = words.slice(pageStart, pageStart + 5);
  return <div style={{position: 'absolute', left: 100, top: 1575, width: 880, textAlign: 'center', fontSize: 43, lineHeight: 1.48, fontWeight: 500}}>
    <span style={{backgroundColor: BG, boxDecorationBreak: 'clone', padding: '9px 15px', boxShadow: '0 3px 12px #00000030'}}>
      {page.map(w => <span key={w.startMs} style={{color: ms >= w.startMs && ms < w.endMs ? BG : FG, backgroundColor: ms >= w.startMs && ms < w.endMs ? OLIVE : 'transparent', padding: '3px 1px'}}>{w.text}</span>)}
    </span>
  </div>;
};

const ValuationWorld = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  // Shared camera: count → price → buyer → revaluation → actual exchange.
  const keys = [0, 0.5, 2.0, 7.7, 8.7, 12.4, 13.15, 18.9, 20.0, 28.1, 29.1, 34.6, 35.38].map(s => s * fps);
  const fx = interpolate(frame, keys, [510, 510, 540, 540, 1470, 1470, 540, 540, 960, 960, 1000, 1000, 1000], movement);
  const fy = interpolate(frame, keys, [715, 715, 790, 790, 900, 900, 850, 850, 1120, 1120, 1450, 1450, 1450], movement);
  const z = interpolate(frame, keys, [1.16, 1.16, 0.98, 0.98, 1.0, 1.0, 0.94, 0.94, 0.65, 0.65, 0.92, 0.92, 0.92], movement);
  const bid = interpolate(t, [11.22, 11.7], [0, 1], settle);
  const valued = t >= 14.42;
  const fieldOpacity = interpolate(t, [7.8, 8.7, 12.4, 13.15], [1, 0.22, 0.22, 1], movement);
  const trade = interpolate(t, [21.7, 23.05], [0, 1], movement);
  const paid = interpolate(t, [25.25, 26.2], [0, 1], movement);
  const tradeFocus = interpolate(t, [19.38, 20.2], [0, 1], settle);
  const finalFocus = interpolate(t, [28.1, 29.1], [0, 1], movement);
  const sellerX = 420 + finalFocus * 200;
  const buyerX = 1580 - finalFocus * 200;
  const tileX = 180 + 9 * 68;
  const tileY = 400 + 9 * 68;
  const tx = interpolate(trade, [0, 0.5, 1], [tileX, 1140, 1547], movement) - finalFocus * 200;
  const ty = interpolate(trade, [0, 0.5, 1], [tileY, 880, 1160], movement);
  return <Interactive.Div name="Connected ownership and exchange world" style={{position: 'absolute', width: 2200, height: 2300, transformOrigin: '0 0', transform: `translate(${540 - fx * z}px, ${875 - fy * z}px) scale(${z})`}}>
    <Interactive.Div name="Company ownership - one hundred million shares" style={{...text, left: 180, top: 200, width: 760, color: t < 5.7 ? FG : MUTED, opacity: fieldOpacity * (1 - finalFocus)}}>
      <div style={{fontFamily: 'Georgia', fontSize: 76, lineHeight: 1.12}}>100 juta saham</div>
    </Interactive.Div>

    <svg width="2200" height="2300" style={{position: 'absolute', opacity: fieldOpacity * (1 - finalFocus)}}>
      <defs><filter id="share-contact" x="-30%" y="-30%" width="170%" height="180%"><feDropShadow dx="2" dy="5" stdDeviation="3" floodColor="#000000" floodOpacity="0.38"/></filter></defs>
      {Array.from({length: 100}, (_, i) => {
        if (i === 99) return null;
        const x = 180 + (i % 10) * 68;
        const y = 400 + Math.floor(i / 10) * 68;
        return <g key={i}>
          <rect x={x} y={y} width="56" height="56" rx="2" fill={valued ? '#303B2B' : '#596E40'} stroke={valued ? '#71835D' : '#92AA6C'} strokeWidth="1.5" filter="url(#share-contact)"/>
          <path d={`M${x + 8} ${y + 10} H${x + 46}`} stroke={BG} strokeWidth="2" opacity="0.7"/>
        </g>;
      })}
      <rect x={tileX} y={tileY} width="56" height="56" rx="2" fill="none" stroke={MUTED} strokeWidth="2" strokeDasharray="5 5" opacity={trade}/>
    </svg>
    <svg width="2200" height="2300" style={{position: 'absolute'}}>
      <g transform={`translate(${tx} ${ty}) rotate(${interpolate(trade, [0, 0.5, 1], [0, -9, 0])} 28 28) scale(${1 + Math.sin(trade * Math.PI) * 0.5})`}>
        <rect width="56" height="56" rx="2" fill={OLIVE} stroke="#526C2D" strokeWidth="2" filter="url(#share-contact)"/>
        <path d="M9 11 H46" stroke={BG} strokeWidth="2" opacity="0.6"/>
      </g>
    </svg>

    <Interactive.Div name="Ownership scale" style={{...text, left: 180, top: 1108, fontSize: 28, color: MUTED, opacity: fieldOpacity * (1 - finalFocus)}}>1 petak = 1 juta saham</Interactive.Div>

    <Interactive.Div name="Original price and market valuation" style={{...text, left: 180, top: 1155, width: 820, opacity: fieldOpacity * (1 - tradeFocus)}}>
      <div style={{display: 'flex', alignItems: 'baseline', gap: 24, opacity: interpolate(t, [3.8, 4.25], [0, 1], settle)}}>
        <span style={{fontSize: 56, color: valued ? RED : MUTED}}>× {valued ? 'Rp900' : 'Rp1.000'} <span style={{fontSize: 32, color: MUTED}}>/ saham</span></span>
      </div>
      <div style={{marginTop: 28, opacity: interpolate(t, [5.7, 6.4], [0, 1], settle)}}>
        <div style={{fontSize: 28, letterSpacing: 3, color: MUTED}}>NILAI PASAR</div>
        <div style={{fontFamily: 'Georgia', fontSize: 142, letterSpacing: -6, whiteSpace: 'nowrap', marginTop: 6}}>Rp{valued ? '90' : '100'} <span style={{fontSize: 83, letterSpacing: -3}}>miliar</span></div>
      </div>
      <div style={{fontSize: 46, color: RED, marginTop: 12, opacity: interpolate(t, [16.1, 16.7], [0, 1], settle)}}>−Rp10 miliar</div>
    </Interactive.Div>

    <Interactive.Div name="Buyer willingness determines the new price" style={{...text, left: 1200, top: 460, width: 700, opacity: interpolate(t, [7.8, 8.7, 12.4, 13.15, 18.9, 20], [0.15, 1, 1, 0.12, 0.12, 0], movement)}}>
      <div style={{fontSize: 33, letterSpacing: 5, color: MUTED}}>TAWARAN PEMBELI</div>
      <div style={{fontFamily: 'Georgia', fontSize: 174, marginTop: 80, position: 'relative', height: 220}}>
        <div style={{position: 'absolute', opacity: 1 - bid, translate: `0px ${-bid * 60}px`}}>Rp1.000</div>
        <div style={{position: 'absolute', color: RED, opacity: bid, translate: `0px ${(1 - bid) * 60}px`}}>Rp900</div>
      </div>
      <svg width="650" height="440" style={{marginTop: 30}}><Person x={270} y={160} buyer/></svg>
    </Interactive.Div>

    <svg width="2200" height="2300" style={{position: 'absolute', opacity: tradeFocus}}>
      <Person x={sellerX} y={1370} buyer={false}/>
      <Person x={buyerX} y={1370} buyer/>
      <path d={`M${buyerX - 65} 1660 H${sellerX + 65} l28 -17 M${sellerX + 65} 1660 l28 17`} stroke={OLIVE} strokeWidth="5" fill="none" pathLength="1" strokeDasharray="1" strokeDashoffset={1 - paid}/>
      <circle cx={interpolate(paid, [0, 1], [buyerX, sellerX])} cy="1660" r="10" fill={FG} opacity={paid > 0 && paid < 1 ? 1 : 0}/>
    </svg>

    <Interactive.Div name="One million shares actually traded" style={{...text, left: 1050, top: 960, width: 710, textAlign: 'center', opacity: tradeFocus * (1 - finalFocus)}}>
      <div style={{fontSize: 73, marginTop: 15}}>1 juta saham</div>
      <div style={{fontSize: 49, marginTop: 15}}>× Rp900</div>
    </Interactive.Div>
    <Interactive.Div name="Payment to seller - nine hundred million" style={{...text, left: 710 - finalFocus * 90, top: 1750, width: 760, textAlign: 'center', opacity: interpolate(t, [25.8, 26.4], [0, 1], settle)}}>
      <div style={{fontSize: 30 + finalFocus * 14, letterSpacing: 4, color: MUTED}}>UANG BERPINDAH</div>
      <div style={{fontFamily: 'Georgia', fontSize: 108, color: OLIVE, marginTop: 14, whiteSpace: 'nowrap'}}>Rp900 juta</div>
    </Interactive.Div>
    <Interactive.Div name="Agreed lower price between both parties" style={{...text, left: 690, top: 1305, width: 600, textAlign: 'center', opacity: finalFocus}}>
      <div style={{fontFamily: 'Georgia', fontSize: 134, color: FG, marginTop: 14}}>Rp900</div>
      <div style={{fontSize: 32, color: MUTED}}>/ saham</div>
    </Interactive.Div>
  </Interactive.Div>;
};

export const SampleVisuals = () => <AbsoluteFill style={{backgroundColor: BG, color: FG, fontFamily: 'Arial', overflow: 'hidden'}}>
  <SceneAtmosphere/>
  <ValuationWorld/>
  <div style={{position: 'absolute', top: 0, width: '100%', height: 240, background: 'linear-gradient(to bottom, #111410 45%, #11141000 100%)'}}/>
  <div style={{position: 'absolute', top: 1460, width: '100%', height: 460, background: 'linear-gradient(to bottom, #11141000 0%, #111410 55%)'}}/>
  <SurfaceTexture/>
  <Img name="Dukun Bursa supplied logo" src={staticFile('brand/logo-dukun-bursa-white.png')} style={{position: 'absolute', left: 82, top: 70, width: 175, height: 90, objectFit: 'contain'}}/>
  <SampleCaptions/>
</AbsoluteFill>;

export const GlobalSelloffSample = () => {
  const {fps} = useVideoConfig();
  return <AbsoluteFill style={{backgroundColor: BG, fontFamily: 'Arial', color: FG}}>
    <Audio name="Original final narration - complete and unchanged at 1x" src={staticFile('episodes/005-misteri-kejatuhan-pasar-global/input/01a2020f-c239-7996-be92-6f1129310ef5-1795331049812-6933c1e3-d26c-46c0-89b1-6c58868eb8d2-mono.wav')} playbackRate={1}/>
    <Sequence name="Review slate before sample" durationInFrames={Math.round(START * fps)}>
      <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', gap: 30}}><Img src={staticFile('brand/logo-dukun-bursa-white.png')} style={{width: 200}}/><div style={{fontSize: 48}}>Preview adegan 07–11</div><div style={{fontSize: 30, color: MUTED}}>Mulai pada 00:47,54</div></AbsoluteFill>
    </Sequence>
    <Sequence name="Scenes 07-11 - valuation and real transaction" from={Math.round(START * fps)} durationInFrames={Math.round(END * fps) - Math.round(START * fps)}><SampleVisuals/></Sequence>
    <Sequence name="Review slate after sample" from={Math.round(END * fps)}>
      <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', gap: 30}}><Img src={staticFile('brand/logo-dukun-bursa-white.png')} style={{width: 200}}/><div style={{fontSize: 48}}>Akhir preview adegan 07–11</div><div style={{fontSize: 30, color: MUTED}}>Adegan berikutnya belum diimplementasikan</div></AbsoluteFill>
    </Sequence>
  </AbsoluteFill>;
};
