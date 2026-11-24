import type {CSSProperties, ReactNode} from 'react';
import {AbsoluteFill, Html5Audio as Audio, Easing, Img, Interactive, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import captions from '../analysis/captions.json';
import {LeverageVisuals} from './LeverageSample';
import {OpeningAssets} from './OpeningAssets';
import {DarkBackground} from './DarkBackground';

const INK = '#10130F';
const PAPER = '#F2F0E8';
const GREEN = '#A5CA58';
const LOSS = '#F05248';
const MUTED = '#AFB7AA';
const ASSETS = 'episodes/006-global-selloff-part-2/';
const ease = {easing: Easing.bezier(0.65, 0, 0.25, 1), extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const at: CSSProperties = {position: 'absolute', margin: 0};
const display: CSSProperties = {fontFamily: 'Georgia', lineHeight: 1.08};
const progress = (t: number, start: number, end: number) => interpolate(t, [start, end], [0, 1], ease);
const useSeconds = () => useCurrentFrame() / useVideoConfig().fps;

// Shared physical material; diagrams and objects sit above these quieter planes.
const Material = ({light = false}: {light?: boolean}) => {
  const t = useSeconds();
  if (!light) return <DarkBackground/>;
  return <>
    <AbsoluteFill style={{backgroundColor: light ? PAPER : INK}}/>
    <svg width="1450" height="2200" style={{...at, left: -185, top: -110, translate: `${-progress(t, 0, 1.2) * 36}px 0px`}}>
      <defs><pattern id="episode-rules" width="112" height="92" patternUnits="userSpaceOnUse"><path d="M0 92 H112 M112 0 V92" stroke={light ? '#777B6D' : '#69765B'} strokeWidth="1.4" opacity="0.3" fill="none"/></pattern></defs>
      <path d="M-100 420 L1190 165 L1490 1680 L130 2015 Z" fill={light ? '#DBD7C9' : '#2E3527'} stroke={light ? '#AAA99C' : '#556247'} strokeWidth="3"/>
      <path d="M-80 450 L1165 205 L1450 1640 L150 1960 Z" fill={light ? '#EEEADD' : '#1C2319'}/>
      <path d="M-80 450 L1165 205 L1450 1640 L150 1960 Z" fill="url(#episode-rules)"/>
      <path d="M70 420 L360 1918 M90 416 L380 1914" stroke={light ? '#ABA99C' : '#6D795E'} strokeWidth="2" opacity="0.45"/>
      <path d="M130 2015 L1490 1680 L1480 1705 L142 2038Z" fill={light ? '#BBB7A8' : '#465138'}/>
    </svg>
    <Img src={staticFile('brand/dark-grain.png')} style={{...at, width: '100%', height: '100%', objectFit: 'cover', opacity: light ? 0.07 : 0.22, mixBlendMode: light ? 'multiply' : 'soft-light'}}/>
    <svg width="1080" height="1920" style={{...at, inset: 0, pointerEvents: 'none'}}><path d="M-40 1280 L85 1440 L-50 1740" fill={light ? '#C6C2B4' : '#38432D'} stroke={light ? '#999789' : '#667456'} strokeWidth="2"/><path d="M1030 245 L1135 135 V980 L1070 1070Z" fill={light ? '#C6C2B4' : '#080B08'} stroke={light ? '#999789' : '#48553B'}/></svg>
  </>;
};

const Stage = ({children, light = false, note, logoOpacity = 1}: {children: ReactNode; light?: boolean; note?: string; logoOpacity?: number}) => <AbsoluteFill style={{fontFamily: 'Arial', color: light ? INK : PAPER, overflow: 'hidden'}}>
  <Material light={light}/>
  {children}
  <Img src={staticFile(light ? 'brand/logo-dukun-bursa.png' : 'brand/logo-dukun-bursa-white.png')} style={{...at, left: 82, top: 70, width: 175, height: 90, objectFit: 'contain', opacity: logoOpacity}}/>
  {note ? <div style={{...at, left: 86, top: 1410, width: 908, fontSize: 38, lineHeight: 1.25, color: light ? '#555C4C' : MUTED}}>{note}</div> : null}
</AbsoluteFill>;

const Gold = ({style}: {style?: CSSProperties}) => <Img src={staticFile(ASSETS + 'assets/derived/gold-3-fit.svg')} style={{width: 400, height: 270, objectFit: 'contain', ...style}}/>;
const Chip = ({style}: {style?: CSSProperties}) => <Img src={staticFile(ASSETS + 'assets/sources/elements/icons8-ai-chip-1500.png')} style={{width: 400, height: 360, objectFit: 'contain', ...style}}/>;
const Cash = ({style}: {style?: CSSProperties}) => <div style={{width: 400, height: 270, ...style}}>
  {['20000', '50000', '100000'].map((value, i) => <Img key={value} src={staticFile(ASSETS + `assets/derived/rupiah/Rupiah_${value}.png`)} style={{...at, width: '92%', height: '78%', objectFit: 'contain', left: `${i * 4}%`, top: `${i * 9}%`, rotate: `${-12 + i * 9}deg`, filter: 'drop-shadow(0px 12px 9px #0006)'}}/>)}
</div>;

const Opening = () => {
  const t = useSeconds();
  const title = progress(t, 13.65, 14.35);
  const data = progress(t, 17.9, 18.45);
  const map = progress(t, 26.7, 27.15);
  return <Stage note={data > 0.9 && map < 0.1 ? 'Reuters via Euronext • 20 Nov 2026 • Angka penutupan sesi' : undefined}>
    <OpeningAssets/>
    <Interactive.Div name="Episode identity" style={{...at, left: 95, top: 430, width: 890, opacity: title * (1 - data), translate: `0px ${(1 - title) * 90}px`}}>
      <div style={{fontSize: 42, letterSpacing: 5, color: GREEN}}>PART 2</div><div style={{...display, fontSize: 134, marginTop: 40}}>Misteri<br/>pasar global</div>

    </Interactive.Div>
    <Interactive.Div name="Verified session declines" style={{...at, left: 90, top: 360, width: 900, opacity: data * (1 - map)}}>
      <div style={{fontSize: 38, letterSpacing: 3, color: MUTED}}>20 NOVEMBER 2026</div>
      <Chip style={{...at, left: 640, top: 15, width: 240, height: 240, opacity: progress(t, 18, 18.6), translate: `0px ${interpolate(t, [18, 18.6, 20, 20.7], [-130, 0, 0, 65], ease)}px`, rotate: `${interpolate(t, [18, 18.6, 20, 20.7], [-14, 0, 0, 8], ease)}deg`}}/>
      <div style={{marginTop: 150, fontSize: 49}}>Saham chip AS</div><div style={{...display, fontSize: 180, color: LOSS, marginTop: 16}}>−10,7%</div>
      <div style={{opacity: progress(t, 24.3, 24.8), translate: `0px ${(1 - progress(t, 24.3, 24.8)) * 70}px`}}><div style={{marginTop: 115, fontSize: 49}}>Emas spot</div><div style={{...display, fontSize: 154, color: LOSS, marginTop: 16}}>−2,81%</div></div>
      <Gold style={{...at, left: 600, top: 550, width: 280, height: 260, opacity: progress(t, 24.3, 24.8)}}/>
    </Interactive.Div>
    <Interactive.Div name="Three topics preview without implying a causal chain" style={{...at, left: 105, top: 390, width: 870, opacity: map, translate: `0px ${(1 - map) * 130}px`}}>
      <div style={{fontSize: 40, color: MUTED, letterSpacing: 5}}>TIGA BENANG MERAH</div>
      <div style={{...display, fontSize: 105, marginTop: 110}}><span style={{color: GREEN, fontSize: 48}}>01</span> Suku bunga</div>
      <div style={{...display, fontSize: 105, marginTop: 100, translate: `${(1 - progress(t, 27.1, 27.6)) * 80}px 0px`, opacity: progress(t, 27.1, 27.6)}}><span style={{color: GREEN, fontSize: 48}}>02</span> Belanja AI</div>
      <div style={{...display, fontSize: 105, marginTop: 100, translate: `${(1 - progress(t, 27.4, 27.9)) * 80}px 0px`, opacity: progress(t, 27.4, 27.9)}}><span style={{color: GREEN, fontSize: 48}}>03</span> Leverage</div>
    </Interactive.Div>
  </Stage>;
};

const FedEvidence = () => {
  const t = useSeconds();
  // Original page coordinates: outlook paragraph is at y=890..1215 of 1376x1800.
  const close = progress(t, 1.5, 2.6);
  return <Stage light note="Federal Reserve • Risalah 27–28 Okt • Rilis 18 Nov 2026 • hal. 10">
    <Interactive.Div name="Fed expectations qualification" style={{...at, left: 85, top: 245, width: 920}}><div style={{...display, fontSize: 88}}>Ekspektasi bunga</div><div style={{fontSize: 37, marginTop: 22}}>Bukan keputusan kenaikan baru pada 20 November</div></Interactive.Div>
    <Interactive.Div name="Verbatim editorial excerpt from Fed outlook" style={{...at, left: 95, top: 560, width: 870, ...display, fontSize: 72, opacity: progress(t, 2.3, 3), textAlign: 'center', lineHeight: 1.3, letterSpacing: 0.5}}>
      “further action to raise the target range for the federal funds rate”
    </Interactive.Div>
    <div style={{...at, left: 85, top: interpolate(close, [0, 1], [495, 960]), width: 910, height: interpolate(close, [0, 1], [880, 390]), overflow: 'hidden', boxShadow: '0 20px 35px #00000028', backgroundColor: 'white'}}>
      <Interactive.Div name="Authentic Fed page zoom" style={{...at, left: interpolate(close, [0, 1], [0, -145]), top: interpolate(close, [0, 1], [0, -780]), width: 910 + close * 320}}>
        <Img src={staticFile(ASSETS + 'assets/sources/derivatives/fed-policy-page.png')} style={{width: '100%'}}/>
        <div style={{...at, left: '14.6%', top: '51.4%', width: `${progress(t, 3.5, 4.35) * 67}%`, height: '1.8%', backgroundColor: GREEN, mixBlendMode: 'multiply', opacity: 0.55}}/>
        <div style={{...at, left: '14.6%', top: '53.6%', width: `${progress(t, 4.4, 5.2) * 47}%`, height: '1.8%', backgroundColor: GREEN, mixBlendMode: 'multiply', opacity: 0.55}}/>
      </Interactive.Div>
    </div>
  </Stage>;
};

const Financing = () => {
  const t = useSeconds();
  const growth = progress(t, 2.7, 3.7);
  const gold = progress(t, 5.2, 6.1);
  const keys = [0, 0.7, 2.5, 3.3, 5.1, 5.9, 9.5, 10.2];
  const fx = interpolate(t, keys, [500, 500, 500, 540, 540, 540, 540, 540], ease);
  const fy = interpolate(t, keys, [650, 650, 650, 820, 820, 900, 900, 900], ease);
  const z = interpolate(t, keys, [1.06, 1.06, 1.06, 1, 1, 0.94, 0.94, 0.94], ease);
  return <Stage>
    <Interactive.Div name="Shared camera follows financing into asset consequences" style={{...at, width: 1080, height: 1600, transformOrigin: '0 0', transform: `translate(${540 - fx * z}px, ${850 - fy * z}px) scale(${z})`}}>
      <div style={{...at, left: 150, top: 350, width: 650, ...display, fontSize: 95}}>Biaya<br/>pinjaman</div>
      <svg width="1080" height="1500" style={{...at, inset: 0}}>
        <path d="M800 555 V380 M778 405 L800 380 L822 405" stroke={LOSS} strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" fill="none" pathLength="1" strokeDasharray="1" strokeDashoffset={1 - progress(t, 0.3, 1.1)}/>
        <path d="M730 595 V680 H950 V1190 H885 M950 860 H875" stroke={MUTED} strokeWidth="4" fill="none" opacity={growth}/>
      </svg>
      <div style={{...at, left: 130, top: 795, width: 440, fontSize: 47, opacity: growth}}>Saham pertumbuhan<div style={{...display, fontSize: 75, color: LOSS, marginTop: 18}}>Tertekan</div></div>
      <Chip style={{...at, left: 600, top: 720, width: 290, height: 290, opacity: growth, translate: `0px ${(1 - growth) * -65}px`}}/>
      <Gold style={{...at, left: 540, top: 1070, width: 360, height: 270, opacity: gold, translate: `0px ${(1 - gold) * 65}px`}}/>
      <div style={{...at, left: 130, top: 1150, width: 370, fontSize: 45, opacity: gold}}>Emas<div style={{fontSize: 47, marginTop: 15}}>Tanpa bunga<br/>atau kupon</div></div>
    </Interactive.Div>
  </Stage>;
};

const AiInvestment = () => {
  const t = useSeconds();
  const build = progress(t, 4.4, 6.2);
  const question = progress(t, 7.25, 8.1);
  const selling = progress(t, 9.4, 12.9);
  const cx = interpolate(t, [0, 3.7, 4.6, 6.2, 7.3, 9.1, 10.1, 14.3], [500, 500, 740, 740, 1300, 1300, 1300, 1300], ease);
  return <Stage note="">
    <Interactive.Div name="AI spending to uncertain returns" style={{...at, width: 1900, height: 1600, translate: `${540 - cx}px 0px`, marginTop: 100}}>
      <svg width="1900" height="1600"><path d="M330 805 H1100" stroke={MUTED} strokeWidth="4" fill="none"/><path d="M1110 805 H1180 l-24 -20 M1180 805 l-24 20" stroke={GREEN} strokeWidth="5" pathLength="1" strokeDasharray="1" strokeDashoffset={1 - build} fill="none"/></svg>
      <Chip style={{...at, left: 150 - selling * 500, top: 405 + selling * 160, opacity: 1 - selling * 0.8}}/>
      <Cash style={{...at, left: 260 + build * 400, top: 850, width: 280, opacity: 1 - build}}/>
      <Img src={staticFile(ASSETS + 'assets/sources/elements/icons8-data-center.svg')} style={{...at, left: 635, top: 440, width: 535, height: 650, objectFit: 'contain', opacity: 0.3 + build * 0.7, translate: `0px ${(1 - build) * 65}px`}}/>
      <div style={{...at, left: 620, top: 1200, fontSize: 47, opacity: build * (1 - question)}}>Belanja chip & data center</div>
      <div style={{...at, left: 1210, top: 440, width: 400, opacity: question}}><div style={{...display, fontSize: 220, color: GREEN}}>?</div><div style={{...display, fontSize: 87}}>Balik<br/>modal?</div></div>
      <div style={{...at, left: 1000, top: 310, width: 700, ...display, fontSize: 74, color: LOSS, opacity: selling}}>Keyakinan goyah</div>
    </Interactive.Div>
  </Stage>;
};


const GoldToCash = () => {
  const t = useSeconds();
  const travel = progress(t, 0.55, 1.9);
  const exchange = progress(t, 1.8, 2.35);
  return <Stage note="">
    <Interactive.Div name="Gold sale settles into cash at the same destination" style={{...at, inset: 0}}>
      <div style={{...at, left: 100, top: 330, fontSize: 46, color: MUTED}}>Cari kas tambahan</div>
      <svg width="1080" height="1450" style={{...at, inset: 0}}><path d="M310 760 C310 1040 700 710 700 990" stroke={MUTED} strokeWidth="4" fill="none" pathLength="1" strokeDasharray="1" strokeDashoffset={1 - travel}/></svg>
      <Gold style={{...at, left: 110 + travel * 390, top: 540 + travel * 330, width: 400, height: 270, opacity: 1 - exchange, rotate: `${-8 + travel * 8}deg`}}/>
      <Cash style={{...at, left: 500, top: 870, opacity: exchange, scale: 0.92 + exchange * 0.08}}/>
      <div style={{...at, left: 140, top: 850, ...display, fontSize: 92, opacity: 1 - travel}}>Emas</div>
      <div style={{...at, left: 580, top: 1200, ...display, fontSize: 92, opacity: exchange}}>Kas</div>
    </Interactive.Div>
  </Stage>;
};

const Crypto = () => {
  const t = useSeconds();
  const number = progress(t, 5.2, 6.2);
  return <Stage>
    <Interactive.Div name="Collateral shortfall closes derivative positions" style={{...at, inset: 0, opacity: 1 - number * 0.99, translate: `0px ${-number * 280}px`}}>
      <div style={{...at, left: 100, top: 320, fontSize: 40, color: MUTED}}>Jaminan berkurang</div>
      <svg width="1080" height="1450"><path d="M220 530 L540 850 L850 1170" stroke={MUTED} strokeWidth="4" fill="none"/>{[0, 1, 2].map(i => {
        const p = progress(t, 0.8 + i * 0.95, 1.5 + i * 0.95);
        return <g key={i} transform={`translate(${105 + i * 310} ${420 + i * 300})`}><rect width="220" height="245" fill="#27301F" stroke={MUTED} strokeWidth="2"/><path d="M20 165 H200" stroke={PAPER} strokeDasharray="9 8" strokeWidth="2"/><rect x="20" y={95 + p * 110} width="180" height={(1 - p) * 120} fill={GREEN}/><path d="M65 80 L155 170 M155 80 L65 170" stroke={LOSS} strokeWidth="9" opacity={p}/></g>;
      })}</svg>
    </Interactive.Div>
    <Interactive.Div name="Reported crypto liquidation total" style={{...at, left: 95, top: 580, width: 890, opacity: number, translate: `0px ${(1 - number) * 80}px`}}><div style={{fontSize: 43, color: MUTED}}>Posisi derivatif dilikuidasi</div><div style={{...display, fontSize: 160, color: LOSS, marginTop: 38}}>≈US$1,5</div><div style={{...display, fontSize: 142}}>miliar</div><div style={{fontSize: 48, marginTop: 50}}>Sekitar 24 jam</div><div style={{fontSize: 41, color: MUTED, marginTop: 65, lineHeight: 1.3}}>CoinGlass via CoinDesk<br/>20 November 2026</div></Interactive.Div>
  </Stage>;
};

const Qualification = () => {
  const t = useSeconds();
  return <Stage note="">
    <Interactive.Div name="Causal uncertainty is the main message" style={{...at, inset: 0, marginTop: 300}}>
      <Gold style={{...at, left: 90, top: 370, width: 330, opacity: 0.6}}/><Cash style={{...at, left: 630, top: 370, width: 330, opacity: 0.6}}/>
      <svg width="1080" height="900"><path d="M410 530 H640" stroke={MUTED} strokeWidth="4" strokeDasharray="12 18"/><text x="530" y="550" textAnchor="middle" fill={LOSS} fontSize="125" fontFamily="Georgia">?</text></svg>
      <div style={{...at, left: 95, top: 790, width: 890, ...display, fontSize: 99, opacity: progress(t, 0.2, 0.7)}}>Penyebab sesi ini<br/><span style={{color: LOSS}}>belum terbukti.</span></div>
    </Interactive.Div>
  </Stage>;
};

const Treasury = () => {
  const t = useSeconds();
  const price = progress(t, 2.1, 3.1);
  return <Stage note="">
    <Interactive.Div name="Treasury yield and price inverse relationship" style={{...at, inset: 0, marginTop: 150}}>
      <div style={{...at, left: 95, top: 325, fontSize: 43, color: MUTED}}>TREASURY AS • 10 TAHUN</div>
      <div style={{...at, left: 100, top: 470, ...display, fontSize: 98}}>Yield</div><div style={{...at, left: 100, top: 590, ...display, fontSize: 139, color: GREEN}}>−10,43</div><div style={{...at, left: 740, top: 655, fontSize: 52, color: MUTED}}>bps</div>
      <svg width="1080" height="1500"><path d="M160 850 V1200 H860 V850" fill="none" stroke={MUTED} strokeWidth="3"/><path d={`M240 960 V${1090 - progress(t, 0.7, 1.5) * -70} l-22 -25 M240 ${1090 + progress(t, 0.7, 1.5) * 70} l22 -25`} stroke={GREEN} strokeWidth="8" fill="none"/><path d={`M800 1160 V${1160 - price * 220} l-22 25 M800 ${1160 - price * 220} l22 25`} stroke={GREEN} strokeWidth="8" fill="none" opacity={price}/></svg>
      <div style={{...at, left: 360, top: 1000, width: 350, ...display, fontSize: 80, opacity: price, textAlign: ''}}>Harga<br/>obligasi <span style={{color: GREEN}}>↑</span></div>
    </Interactive.Div>
  </Stage>;
};

const Liquidity = () => {
  const t = useSeconds();
  const p = progress(t, 3.7, 6.4);
  return <Stage note="">
    <Interactive.Div name="Liquidity determines the short route to cash" style={{...at, inset: 0}}>
      <div style={{...at, left: 95, top: 300, ...display, fontSize: 100}}>Mudah<br/>diuangkan</div>
      <svg width="1080" height="1500"><path d="M200 840 H800" stroke={MUTED} strokeWidth="4" fill="none"/><path d="M200 1150 H430 V1280 H690 V1090 H800 V840" stroke={MUTED} strokeWidth="3" strokeDasharray="10 12" fill="none" opacity="0.45"/><circle cx="200" cy="840" r="66" fill={PAPER}/><circle cx="200" cy="1150" r="66" fill="#546044" stroke={MUTED} strokeWidth="2"/><circle cx={200 + p * 575} cy="840" r="32" fill={GREEN}/></svg>
      <Cash style={{...at, left: 660, top: 690, width: 300}}/>
      <Img src={staticFile('brand/mascot-pointing.png')} style={{...at, left: 405, top: 1045, width: 510, height: 430, objectFit: 'contain', opacity: progress(t, 0.1, 0.8), translate: `${(1 - progress(t, 0.1, 0.8)) * 80}px 0px`}}/>
    </Interactive.Div>
  </Stage>;
};

const Closing = () => {
  const t = useSeconds();
  const next = progress(t, 6.1, 7.1);
  const end = progress(t, 10.3, 11.5);
  return <Stage logoOpacity={1 - end}>
    <Interactive.Div name="Part three cash and rupiah question" style={{...at, inset: 0, opacity: 1 - end}}>
      <div style={{...at, left: 95, top: 320, fontSize: 43, letterSpacing: 5, color: GREEN}}>PART 3</div>
      <div style={{...at, left: 95, top: 460, width: 910, ...display, fontSize: 113}}>Parkir<br/>di cash?</div>
      <Cash style={{...at, left: 360, top: 830, width: 490, translate: `0px ${-next * 90}px`}}/>
      <svg width="1080" height="1500" style={{...at, inset: 0, opacity: next}}><path d="M540 1050 V1190 H230 M540 1190 H850" stroke={MUTED} strokeWidth="3" fill="none" strokeDasharray="10 12"/></svg>
      <div style={{...at, left: 105, top: 1280, ...display, fontSize: 91, opacity: next}}>Rupiah</div><div style={{...at, left: 660, top: 1280, ...display, fontSize: 91, opacity: next}}>IHSG</div>
    </Interactive.Div>
    <Img src={staticFile('brand/logo-dukun-bursa-white.png')} style={{...at, left: 310, top: 735, width: 460, height: 250, objectFit: 'contain', opacity: end}}/>
  </Stage>;
};

const FullCaptions = () => {
  const t = useSeconds();
  const ms = t * 1000;
  const active = captions.findIndex(w => ms >= w.startMs && ms < w.endMs);
  const prior = captions.reduce((last, w, i) => w.startMs <= ms ? i : last, -1);
  const index = active >= 0 ? active : prior;
  if (index < 0 || ms > captions[index].endMs + 250) return null;
  const page = captions.slice(Math.floor(index / 5) * 5, Math.floor(index / 5) * 5 + 5);
  return <div style={{...at, left: 95, top: 1580, width: 890, textAlign: 'center', fontFamily: 'Arial', fontSize: 46, lineHeight: 1.5, color: PAPER}}><span style={{backgroundColor: INK, padding: '10px 14px', boxDecorationBreak: 'clone'}}>{page.map(w => <span key={w.startMs} style={{padding: '3px 1px', color: ms >= w.startMs && ms < w.endMs ? INK : PAPER, backgroundColor: ms >= w.startMs && ms < w.endMs ? GREEN : 'transparent'}}>{w.text}</span>)}</span></div>;
};

const ChapterWipes = () => {
  const t = useSeconds();
  const boundary = [29.64, 37.56, 47.76, 62.06, 96.2, 100.28, 112.84, 119.18, 126.48, 134.96].find(cut => t >= cut - 0.28 && t < cut + 0.38);
  if (boundary === undefined) return null;
  const p = interpolate(t, [boundary - 0.28, boundary, boundary + 0.38], [0, 0.5, 1], ease);
  return <div style={{...at, left: 0, top: 0, width: 1080, height: 1920, backgroundColor: INK, clipPath: `inset(0 ${Math.max(0, 1 - p * 2) * 100}% 0 ${Math.max(0, p * 2 - 1) * 100}%)`, pointerEvents: 'none'}}/>;
};

export const GlobalSelloffPart2Review = () => {
  const {fps} = useVideoConfig();
  const musicVolume = (frame: number) => interpolate(frame / fps, [0, 1.2, 133.5, 134.96], [0, 0.25, 0.25, 0], ease);
  const soundCues = [
    [13.65, 'whooshes/whoosh-fast-soft.wav', 0.2], [18, 'swishes-and-zips/swish-soft.wav', 0.18],
    [23.9, 'data/data-number-land.wav', 0.18], [26.7, 'whooshes/whoosh-medium-soft.wav', 0.2],
    [29.64, 'whooshes/whoosh-medium-soft.wav', 0.22], [37.56, 'whooshes/whoosh-medium-soft.wav', 0.22],
    [47.76, 'whooshes/whoosh-medium-soft.wav', 0.22], [62.06, 'whooshes/whoosh-medium-soft.wav', 0.22],
    [69.94, 'data/data-number-land.wav', 0.18], [77.85, 'data/data-decrease-short.wav', 0.18],
    [87.55, 'swishes-and-zips/swish-soft.wav', 0.2], [92.2, 'notifications/notification-attention-soft.wav', 0.18],
    [96.2, 'whooshes/whoosh-medium-soft.wav', 0.22], [98.1, 'money/money-notes.wav', 0.18],
    [100.28, 'whooshes/whoosh-medium-soft.wav', 0.22], [105.8, 'data/data-number-land.wav', 0.18],
    [112.84, 'whooshes/whoosh-medium-soft.wav', 0.22], [119.18, 'whooshes/whoosh-medium-soft.wav', 0.22],
    [123.08, 'data/data-number-land.wav', 0.18], [126.48, 'whooshes/whoosh-medium-soft.wav', 0.22],
    [134.96, 'whooshes/whoosh-medium-soft.wav', 0.22], [141.06, 'logo-stings/sting-minimal-short.wav', 0.2],
  ] as const;
  return <AbsoluteFill style={{backgroundColor: INK}}>
    <Audio name="Original complete narration at 1x" src={staticFile(ASSETS + 'input/01a20223-9e09-7996-bf4f-52bf70a8c8a0-1795332371139-27143171-01f6-4eb4-ae69-fc4fab4997c8-mono.wav')} playbackRate={1}/>
    <Audio name="Gentle marimba background at 5%" src={staticFile('audio/backgorund-music/gentle-marimba-documentary-background.mp3')} loop volume={musicVolume}/>
    {soundCues.map(([time, file, volume], index) => <Sequence key={`${time}-${index}`} from={Math.round(time * fps)}><Audio name={`Soft scene accent ${index + 1}`} src={staticFile(`audio/sfx-kit-main/sounds/${file}`)} volume={volume}/></Sequence>)}
    <Sequence name="01–05 Assets, debt, session evidence and causal map" durationInFrames={Math.round(29.64 * fps)}><Opening/></Sequence>
    <Sequence name="06 Authentic Fed expectations evidence" from={Math.round(29.64 * fps)} durationInFrames={Math.round(37.56 * fps) - Math.round(29.64 * fps)}><FedEvidence/></Sequence>
    <Sequence name="07 Financing costs branch to growth and gold" from={Math.round(37.56 * fps)} durationInFrames={Math.round(47.76 * fps) - Math.round(37.56 * fps)}><Financing/></Sequence>
    <Sequence name="08–09 AI spending, uncertain returns and selling" from={Math.round(47.76 * fps)} durationInFrames={Math.round(62.06 * fps) - Math.round(47.76 * fps)}><AiInvestment/></Sequence>
    <Sequence name="09-13 Continuous funding to accounting and margin call" from={Math.round(62.06 * fps)} durationInFrames={Math.round(96.2 * fps) - Math.round(62.06 * fps)}><LeverageVisuals showCaptions={false} leadIn={6.94}/></Sequence>
    <Sequence name="14 Gold can become cash" from={Math.round(96.2 * fps)} durationInFrames={Math.round(100.28 * fps) - Math.round(96.2 * fps)}><GoldToCash/></Sequence>
    <Sequence name="15 Crypto liquidation mechanism and sourced estimate" from={Math.round(100.28 * fps)} durationInFrames={Math.round(112.84 * fps) - Math.round(100.28 * fps)}><Crypto/></Sequence>
    <Sequence name="16 Mechanism is not causal proof" from={Math.round(112.84 * fps)} durationInFrames={Math.round(119.18 * fps) - Math.round(112.84 * fps)}><Qualification/></Sequence>
    <Sequence name="17 Treasury yield falls while price rises" from={Math.round(119.18 * fps)} durationInFrames={Math.round(126.48 * fps) - Math.round(119.18 * fps)}><Treasury/></Sequence>
    <Sequence name="18 Liquidity wangsit" from={Math.round(126.48 * fps)} durationInFrames={Math.round(134.96 * fps) - Math.round(126.48 * fps)}><Liquidity/></Sequence>
    <Sequence name="19 Part three question and final logo hold" from={Math.round(134.96 * fps)}><Closing/></Sequence>
    <ChapterWipes/>
    <FullCaptions/>
  </AbsoluteFill>;
};
