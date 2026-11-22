import {Audio} from '@remotion/media';
import type {Caption} from '@remotion/captions';
import {AbsoluteFill, Easing, Img, Interactive, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {OpeningArt} from './Opening';
import {Mechanism} from './Sample';
import captionData from '../analysis/captions.json';
import {CaptionPlate, InkGrain, PaperGrain} from './Material';

const ink = '#0B0D0C';
const paper = '#F2F0E8';
const green = '#A5CA58';
const olive = '#638333';
const muted = '#AFB7AA';
const rust = '#A35E4E';
const ease = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.bezier(0.16, 1, 0.3, 1)} as const;
const travel = {...ease, easing: Easing.bezier(0.65, 0, 0.35, 1)};

// These pages retain the original Caption JSON words and candidate timings.
const captionPages: Caption[][] = [];
const breaks = new Set([6140, 14292, 18580, 26940, 35180, 42280, 48420, 64380, 68200, 81320, 86220, 109960, 120700, 132420]);
for (const word of captionData) {
  const last = captionPages[captionPages.length - 1];
  if (!last || breaks.has(word.startMs) || last.length >= 6 || last.map(w => w.text).join('').length + word.text.length > 40 || /[.!?]$/.test(last[last.length - 1].text) || word.startMs - last[last.length - 1].endMs > 600) captionPages.push([word]);
  else last.push(word);
}

const EpisodeCaptions = ({offset, begin, end, light = false}: {offset: number; begin: number; end: number; light?: boolean}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const ms = (frame / fps + offset) * 1000;
  if (ms < begin * 1000 || ms >= end * 1000) return null;
  const page = captionPages.find(p => p[0].startMs <= ms && ms < Math.min(p[p.length - 1].endMs + 350, (captionPages[captionPages.indexOf(p) + 1]?.[0].startMs ?? Infinity)));
  return <div style={{position: 'absolute', top: 1530, left: 95, width: 890, fontFamily: 'Arial', fontSize: 46, lineHeight: 1.35, fontWeight: 600, textAlign: 'center', color: paper, textShadow: light ? undefined : '0 2px 3px #0004'}}>
    {page && <CaptionPlate>{page.map(w => <span key={w.startMs} style={{color: ms >= w.startMs && ms < w.endMs ? green : undefined, opacity: ms < w.startMs ? 0.65 : 1}}>{w.text}</span>)}</CaptionPlate>}
  </div>;
};

const Identity = ({light = false, label}: {light?: boolean; label: string}) => <>
  <Img src={staticFile(`brand/${light ? 'logo-dukun-bursa.png' : 'logo-dukun-bursa-white.png'}`)} style={{position: 'absolute', top: 75, left: 82, width: 175, height: 90, objectFit: 'contain'}}/>
  <div style={{position: 'absolute', top: 110, right: 82, fontFamily: 'Arial', fontSize: 23, letterSpacing: 3, color: light ? '#66715e' : muted}}>{label}</div>
</>;

const Bank = ({color = ink}: {color?: string}) => <svg width="340" height="300" viewBox="0 0 340 300" style={{filter: 'drop-shadow(5px 8px 1px #18230e40)', rotate: '-0.6deg'}}>
  <path d="M25 100 L170 25 L315 100 Z M35 255 H305 V280 H35 Z" fill={color}/>
  <path d="M64 120 V240 M132 120 V240 M200 120 V240 M268 120 V240" stroke={color} strokeWidth="28"/>
  <text x="170" y="88" fill={color === ink ? paper : ink} fontFamily="Arial" fontSize="28" textAnchor="middle">BANK</text>
</svg>;

const Factory = ({color = ink}: {color?: string}) => <svg width="330" height="270" viewBox="0 0 330 270" style={{filter: 'drop-shadow(5px 8px 1px #18230e40)', rotate: '0.7deg'}}>
  <path d="M25 235 V110 L115 60 V110 L205 60 V235 Z M230 235 V100 H285 V235 Z M250 100 V35 H278 V100" fill={color}/>
  {[60, 115, 170].map(x => <path key={x} d={`M${x} 145 V175`} stroke={green} strokeWidth="22"/>)}
  <path d="M10 245 H315" stroke={color} strokeWidth="8"/>
</svg>;

const Facts = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps + 5.8;
  return <AbsoluteFill style={{backgroundColor: ink, color: paper, fontFamily: 'Arial', opacity: interpolate(t, [5.8, 6.15], [0, 1], ease), overflow: 'hidden'}}>
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 30% 55%, #2a3920, transparent 65%)'}}/>
    <InkGrain/>
    <Img src={staticFile('brand/dark-grain.png')} style={{position: 'absolute', width: '100%', height: '100%', objectFit: 'cover', opacity: 0.13, mixBlendMode: 'screen'}}/>
    <Interactive.Div name="Policy depth rails" style={{position: 'absolute', inset: -120, translate: interpolate(t, [5.8, 7, 14.1, 15.2, 18.1, 19.7], ['60px 180px', '0px 0px', '0px 0px', '-90px -80px', '-90px -80px', '80px -160px'], travel)}}>
      <svg width="1320" height="2160"><ellipse cx="650" cy="1000" rx="480" ry="650" fill="none" stroke="#A5CA5835" strokeWidth="2"/><path d="M50 400 H1200 V1720 H160 V600 M0 1850 L1320 350" fill="none" stroke="#AFB7AA25" strokeWidth="2"/></svg>
    </Interactive.Div>
    <Interactive.Div name="Rate and stock facts independent" style={{position: 'absolute', inset: 0, translate: interpolate(t, [5.8, 6.8, 14.0, 15.2], ['180px 250px', '0px 0px', '0px 0px', '-240px -400px'], travel), opacity: interpolate(t, [14, 15], [1, 0], ease), scale: interpolate(t, [6, 7, 14, 15], [1.1, 1, 1, 0.7], {...travel, output: 'perceptual-scale'})}}>
      <div style={{position: 'absolute', left: 110, top: 340, fontSize: 30, letterSpacing: 4, color: muted}}>18 NOVEMBER 2026</div>
      <div style={{position: 'absolute', left: 100, top: 460, fontFamily: 'Georgia', fontSize: 280, letterSpacing: -18}}>6<span style={{fontSize: 140}}>%</span></div>
      <div style={{position: 'absolute', left: 120, top: 790, fontSize: 35, color: green}}>BI-Rate · Bank Indonesia</div>
      <Interactive.Div name="IHSG strip enters beneath rate" style={{position: 'absolute', left: 270, top: 950, width: 710, height: 330, borderTop: `2px solid ${rust}`, borderBottom: `2px solid ${rust}`, backgroundColor: '#1d1714', padding: 45, rotate: '-5deg', boxShadow: '30px 35px 40px #0007', translate: interpolate(t, [9.48, 10.5], ['500px 250px', '0px 0px'], travel), opacity: interpolate(t, [9.48, 10.3], [0, 1], ease)}}>
        <div style={{fontSize: 33, letterSpacing: 3}}>IHSG</div><div style={{fontFamily: 'Georgia', fontSize: 112, color: '#CE9786'}}>−1,07%</div>
        <div style={{fontSize: 25, color: muted, marginTop: 8}}>Penutupan 18 Nov · Bloomberg Technoz</div>
      </Interactive.Div>
    </Interactive.Div>
    <Interactive.Div name="One policy two sides" style={{position: 'absolute', left: 180, top: 510, width: 720, opacity: interpolate(t, [14.1, 14.7, 18.2, 19.1], [0, 1, 1, 0], ease), translate: interpolate(t, [14.1, 14.9, 18.2, 19.1], ['220px 220px', '0px 0px', '0px 0px', '-230px -280px'], travel), rotate: interpolate(t, [14.2, 15.2, 16.48, 17.4], ['12deg', '-8deg', '-8deg', '8deg'], travel)}}>
      <div style={{fontFamily: 'Georgia', fontSize: 88, textAlign: 'center'}}>Obat atau racun?</div>
      <svg width="720" height="660" viewBox="0 0 720 660">
        <defs><linearGradient id="two-sides"><stop stopColor="#73934e"/><stop offset=".5" stopColor="#293521"/><stop offset="1" stopColor="#7b4c40"/></linearGradient></defs>
        <circle cx="360" cy="330" r="225" fill="url(#two-sides)" stroke="#9caa8e" strokeWidth="3"/>
        <circle cx="360" cy="330" r="190" fill="none" stroke="#d0d5c15c" strokeWidth="3" strokeDasharray="2 18"/>
        <text x="360" y="365" textAnchor="middle" fontFamily="Georgia" fontSize="128" fill={paper}>6%</text>
        <path d="M360 100 V60 M360 560 V600" stroke={green} strokeWidth="8"/>
      </svg>
    </Interactive.Div>
    <Interactive.Div name="Editorial BI decision sheet" style={{position: 'absolute', left: 110, top: 380, width: 860, height: 920, color: ink, padding: 65, isolation: 'isolate', filter: 'drop-shadow(6px 9px 2px #0007) drop-shadow(25px 32px 24px #0005)', transformOrigin: '90% 50%', opacity: interpolate(t, [18.3, 18.9], [0, 1], ease), translate: interpolate(t, [18.3, 18.43, 19.05, 19.5, 26.48, 26.68, 27.4], ['650px 300px', '680px 325px', '-14px 12px', '0px 0px', '0px 0px', '28px 16px', '-650px -100px'], travel), rotate: interpolate(t, [18.3, 18.43, 19.05, 19.5, 26.48, 26.68, 27.4], ['17deg', '19deg', '-4.2deg', '-3deg', '-3deg', '-1.8deg', '-14deg'], travel), scale: interpolate(t, [18.3, 19.5, 26.6, 27.4], [0.75, 1, 1, 1.4], {...travel, output: 'perceptual-scale'})}}>
      <div style={{position: 'absolute', inset: '11px -10px -14px 12px', backgroundColor: '#bdb79c', rotate: '0.8deg', zIndex: -2, clipPath: 'polygon(0 0,99.4% 0.8%,100% 98.7%,0.7% 100%)'}}><PaperGrain strength={0.85}/></div>
      <div style={{position: 'absolute', inset: 0, backgroundColor: '#eae3ce', zIndex: -1, clipPath: 'polygon(0.4% 0.2%,30% 0,64% 0.4%,99.5% 0,100% 27%,99.6% 53%,100% 99.1%,68% 100%,32% 99.7%,0.4% 100%,0 68%,0.3% 35%)'}}>
        <PaperGrain creased strength={0.9}/>
        <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(100deg, #fff5, transparent 18%, transparent 78%, #564e2926)', boxShadow: 'inset 0 0 55px #73653a18'}}/>
      </div>
      <div style={{position: 'absolute', left: 75, top: -18, width: 180, height: 48, rotate: '-6deg', backgroundColor: '#c6bb8cbb', boxShadow: '1px 3px 2px #0002'}}><PaperGrain strength={0.8}/></div>
      <div style={{fontSize: 28, letterSpacing: 4, borderBottom: '2px solid #939d87', paddingBottom: 28}}>KEPUTUSAN BANK INDONESIA</div>
      <div style={{fontSize: 34, marginTop: 38}}>18 November 2026</div>
      <div style={{fontFamily: 'Georgia', fontSize: 148, marginTop: 50}}>+25 <span style={{fontSize: 65}}>bps</span></div>
      <div style={{fontSize: 29, color: '#5c6e49'}}>0,25 poin persentase</div>
      <div style={{marginTop: 70, fontFamily: 'Georgia', fontSize: 100}}>5,75% <span style={{fontSize: 70}}>→</span></div>
      <div style={{fontFamily: 'Georgia', fontSize: 154, color: olive, opacity: interpolate(t, [25.54, 26.15], [0.25, 1], ease)}}>6%</div>
      <div style={{position: 'absolute', bottom: 45, left: 65, fontSize: 25}}>Sumber: BI · RDG 18 November 2026</div>
    </Interactive.Div>
    <Identity label="KEPUTUSAN & PASAR"/>
  </AbsoluteFill>;
};

const Diagnosis = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps + 26.6;
  return <AbsoluteFill style={{backgroundColor: '#e9e5d6', color: ink, fontFamily: 'Arial', overflow: 'hidden', translate: interpolate(t, [26.6, 27.25], ['1080px 0px', '0px 0px'], travel), clipPath: 'polygon(1% 0,100% 0,100% 100%,0.6% 100%,0 91%,0.9% 78%,0.2% 65%,1.1% 52%,0 39%,0.8% 25%,0.3% 12%)'}}>
    <AbsoluteFill style={{backgroundImage: 'radial-gradient(ellipse at 65% 40%, #d5dfbd, transparent 65%), repeating-linear-gradient(0deg,transparent 0px,transparent 79px,#40513012 80px)'}}/>
    <PaperGrain creased strength={0.8}/>
    <div style={{position: 'absolute', left: -85, bottom: -45, width: 1260, height: 230, backgroundColor: '#bfc8a5', rotate: '-5deg', clipPath: 'polygon(0 10%,9% 6%,21% 9%,35% 2%,49% 5%,66% 0,80% 6%,100% 2%,100% 100%,0 100%)', boxShadow: '0 -8px 20px #26351620'}}><PaperGrain creased strength={0.8}/></div>
    <Interactive.Div name="Alarm panel camera to inflation" style={{position: 'absolute', inset: 0, translate: interpolate(t, [26.6, 27.5, 35.1, 36.2, 41.9, 42.9], ['70px 140px', '0px 0px', '0px 0px', '-1080px 0px', '-1080px 0px', '-1450px -180px'], travel), opacity: interpolate(t, [42, 42.9], [1, 0], ease)}}>
      <div style={{position: 'absolute', left: 135, top: 600, width: 1910, height: 855, backgroundColor: '#f0ead9', rotate: '0.35deg', boxShadow: '3px 5px 1px #52623720, 12px 20px 25px #1d2c1820', clipPath: 'polygon(0.3% 0,99.6% 0.6%,100% 99%,68% 100%,34% 99.7%,0 100%)'}}><PaperGrain creased strength={0.8}/></div>
      <div style={{position: 'absolute', left: 105, top: 320, fontFamily: 'Georgia', fontSize: 88}}>Dua alarm.</div>
      <svg width="2200" height="1500" style={{position: 'absolute', top: 180, overflow: 'visible'}}>
        <path d="M160 460 H2020 V1120 H160 Z M0 1230 H2200" fill="none" stroke="#64794b" strokeWidth="2" opacity=".4"/>
        <circle cx="540" cy="410" r="30" fill={olive}/>
        <circle cx="540" cy="700" r="170" fill="#d7dfc7" stroke="#788f5b" strokeWidth="4"/>
        <text x="540" y="745" textAnchor="middle" fontSize="145" fontFamily="Georgia" fill={ink}>Rp</text>
        <path d="M330 580 Q320 780 410 875 M750 580 Q760 780 670 875" fill="none" stroke={rust} strokeWidth="9" pathLength="1" strokeDasharray="1" strokeDashoffset={interpolate(t, [30.7, 31.6], [1, 0], ease)}/>
        <text x="540" y="1070" textAnchor="middle" fontSize="48" fill={ink}>Tekanan rupiah</text>
        <text x="540" y="1145" textAnchor="middle" fontSize="30" fill="#657459">Ilustrasi tekanan nilai tukar</text>
        <text x="1620" y="430" textAnchor="middle" fill={ink} fontFamily="Georgia" fontSize="96">Inflasi Oktober</text>
        <text x="1620" y="640" textAnchor="middle" fill={ink} fontFamily="Georgia" fontSize="160">3,23%</text>
        <text x="1620" y="710" textAnchor="middle" fill="#53683d" fontSize="34">2026 · yoy</text>
        <rect x="1220" y="900" width="800" height="70" rx="35" fill="#c4d2af"/>
        <path d="M1220 885 V990 M2020 885 V990" stroke={ink} strokeWidth="4"/>
        <path d="M1912 835 V980" stroke={ink} strokeWidth="7"/>
        <circle cx="1912" cy="830" r="13" fill={olive}/>
        <text x="1912" y="790" textAnchor="middle" fill={ink} fontSize="30">Aktual</text>
        <text x="1220" y="1060" fontSize="38" fill={ink} textAnchor="middle">1,5%</text><text x="2020" y="1060" fontSize="38" fill={ink} textAnchor="middle">3,5%</text>
        <text x="1620" y="1170" fontSize="32" fill={ink} textAnchor="middle">Sasaran inflasi 2026</text>
        <text x="1620" y="1240" fontSize="26" fill="#657459" textAnchor="middle">Sumber: BI · RDG 18 November 2026</text>
      </svg>
    </Interactive.Div>
    <Interactive.Div name="Global risks then authentic MSCI document" style={{position: 'absolute', inset: 0, opacity: interpolate(t, [42.1, 42.8], [0, 1], ease), translate: interpolate(t, [42.1, 43.1, 48.1, 48.9], ['300px 200px', '0px 0px', '0px 0px', '-800px -300px'], travel)}}>
      <div style={{position: 'absolute', top: 330, left: 110, fontFamily: 'Georgia', fontSize: 85}}>Risiko dari luar.</div>
      <div style={{position: 'absolute', top: 500, left: 160, width: 760, borderLeft: `10px solid ${olive}`, paddingLeft: 35}}><div style={{fontSize: 38}}>Bunga Amerika</div><div style={{fontSize: 30, color: '#5d6e4e', marginTop: 18}}>Skenario risiko, bukan kepastian</div></div>
      <Interactive.Div name="MSCI original PDF focus" style={{position: 'absolute', top: 750, left: 140, width: 820, height: 640, backgroundColor: '#faf7ee', boxShadow: '3px 5px 1px #16210c35, 18px 30px 35px #16210c35, -10px 11px 0 #b9b69f', overflow: 'hidden', rotate: interpolate(t, [45.2, 45.9, 46.25, 48.1, 48.9], ['-7deg', '-2.4deg', '-3deg', '-3deg', '-12deg'], travel), translate: interpolate(t, [45.2, 45.9, 46.25, 48.1, 48.9], ['150px 180px', '-7px 8px', '0px 0px', '0px 0px', '-320px -200px'], travel), scale: interpolate(t, [45.2, 46.2, 48.1, 48.9], [0.8, 1, 1, 1.6], {...travel, output: 'perceptual-scale'}), opacity: interpolate(t, [45.2, 46.1], [0, 1], ease)}}>
        <Img src={staticFile('episodes/004-bi-rate-6-persen/assets/derived/msci-page-1.png')} style={{width: 820, height: 'auto'}}/>
        <PaperGrain strength={0.25}/>
        <svg width="820" height="640" style={{position: 'absolute', left: 0, top: 0, mixBlendMode: 'multiply', pointerEvents: 'none'}}>
          <path d="M57 124 C210 121 405 126 756 122" stroke="#a5c557" strokeWidth="19" opacity="0.52" fill="none" strokeLinecap="butt" pathLength="1" strokeDasharray="1" strokeDashoffset={interpolate(t, [46.35, 46.95], [1, 0], {...ease, easing: Easing.bezier(0.35, 0.1, 0.65, 0.9)})}/>
          <path d="M58 146 C230 143 410 147 572 144" stroke="#a5c557" strokeWidth="19" opacity="0.52" fill="none" strokeLinecap="butt" pathLength="1" strokeDasharray="1" strokeDashoffset={interpolate(t, [47.02, 47.55], [1, 0], {...ease, easing: Easing.bezier(0.35, 0.1, 0.65, 0.9)})}/>
        </svg>
        <div style={{position: 'absolute', left: 35, bottom: 30, backgroundColor: ink, color: paper, padding: '18px 25px', fontSize: 28}}>KONSULTASI · 15 OKTOBER 2026</div>
      </Interactive.Div>
    </Interactive.Div>
    <Identity light label="TEKANAN & RISIKO"/>
  </AbsoluteFill>;
};

const Allocation = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps + 48.1;
  return <AbsoluteFill style={{backgroundColor: paper, color: ink, fontFamily: 'Arial', overflow: 'hidden', opacity: interpolate(t, [48.1, 48.75], [0, 1], ease)}}>
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 70% 50%, #cbd7b7, transparent 70%)'}}/>
    <PaperGrain creased strength={0.75}/>
    <Interactive.Div name="Allocation camera reveals choices then follows contract" style={{position: 'absolute', inset: 0, translate: interpolate(t, [48.1, 49.1, 51.8, 53.2, 58.1, 59.7, 63.9, 65.1], ['100px 160px', '0px 0px', '0px 0px', '0px -80px', '0px -80px', '-40px 0px', '-40px 0px', '-200px -210px'], travel), scale: interpolate(t, [48.1, 49.1, 51.8, 53.2, 58.1, 59.7, 63.9, 65.1], [1.12, 1, 1, 0.95, 0.95, 1.08, 1.08, 1.15], {...travel, output: 'perceptual-scale'}), opacity: interpolate(t, [64.1, 65.3], [1, 0.2], ease)}}>
      <svg width="1080" height="1500" style={{position: 'absolute', opacity: 0.3}}><ellipse cx="570" cy="950" rx="480" ry="560" stroke="#64794b" strokeWidth="2" fill="none"/><path d="M50 400 H1030 V1420 H110 V580 M0 1320 L1080 700" stroke="#72865d" strokeWidth="1" fill="none"/></svg>
      <svg width="1080" height="1450" style={{position: 'absolute', top: 20}}>
        <circle cx="540" cy="540" r="85" fill={ink}/>
        <text x="540" y="555" fill={paper} textAnchor="middle" fontSize="25">INVESTOR</text>
        <path d="M540 625 V730 H280 V850 M540 730 H800 V850" fill="none" stroke="#6e8056" strokeWidth="7"/>
        <path d="M540 625 V730 H800 V850" fill="none" stroke={olive} strokeWidth="12" pathLength="1" strokeDasharray="1" strokeDashoffset={interpolate(t, [58.16, 60.5], [1, 0], ease)}/>
        {[0, 1, 2].map(i => <circle key={i} cx={510 + i * 30} cy="590" r="8" fill={green}/>)}
        <circle cx={interpolate(t, [54.2, 54.5, 54.9, 55.2], [540, 540, 280, 280], travel)} cy={interpolate(t, [54.2, 54.5, 54.9, 55.2], [625, 730, 730, 850], travel)} r="15" fill={olive} opacity={interpolate(t, [54.2, 54.4, 55.1, 55.5], [0, 1, 1, 0], ease)}/>
        <circle cx={interpolate(t, [56.14, 56.5, 56.9, 57.3], [540, 540, 800, 800], travel)} cy={interpolate(t, [56.14, 56.5, 56.9, 57.3], [625, 730, 730, 850], travel)} r="15" fill={olive} opacity={interpolate(t, [56.14, 56.3, 57.2, 57.6], [0, 1, 1, 0], ease)}/>
      </svg>
      <Interactive.Div name="US bond sheet" style={{position: 'absolute', top: 870, left: 105, width: 360, height: 420, backgroundColor: '#e3e6db', border: '2px solid #9eaa8e', padding: 32, rotate: '-7deg', boxShadow: '20px 30px 30px #283b202b', opacity: interpolate(t, [53.8, 54.7], [0.2, 1], ease)}}>
        <PaperGrain strength={0.9}/>
        <div style={{fontFamily: 'Georgia', fontSize: 90}}>$</div><div style={{fontFamily: 'Georgia', fontSize: 45, lineHeight: 1.2, marginTop: 18}}>Obligasi<br/>Amerika</div><div style={{height: 2, backgroundColor: '#91a17d', marginTop: 32}}/><div style={{fontSize: 25, marginTop: 22}}>Pilihan alokasi</div>
      </Interactive.Div>
      <Interactive.Div name="Rupiah asset sheet" style={{position: 'absolute', top: 870, left: 610, width: 360, height: 420, backgroundColor: '#d5e0bd', border: `2px solid ${olive}`, padding: 32, rotate: '6deg', boxShadow: '20px 30px 30px #283b202b', opacity: interpolate(t, [55.5, 56.7], [0.2, 1], ease), translate: interpolate(t, [58.16, 60.5], ['0px 0px', '0px -35px'], ease)}}>
        <PaperGrain creased strength={0.8}/>
        <div style={{fontFamily: 'Georgia', fontSize: 90}}>Rp</div><div style={{fontFamily: 'Georgia', fontSize: 45, lineHeight: 1.2, marginTop: 18}}>Aset<br/>Indonesia</div><div style={{height: 2, backgroundColor: '#91a17d', marginTop: 32}}/><div style={{fontSize: 25, marginTop: 22}}>Daya tarik relatif</div>
      </Interactive.Div>
    </Interactive.Div>
    <div style={{position: 'absolute', left: 110, top: 300, fontFamily: 'Georgia', fontSize: 82, width: 870, opacity: interpolate(t, [64.1, 65.2], [1, 0], ease)}}>Bunga → pilihan aset</div>
    <Interactive.Div name="Asset becomes credit contract" style={{position: 'absolute', left: 160, top: 480, width: 760, height: 860, backgroundColor: '#ede7d4', boxShadow: '4px 6px 1px #77745866, 30px 35px 50px #283b203d, -11px 12px 0 #c2bca3', padding: 65, opacity: interpolate(t, [64.1, 65.2], [0, 1], ease), translate: interpolate(t, [64.1, 64.95, 65.3, 67.9, 68.6], ['480px 420px', '-8px 9px', '0px 0px', '0px 0px', '-850px -200px'], travel), rotate: interpolate(t, [64.1, 64.95, 65.3, 67.9, 68.6], ['16deg', '-4.8deg', '-4deg', '-4deg', '-14deg'], travel), scale: interpolate(t, [64.1, 65.3, 67.9, 68.6], [0.6, 1, 1, 1.45], {...travel, output: 'perceptual-scale'})}}>
      <PaperGrain creased strength={0.85}/>
      <div style={{position: 'absolute', top: -12, right: 85, width: 140, height: 38, backgroundColor: '#c1b785aa', rotate: '4deg'}}><PaperGrain strength={0.9}/></div>
      <div style={{fontSize: 26, letterSpacing: 4}}>PERJANJIAN KREDIT</div><div style={{fontFamily: 'Georgia', fontSize: 90, lineHeight: 1.1, marginTop: 65}}>Ada<br/>efek samping.</div>
      <div style={{height: 2, backgroundColor: '#a7b299', marginTop: 55}}/><div style={{fontSize: 36, marginTop: 40}}>Biaya pembiayaan</div><div style={{fontSize: 29, color: '#6b765d', marginTop: 25}}>Rumah · usaha · ekspansi</div>
      <svg width="590" height="200" style={{position: 'absolute', bottom: 50, left: 65}}><path d="M0 160 H590 M20 120 Q100 40 150 125 T300 100 T450 110" fill="none" stroke="#7f8d71" strokeWidth="3"/><text x="0" y="195" fill="#66715e" fontSize="20">ILUSTRASI KONTRAK</text></svg>
    </Interactive.Div>
    <Identity light label="TRANSMISI KEBIJAKAN"/>
  </AbsoluteFill>;
};

const Credit = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps + 68;
  return <AbsoluteFill style={{backgroundColor: paper, color: ink, fontFamily: 'Arial', opacity: interpolate(t, [68, 68.6], [0, 1], ease), overflow: 'hidden'}}>
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 20% 55%, #d1dcbe, transparent 70%)'}}/>
    <PaperGrain creased strength={0.75}/>
    <svg width="1080" height="1920" style={{position: 'absolute', opacity: 0.25}}><path d="M65 320 H1005 V1450 H130 V480 M0 1600 L1080 550" stroke="#6d8255" strokeWidth="1" fill="none"/><ellipse cx="580" cy="950" rx="470" ry="600" fill="none" stroke="#829669" strokeWidth="2"/></svg>
    <div style={{position: 'absolute', top: 310, left: 105, fontFamily: 'Georgia', fontSize: 84, opacity: interpolate(t, [81, 82], [1, 0], ease)}}>Beban bisa bertambah.</div>
    <Interactive.Div name="Credit camera home to business debt" style={{position: 'absolute', inset: 0, translate: interpolate(t, [68, 69.2, 71.2, 72.3, 76.5, 78.4, 80.9, 82], ['80px -80px', '0px 0px', '0px 0px', '-15px -35px', '-15px -35px', '-15px -35px', '-15px -35px', '0px -60px'], travel), scale: interpolate(t, [68, 69.2, 76.5, 78.4, 80.9, 82], [1.04, 1, 1, 1.03, 1.03, 0.95], {...travel, output: 'perceptual-scale'}), opacity: interpolate(t, [81, 82], [1, 0], ease)}}>
      <div style={{position: 'absolute', top: 500, left: 370, filter: 'drop-shadow(15px 25px 10px #12210a28)'}}><Bank/></div>
      <svg width="1080" height="1490" style={{position: 'absolute'}}>
        <path d="M540 780 V870 H240 V1090 M540 870 H820 V1090" fill="none" stroke="#9caa89" strokeWidth="9"/>
        <path d="M540 780 V870 H240 V1090" fill="none" stroke={olive} strokeWidth="9" pathLength="1" strokeDasharray="1" strokeDashoffset={interpolate(t, [71.22, 72.1], [1, 0], ease)}/>
        <path d="M540 870 H820 V1090" fill="none" stroke={olive} strokeWidth="9" pathLength="1" strokeDasharray="1" strokeDashoffset={interpolate(t, [72.3, 74.1], [1, 0], ease)}/>
        <path d="M110 1200 L240 1080 L370 1200 M135 1180 V1370 H345 V1180" fill="#d0d9c3" stroke={ink} strokeWidth="9"/>
        <rect x="215" y="1260" width="50" height="110" fill={ink}/>
        <text x="240" y="1450" textAnchor="middle" fontSize="36" fill={ink}>KPR baru</text>
      </svg>
      <div style={{position: 'absolute', top: 1100, left: 655}}><Factory/></div>
      <div style={{position: 'absolute', top: 1410, left: 620, width: 390, textAlign: 'center', fontSize: 34}}>Usaha & ekspansi</div>
      <Interactive.Div name="Debt commitments stack at business" style={{position: 'absolute', left: 660, top: 910, width: 310, opacity: interpolate(t, [78.26, 79.6], [0, 1], ease), translate: interpolate(t, [78.26, 79.6], ['35px 0px', '0px 0px'], ease)}}>
        <div style={{position: 'relative', backgroundColor: '#b89d8b', height: 35, width: 260, rotate: '-3deg', boxShadow: '3px 5px 3px #1a241a30'}}><PaperGrain strength={0.8}/></div><div style={{position: 'relative', backgroundColor: '#c7b4a1', height: 35, width: 280, marginTop: 5, rotate: '2deg', boxShadow: '3px 5px 3px #1a241a30'}}><PaperGrain strength={0.8}/></div><div style={{position: 'relative', backgroundColor: '#d3c6b7', height: 35, width: 300, marginTop: 5, boxShadow: '3px 5px 3px #1a241a30'}}><PaperGrain strength={0.8}/></div><div style={{fontSize: 25, marginTop: 18}}>Kewajiban utang besar</div>
      </Interactive.Div>
    </Interactive.Div>
    <Interactive.Div name="Deposits fund the bank" style={{position: 'absolute', inset: 0, opacity: interpolate(t, [81.1, 82.1, 85.9, 86.45], [0, 1, 1, 0], ease), translate: interpolate(t, [81.1, 82.1, 85.9, 86.7], ['0px 200px', '0px 0px', '0px 0px', '-100px 0px'], travel)}}>
      <div style={{position: 'absolute', top: 330, left: 110, fontFamily: 'Georgia', fontSize: 84, lineHeight: 1.1}}>Bank juga<br/>punya biaya.</div>
      <svg width="1080" height="1400" style={{position: 'absolute'}}>
        <path d="M240 800 H540 V940 M540 1190 V1300 H890" fill="none" stroke={olive} strokeWidth="9"/>
        <rect x="100" y="650" width="260" height="220" rx="12" fill="#d0dabf" stroke="#6a8151" strokeWidth="3"/>
        <text x="230" y="740" textAnchor="middle" fill={ink} fontSize="56" fontFamily="Georgia">Rp</text><text x="230" y="810" textAnchor="middle" fill={ink} fontSize="28">DEPOSITO</text>
        <circle cx="890" cy="1300" r="70" fill="#d0dabf" stroke="#6a8151" strokeWidth="3"/><text x="890" y="1310" textAnchor="middle" fill={ink} fontSize="28">Kredit</text>
      </svg>
      <div style={{position: 'absolute', top: 920, left: 370}}><Bank/></div>
      <div style={{position: 'absolute', top: 815, left: 590, fontSize: 34, color: '#754538', opacity: interpolate(t, [83.34, 84.3], [0, 1], ease)}}>Biaya dana ↑</div>
      <div style={{position: 'absolute', top: 1380, left: 110, fontSize: 27, color: '#66715e'}}>Margin tidak otomatis bertambah.</div>
    </Interactive.Div>
    <Identity light label="KREDIT & BIAYA DANA"/>
  </AbsoluteFill>;
};

const MarketAndClosing = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps + 109.6;
  return <AbsoluteFill style={{backgroundColor: ink, color: paper, fontFamily: 'Arial', overflow: 'hidden', opacity: interpolate(t, [109.6, 110.3, 134.8, 135.38], [0, 1, 1, 0], ease)}}>
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 60% 50%, #2b3821 0%, transparent 68%)'}}/>
    <InkGrain/>
    <Img src={staticFile('brand/dark-grain.png')} style={{position: 'absolute', width: '100%', height: '100%', objectFit: 'cover', opacity: 0.12, mixBlendMode: 'screen'}}/>
    <Interactive.Div name="Closing background depth" style={{position: 'absolute', inset: -130, translate: interpolate(t, [109.6, 111, 120.1, 121.8, 132, 134.2], ['70px 140px', '0px 0px', '0px 0px', '-80px -130px', '-80px -130px', '-20px -220px'], travel)}}>
      <svg width="1340" height="2180" opacity=".25"><ellipse cx="780" cy="1000" rx="560" ry="750" stroke={green} strokeWidth="2" fill="none"/><path d="M100 400 H1250 V1800 H210 V600 M0 1850 L1340 350" stroke={muted} strokeWidth="1" fill="none"/></svg>
    </Interactive.Div>
    <Interactive.Div name="Market camera reveals multiple factors" style={{position: 'absolute', inset: 0, translate: interpolate(t, [109.6, 111, 114.1, 115.3, 120.1, 121.2], ['100px 220px', '0px 0px', '0px 0px', '0px -50px', '0px -50px', '-360px -240px'], travel), scale: interpolate(t, [109.6, 111, 114.1, 115.3, 120.1, 121.2], [1.18, 1, 1, 0.93, 0.93, 0.75], {...travel, output: 'perceptual-scale'}), opacity: interpolate(t, [120.1, 121.2], [1, 0], ease)}}>
      <div style={{position: 'absolute', top: 310, left: 110, fontFamily: 'Georgia', fontSize: 84}}>Bukan satu sebab.</div>
      <svg width="1080" height="1440" style={{position: 'absolute'}}>
        <path d="M540 820 L250 560 M540 820 L830 560 M540 820 L830 1110" stroke="#73855d" strokeWidth="6" fill="none"/>
        <path d="M540 820 L830 560" stroke={green} strokeWidth="7" fill="none" pathLength="1" strokeDasharray="1" strokeDashoffset={interpolate(t, [114.58, 115.7], [1, 0], ease)}/>
        <circle cx="540" cy="820" r="135" fill="#35251e" stroke={rust} strokeWidth="3"/><text x="540" y="810" fill={paper} fontFamily="Georgia" fontSize="60" textAnchor="middle">IHSG</text><text x="540" y="872" fill="#CE9786" fontSize="35" textAnchor="middle">−1,07%</text>
        <circle cx="250" cy="560" r="85" fill="#202a1c" stroke="#9aa88b" strokeWidth="2"/><text x="250" y="572" fill={paper} fontSize="48" textAnchor="middle">BI</text>
        <circle cx="830" cy="560" r="85" fill="#202a1c" stroke={green} strokeWidth="2"/><text x="830" y="570" fill={paper} fontSize="32" textAnchor="middle">Global</text>
        <circle cx="830" cy="1110" r="85" fill="#202a1c" stroke="#9aa88b" strokeWidth="2"/><text x="830" y="1105" fill={paper} fontSize="28" textAnchor="middle">Sentimen</text><text x="830" y="1140" fill={paper} fontSize="28" textAnchor="middle">pasar</text>
        <g opacity={interpolate(t, [116.88, 117.8], [0, 1], ease)}>
          <circle cx="230" cy="1160" r="100" fill="#22341c" stroke={green} strokeWidth="3"/><text x="230" y="1190" fill={paper} fontSize="76" fontFamily="Georgia" textAnchor="middle">Rp</text>
          <text x="230" y="1320" fill={muted} fontSize="29" textAnchor="middle">Instrumen berbeda</text>
        </g>
      </svg>
      <div style={{position: 'absolute', left: 110, top: 1415, fontSize: 25, color: muted}}>IHSG: Bloomberg Technoz · 18 November 2026</div>
    </Interactive.Div>
    <Interactive.Div name="Wangsit mascot and two watchpoints" style={{position: 'absolute', inset: 0, opacity: interpolate(t, [120.4, 121.4, 132.3, 133.3], [0, 1, 1, 0], ease), translate: interpolate(t, [120.4, 121.5, 132.3, 133.5], ['120px 180px', '0px 0px', '0px 0px', '0px 250px'], travel)}}>
      <div style={{position: 'absolute', top: 310, left: 110, fontFamily: 'Georgia', fontSize: 90, lineHeight: 1.05}}>Wangsit<br/><span style={{color: green}}>Dukun Bursa.</span></div>
      <Interactive.Div name="Mascot points to stability and growth" style={{position: 'absolute', left: -90, top: 720, width: 650, translate: interpolate(t, [120.4, 121.7, 128, 129.2], ['-220px 180px', '0px 0px', '0px 0px', '0px -35px'], ease)}}>
        <Img src={staticFile('brand/mascot-pointing.png')} style={{width: 650, height: 710, objectFit: 'contain', filter: 'drop-shadow(18px 26px 18px #0007)'}}/>
      </Interactive.Div>
      <svg width="1080" height="1470" style={{position: 'absolute'}}>
        <path d="M490 920 H570 V760 H780 M570 920 V1170 H780" fill="none" stroke="#7d915e" strokeWidth="5"/>
        <circle cx="780" cy="760" r="120" fill="#22341c" stroke={green} strokeWidth="4"/><text x="780" y="796" textAnchor="middle" fill={paper} fontFamily="Georgia" fontSize="100">Rp</text>
        <text x="780" y="600" textAnchor="middle" fill={paper} fontSize="38">Stabilitas rupiah</text>
        <circle cx="780" cy="1170" r="120" fill="#22341c" stroke={green} strokeWidth="4"/>
        <path d="M710 1225 V1150 L760 1120 V1150 L810 1120 V1225 Z M830 1225 V1110 H855 V1225" fill={green}/>
        <text x="780" y="1370" textAnchor="middle" fill={paper} fontSize="38">Tenaga pertumbuhan</text>
        <circle cx="780" cy="760" r="139" fill="none" stroke={paper} strokeWidth="3" opacity={interpolate(t, [128.38, 129.1], [0, 0.7], ease)}/>
        <circle cx="780" cy="1170" r="139" fill="none" stroke={paper} strokeWidth="3" opacity={interpolate(t, [130.34, 131.3], [0, 0.7], ease)}/>
      </svg>
    </Interactive.Div>
    <Interactive.Div name="Original logo settles in closing" style={{position: 'absolute', left: 82, top: 75, width: 175, height: 90, translate: interpolate(t, [132.42, 134.1], ['0px 0px', '370px 840px'], travel), scale: interpolate(t, [132.42, 134.1], [1, 2.7], {...travel, output: 'perceptual-scale'})}}><Img src={staticFile('brand/logo-dukun-bursa-white.png')} style={{width: '100%', height: '100%', objectFit: 'contain'}}/></Interactive.Div>
  </AbsoluteFill>;
};

export const BiRateReview = () => {
  const {fps} = useVideoConfig();
  return <AbsoluteFill style={{backgroundColor: ink}}>
    <Audio name="Original final narration 135.38s untrimmed at 1x" src={staticFile('episodes/004-bi-rate-6-persen/input/01a1ee9b-33af-7000-8c07-cc54e92bc4f1-1795004652744-6fba4cf3-be9a-4bab-aa69-04a3d54b7a3f-mono.wav')} playbackRate={1}/>
    <Audio name="Very quiet background music throughout" src={staticFile('audio/backgorund-music/mmaudio-start-somewhere-good-512524.mp3')} volume={0.025} loop/>
    <Sequence name="01 Opening preserved" durationInFrames={Math.ceil(6.14 * fps)}><OpeningArt/></Sequence>
    <Sequence name="02–04 Facts question and decision" from={5.8 * fps} durationInFrames={Math.round(21.67 * fps)}><Facts/><EpisodeCaptions offset={5.8} begin={6.14} end={26.94}/></Sequence>
    <Sequence name="05–07 Pressure inflation and risks" from={26.6 * fps} durationInFrames={Math.round(22.3 * fps)}><Diagnosis/><EpisodeCaptions offset={26.6} begin={26.94} end={48.42} light/></Sequence>
    <Sequence name="08–09 Allocation and financing contract" from={48.1 * fps} durationInFrames={Math.round(20.5 * fps)}><Allocation/><EpisodeCaptions offset={48.1} begin={48.42} end={68.2} light/></Sequence>
    <Sequence name="10–11 Borrowing and bank funding" from={68 * fps} durationInFrames={Math.round(18.7 * fps)}><Credit/><EpisodeCaptions offset={68} begin={68.2} end={86.2} light/></Sequence>
    <Sequence name="12–14 Brake liquidity and October credit" from={86.2 * fps} durationInFrames={Math.round(24.2 * fps)}><Mechanism embedded/></Sequence>
    <Sequence name="15–17 Market factors Wangsit and closing" from={109.6 * fps} durationInFrames={Math.round(25.8 * fps)}><MarketAndClosing/><EpisodeCaptions offset={109.6} begin={109.96} end={132.42}/></Sequence>
    <Sequence name="Tactile protection cue" from={Math.round(1.8 * fps)} durationInFrames={fps}><Audio src={staticFile('audio/sfx-kit-main/sounds/mechanical/mechanical-latch-light.wav')} volume={0.09}/></Sequence>
    <Sequence name="Tactile rate cue" from={Math.round(8.62 * fps)} durationInFrames={fps}><Audio src={staticFile('audio/sfx-kit-main/sounds/interface/click-latch-soft.wav')} volume={0.09}/></Sequence>
    <Sequence name="Decision paper cue" from={Math.round(18.58 * fps)} durationInFrames={fps}><Audio src={staticFile('audio/sfx-kit-main/sounds/foley/foley-paper-slide.wav')} volume={0.09}/></Sequence>
    <Sequence name="Brake cue" from={Math.round(91.22 * fps)} durationInFrames={fps}><Audio src={staticFile('audio/sfx-kit-main/sounds/mechanical/mechanical-switch-light.wav')} volume={0.09}/></Sequence>
    <Sequence name="Liquidity cue" from={Math.round(91.82 * fps)} durationInFrames={fps}><Audio src={staticFile('audio/sfx-kit-main/sounds/mechanical/mechanical-slider-light.wav')} volume={0.08}/></Sequence>
    <Sequence name="Whoosh rupiah to portfolio" from={Math.round(2.97 * fps)} durationInFrames={Math.ceil(0.55 * fps)}><Audio src={staticFile('audio/sfx-kit-main/sounds/whooshes/whoosh-medium-soft.wav')} volume={0.28}/></Sequence>
    <Sequence name="Whoosh portfolio to rate" from={Math.round(5.54 * fps)} durationInFrames={Math.ceil(0.55 * fps)}><Audio src={staticFile('audio/sfx-kit-main/sounds/whooshes/whoosh-medium-soft.wav')} volume={0.28}/></Sequence>
    <Sequence name="Whoosh two sides of policy" from={Math.round(14.42 * fps)} durationInFrames={Math.ceil(0.55 * fps)}><Audio src={staticFile('audio/sfx-kit-main/sounds/whooshes/whoosh-medium-soft.wav')} volume={0.25}/></Sequence>
    <Sequence name="Whoosh decision to alarm paper" from={Math.round(26.70 * fps)} durationInFrames={Math.ceil(0.55 * fps)}><Audio src={staticFile('audio/sfx-kit-main/sounds/whooshes/whoosh-medium-soft.wav')} volume={0.30}/></Sequence>
    <Sequence name="Whoosh inflation to global risks" from={Math.round(42.37 * fps)} durationInFrames={Math.ceil(0.55 * fps)}><Audio src={staticFile('audio/sfx-kit-main/sounds/whooshes/whoosh-medium-soft.wav')} volume={0.25}/></Sequence>
    <Sequence name="MSCI highlighter first line" from={Math.round(46.35 * fps)} durationInFrames={Math.ceil(0.46 * fps)}><Audio src={staticFile('audio/sfx-kit-main/sounds/writing-and-drawing/writing-highlighter.wav')} playbackRate={0.85} volume={0.55}/></Sequence>
    <Sequence name="MSCI highlighter second line" from={Math.round(47.02 * fps)} durationInFrames={Math.ceil(0.46 * fps)}><Audio src={staticFile('audio/sfx-kit-main/sounds/writing-and-drawing/writing-highlighter.wav')} playbackRate={0.85} volume={0.50}/></Sequence>
    <Sequence name="Whoosh MSCI to allocation" from={Math.round(48.20 * fps)} durationInFrames={Math.ceil(0.55 * fps)}><Audio src={staticFile('audio/sfx-kit-main/sounds/whooshes/whoosh-medium-soft.wav')} volume={0.28}/></Sequence>
    <Sequence name="Whoosh asset to credit contract" from={Math.round(64.47 * fps)} durationInFrames={Math.ceil(0.55 * fps)}><Audio src={staticFile('audio/sfx-kit-main/sounds/whooshes/whoosh-medium-soft.wav')} volume={0.28}/></Sequence>
    <Sequence name="Credit contract settles" from={Math.round(65.29 * fps)} durationInFrames={Math.ceil(0.32 * fps)}><Audio src={staticFile('audio/sfx-kit-main/sounds/foley/foley-paper-touch.wav')} volume={0.14}/></Sequence>
    <Sequence name="Whoosh lending to bank funding" from={Math.round(81.37 * fps)} durationInFrames={Math.ceil(0.55 * fps)}><Audio src={staticFile('audio/sfx-kit-main/sounds/whooshes/whoosh-medium-soft.wav')} volume={0.25}/></Sequence>
    <Sequence name="Whoosh paper to brake chassis" from={Math.round(86.22 * fps)} durationInFrames={Math.ceil(0.55 * fps)}><Audio src={staticFile('audio/sfx-kit-main/sounds/whooshes/whoosh-medium-soft.wav')} volume={0.30}/></Sequence>
    <Sequence name="October credit figure lands" from={Math.round(104.29 * fps)} durationInFrames={Math.ceil(0.25 * fps)}><Audio src={staticFile('audio/sfx-kit-main/sounds/data/data-number-land.wav')} volume={0.14}/></Sequence>
    <Sequence name="Whoosh credit to market factors" from={Math.round(109.72 * fps)} durationInFrames={Math.ceil(0.55 * fps)}><Audio src={staticFile('audio/sfx-kit-main/sounds/whooshes/whoosh-medium-soft.wav')} volume={0.25}/></Sequence>
    <Sequence name="Whoosh market to Wangsit" from={Math.round(120.72 * fps)} durationInFrames={Math.ceil(0.55 * fps)}><Audio src={staticFile('audio/sfx-kit-main/sounds/whooshes/whoosh-medium-soft.wav')} volume={0.28}/></Sequence>
  </AbsoluteFill>;
};
