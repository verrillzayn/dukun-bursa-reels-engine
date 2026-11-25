import {AbsoluteFill, Audio, Easing, Img, Interactive, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import captions from '../analysis/captions.json';
import {MarketObject} from './MarketObject';

const base = 'episodes/007-global-selloff-part-3/';
const asset = (name: string) => staticFile(`${base}assets/sources/manual-assets/${name}`);
const ease = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.bezier(0.65, 0, 0.25, 1)} as const;

export const Captions = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const ms = frame / fps * 1000;
  const index = captions.findIndex(w => ms >= w.startMs && ms < w.endMs);
  if (index < 0) return null;
  const page = captions.slice(Math.floor(index / 5) * 5, Math.floor(index / 5) * 5 + 5);
  return <div style={{position: 'absolute', left: 90, top: 1570, width: 900, textAlign: 'center', fontSize: 48, lineHeight: 1.55, fontFamily: 'Arial'}}><span style={{background: '#0B0D0C', padding: '10px 16px', boxDecorationBreak: 'clone'}}>{page.map(w => <span key={w.startMs} style={{padding: '4px 2px', color: ms >= w.startMs && ms < w.endMs ? '#10150F' : '#F2F0E8', background: ms >= w.startMs && ms < w.endMs ? '#A5CA58' : 'transparent'}}>{w.text}</span>)}</span></div>;
};

export const CurrencyWorld = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  return <Interactive.Div name="Currency risk to domestic proceeds camera" style={{position: 'absolute', inset: 0, translate: interpolate(t, [0, 6.8, 8.3, 19.7, 21], ['0px 0px', '0px 0px', '-1150px 0px', '-1150px 0px', '-2300px 0px'], ease)}}>
    <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1500}}>
      <Interactive.Div name="Return question" style={{position: 'absolute', left: 100, top: 260, fontFamily: 'Georgia', fontSize: 92, lineHeight: 1.1, color: '#F2F0E8', opacity: interpolate(t, [0, 0.6], [0, 1], ease)}}>Bunga tinggi.<br/><span style={{color: '#A5CA58'}}>Hasil akhirnya?</span></Interactive.Div>
      <Img name="Investor holding money" src={asset('icons8-man-holding-bags-with-money.svg')} style={{position: 'absolute', left: -65, top: 670, width: 360, opacity: 0.45, rotate: '-7deg'}}/>
      <Interactive.Div name="IDR principal and interest" style={{position: 'absolute', left: 350, top: 650, width: 560, translate: interpolate(t, [1.4, 2.8, 6, 6.8], ['0px 120px', '0px 0px', '0px 0px', '0px -35px'], ease)}}>
        <Img name="Rupiah principal" src={staticFile(`${base}assets/reuse/rupiah/Rupiah_100000.png`)} style={{width: 510, rotate: '-9deg', filter: 'drop-shadow(0px 25px 22px #0008)'}}/>
        <Img name="Interest layer in rupiah" src={staticFile(`${base}assets/reuse/rupiah/Rupiah_20000.png`)} style={{position: 'absolute', left: 30, top: -50, width: 380, rotate: '7deg', opacity: interpolate(t, [2.4, 3.4], [0, 1], ease), translate: interpolate(t, [2.4, 3.4], ['0px 90px', '0px 0px'], ease)}}/>
        <div style={{fontSize: 31, letterSpacing: 4, color: '#AFB7AA', marginTop: 38}}>POKOK + BUNGA DALAM IDR</div>
      </Interactive.Div>
      <svg width="1080" height="1500" style={{position: 'absolute', inset: 0}}><path d="M660 1000 V1035 H885 V1060" fill="none" stroke="#A5CA58" strokeWidth="5" pathLength="1" strokeDasharray="1" strokeDashoffset={interpolate(t, [4.8, 5.8], [1, 0], ease)}/><path d="M867 1042 L885 1060 L903 1042" fill="none" stroke="#A5CA58" strokeWidth="5" opacity={interpolate(t, [5.5, 5.8], [0, 1], ease)}/></svg>
      <Interactive.Div name="Currency conversion result" style={{position: 'absolute', left: 220, top: 1080, opacity: interpolate(t, [4.9, 5.8], [0, 1], ease)}}><div style={{fontSize: 34, color: '#AFB7AA', letterSpacing: 3}}>SETELAH KONVERSI</div><div style={{fontSize: 76, color: '#F2F0E8', fontFamily: 'Georgia'}}>Nilai dalam USD</div><div style={{fontSize: 35, color: '#DAB27B', marginTop: 20}}>bergantung juga pada kurs</div></Interactive.Div>
      <Img name="USD proceeds" src={asset('icons8-dollar-bag.svg')} style={{position: 'absolute', left: 790, top: 1060, width: 190, opacity: interpolate(t, [5, 5.8], [0, 1], ease)}}/>
    </div>
    <div style={{position: 'absolute', left: 1150, top: 0, width: 1080, height: 1500}}>
      <Interactive.Div name="Rate is one consideration" style={{position: 'absolute', left: 100, top: 280, color: '#F2F0E8', fontFamily: 'Georgia', fontSize: 85}}>Bunga dan kurs.<br/>Dua pertimbangan.</Interactive.Div>
      <Img name="Bond illustration" src={asset('icons8-bonds.svg')} style={{position: 'absolute', left: 60, top: 720, width: 420, rotate: '-10deg', filter: 'drop-shadow(1px 3px 1px #0009) drop-shadow(7px 18px 12px #0008)'}}/>
      <Interactive.Div name="Verified BI rate" style={{position: 'absolute', left: 590, top: 690, width: 370, opacity: interpolate(t, [11.3, 13.3], [0, 1], ease)}}><div style={{fontSize: 32, letterSpacing: 4, color: '#AFB7AA'}}>BI-RATE</div><div style={{fontSize: 180, color: '#A5CA58', fontFamily: 'Georgia'}}>6%</div><div style={{fontSize: 31, color: '#AFB7AA', whiteSpace: 'nowrap'}}>18 November 2026</div></Interactive.Div>
      <div style={{position: 'absolute', left: 120, top: 1210, width: 800, borderTop: '2px solid #AFB7AA55', paddingTop: 26, fontSize: 37, lineHeight: 1.5, color: '#F2F0E8'}}>Bunga dalam rupiah<br/><span style={{color: '#DAB27B'}}>≠ hasil akhir dalam dolar</span></div>
    </div>
    <div style={{position: 'absolute', left: 2300, top: 0, width: 1080, height: 1500}}>
      <Interactive.Div name="Net sell qualification" style={{position: 'absolute', left: 100, top: 260, color: '#F2F0E8', fontFamily: 'Georgia', fontSize: 89, lineHeight: 1.12}}>Jual saham.<br/><span style={{color: '#A5CA58'}}>Dananya ke mana?</span></Interactive.Div>
      <Img name="Share transaction investor" src={asset('icons8-man-holding-bags-with-money.svg')} style={{position: 'absolute', left: 80, top: 610, width: 370}}/>
      <Interactive.Div name="Reused shares transferred" style={{position: 'absolute', left: 420, top: 690, width: 200, rotate: '-8deg', translate: interpolate(t, [20.5, 21.7], ['-130px 0px', '0px 0px'], ease), opacity: interpolate(t, [22, 23], [1, 0], ease)}}><MarketObject kind="shares" size={200}/><div style={{fontSize: 23, color: '#AFB7AA', textAlign: 'center'}}>SAHAM</div></Interactive.Div>
      <Img name="Domestic sale proceeds" src={asset('icons8-stack-of-money.svg')} style={{position: 'absolute', left: 580, top: 660, width: 320, translate: interpolate(t, [21, 22.5], ['-170px 0px', '0px 0px'], ease)}}/>
      <svg width="1080" height="1500" style={{position: 'absolute', inset: 0, opacity: interpolate(t, [24.2, 25.3], [0, 1], ease)}}><path d="M740 1000 V1100 H215 V1160 M740 1100 H540 V1160 M740 1100 H865 V1160" fill="none" stroke="#AFB7AA" strokeWidth="3"/></svg>
      <Interactive.Div name="Possible proceeds destinations" style={{position: 'absolute', top: 1190, left: 70, width: 940, display: 'flex', justifyContent: 'space-between', color: '#F2F0E8', fontSize: 35, lineHeight: 1.3, textAlign: 'center', opacity: interpolate(t, [24.4, 25.5], [0, 1], ease)}}><span style={{width: 290}}>Tetap di<br/>rekening domestik</span><span style={{width: 290}}>Beli<br/>aset lain</span><span style={{width: 290}}>Dikirim<br/>ke luar negeri</span></Interactive.Div>
    </div>
  </Interactive.Div>;
};

export const GlobalSelloffPart3Sample = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const active = frame >= 75 * fps && frame < 103 * fps;
  return <AbsoluteFill style={{backgroundColor: '#0B0D0C', color: '#F2F0E8', fontFamily: 'Arial', overflow: 'hidden'}}>
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 65% 42%, #25392F 0%, #0B0D0C 72%)'}}/>
    <Img src={staticFile('brand/dark-grain.png')} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: 0.14}}/>
    <div style={{position: 'absolute', left: 64, top: 0, height: 1920, borderLeft: '1px solid #AFB7AA20'}}/>
    <Img name="Dukun Bursa identity" src={staticFile('brand/logo-dukun-bursa-white.png')} style={{position: 'absolute', left: 90, top: 90, width: 200}}/>
    <Audio src={staticFile(`${base}input/01a2024f-a756-7003-a57e-1139276d73ab-1795335238562-a0562d86-5f60-43f3-9ba9-3eb292f3b82e-mono.wav`)}/>
    {active ? <Sequence from={75 * fps} durationInFrames={28 * fps}><CurrencyWorld/></Sequence> : <div style={{position: 'absolute', left: 100, top: 690, fontFamily: 'Georgia', fontSize: 78, lineHeight: 1.3}}>Misteri pasar global<br/><span style={{color: '#A5CA58'}}>Part tiga</span><div style={{marginTop: 55, fontFamily: 'Arial', fontSize: 30, color: '#AFB7AA'}}>Preview scene 01:15–01:43</div></div>}
    <Captions/>
  </AbsoluteFill>;
};
