import {AbsoluteFill, Html5Audio as Audio, Easing, Img, Interactive, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import captions from '../analysis/captions.json';

const base = 'episodes/008-msci-klarifikasi/';
const paper = '#F2F0E8';
const accent = '#A5CA58';
const muted = '#AFB7AA';
const amber = '#DAB27B';
const smooth = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.bezier(0.65, 0, 0.35, 1)} as const;
const settle = {...smooth, easing: Easing.bezier(0.2, 0.8, 0.25, 1)};

export const Backdrop = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  return <AbsoluteFill style={{background: 'linear-gradient(118deg, #1C201B 12%, #141813 54%, #050705 100%)'}}>
    <Img src={staticFile(`${base}assets/source/textures/Paper003_1K-JPG_Color.jpg`)} style={{position:'absolute',left:-80,top:-100,width:1240,height:2120,objectFit:'cover',filter:'grayscale(1) brightness(0.58) contrast(2.3)',mixBlendMode:'soft-light',opacity:0.65}}/>
    <Img src={staticFile(`${base}assets/source/textures/Paper001_1K-JPG_Color.jpg`)} style={{position:'absolute',inset:0,width:'100%',height:'100%',objectFit:'cover',filter:'grayscale(1) brightness(0.527) contrast(2.6)',mixBlendMode:'soft-light',opacity:0.52}}/>
    <div style={{position:'absolute',left:1038,top:-40,width:160,height:2040,background:'#262B23',clipPath:'polygon(8% 0,100% 0,100% 100%,3% 100%,7% 68%,0 43%)',translate:interpolate(t,[55.4,58,60,80,86],['0px 0px','0px 0px','40px 0px','40px 0px','0px 0px'],smooth),filter:'drop-shadow(-5px 0 3px #0009) drop-shadow(-18px 0 22px #0008)'}}>
      <Img src={staticFile(`${base}assets/source/textures/Paper001_1K-JPG_Color.jpg`)} style={{width:'100%',height:'100%',objectFit:'cover',filter:'grayscale(1) brightness(0.5)',mixBlendMode:'soft-light',opacity:0.6}}/>
    </div>
    <Img src={staticFile(`${base}assets/source/brand/dark-grain.png`)} style={{position:'absolute',inset:0,width:'100%',height:'100%',opacity:0.025}}/>
  </AbsoluteFill>;
};

// Conceptual holdings blocks, not certificates or actual portfolio weights.
export const Holding = ({label, color = accent, width = 260}: {label?: string; color?: string; width?: number}) => <svg width={width} height={width * 0.7} viewBox="0 0 260 182" style={{overflow:'visible',filter:'drop-shadow(1px 4px 2px #0009) drop-shadow(8px 18px 16px #0007)'}}>
  <path d="M0 38 L230 11 L260 35 L30 63 Z" fill={color} opacity="0.45"/>
  <path d="M0 53 L230 26 L260 50 L30 78 Z" fill={color} opacity="0.65"/>
  <path d="M0 68 L230 41 L260 65 L30 93 Z" fill={color}/>
  <path d="M30 93 L260 65 V156 L30 182 Z" fill={color}/>
  <path d="M0 68 L30 93 V182 L0 156 Z" fill={color} opacity="0.58"/>
  <path d="M30 93 L260 65" fill="none" stroke="#FFFFFF55" strokeWidth="2"/>
  {label ? <text x="139" y="140" textAnchor="middle" fill="#142011" fontFamily="Georgia" fontSize="33" transform="rotate(-7 139 140)">{label}</text> : <path d="M68 125 L219 107 M68 140 L176 127" stroke="#0B0D0C" opacity="0.22" strokeWidth="5"/>}
</svg>;

export const Mechanism = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const cx = interpolate(t,[0,8.4,10.1,23.8,25.2,31],[540,540,1790,1790,1790,1790],smooth);
  const cy = interpolate(t,[0,8.4,10.1,23.8,25.2,31],[800,800,800,800,2250,2250],smooth);
  return <div style={{position:'absolute',inset:0,clipPath:'inset(240px 0 470px 0)'}}><Interactive.Div name="Index to portfolio to currency shared camera" style={{position:'absolute',width:2500,height:3000,transformOrigin:'0 0',transform:`translate(${540-cx}px, ${820-cy}px)`}}>
    <svg width="2500" height="3000" style={{position:'absolute',inset:0}}>
      <path d="M1010 1020 H1240 Q1300 1020 1300 1080 V1190 H1490" stroke="#737F64" strokeWidth="3" fill="none" pathLength="1" strokeDasharray="1" strokeDashoffset={interpolate(t,[7.8,10.1],[1,0],settle)} opacity={interpolate(t,[10.1,10.8],[1,0],settle)}/>
      <path d="M1980 1180 V1510 Q1980 1580 1860 1580 H1790 V1630" stroke="#737F64" strokeWidth="3" fill="none" pathLength="1" strokeDasharray="1" strokeDashoffset={interpolate(t,[22.4,25.4],[1,0],settle)}/>
    </svg>

    <Interactive.Div name="Conditional Indonesia classification" style={{position:'absolute',left:0,top:0,width:1080,height:1450}}>
      <Img src={staticFile(`${base}assets/source/identity/msci-official-white.svg`)} style={{position:'absolute',left:105,top:265,width:220,height:61,objectFit:'contain'}}/>
      <div style={{position:'absolute',left:105,top:370,fontSize:66,fontFamily:'Georgia',lineHeight:1.12}}>Keanggotaan<br/>indeks</div>
      <svg width="1080" height="1400" style={{position:'absolute',inset:0}}>
        <path d="M110 590 V1115 Q110 1140 135 1140 H545 Q570 1140 570 1115 V590" fill="#A5CA5807" stroke="#82906B" strokeWidth="3"/>
        <path d="M665 780 V1120 H1010 V780" stroke="#72786D" strokeWidth="2" fill="none" strokeDasharray="9 10"/>
      </svg>
      <div style={{position:'absolute',left:110,top:535,fontSize:30,color:accent}}>Emerging Markets</div>
      <div style={{position:'absolute',left:680,top:715,fontSize:31,color:paper,opacity:interpolate(t,[2,2.8],[0,1],settle)}}>Standalone</div>
      <div style={{position:'absolute',left:145,top:645}}><Holding width={170} color="#737C6A"/></div>
      <div style={{position:'absolute',left:365,top:690}}><Holding width={160} color="#89917C"/></div>
      <Interactive.Div name="Indonesia leaves benchmark only if effective" style={{position:'absolute',left:205,top:865,translate:interpolate(t,[3.1,5.1],['0px 0px','510px 0px'],smooth),rotate:interpolate(t,[3.1,4.1,5.1],['-3deg','3deg','0deg'],settle)}}><Holding label="Indonesia"/></Interactive.Div>
      <div style={{position:'absolute',left:110,top:1215,fontSize:30,lineHeight:1.5,color:paper}}>Jika disetujui dan<br/>berlaku efektif</div>
    </Interactive.Div>

    <Interactive.Div name="Fund follows benchmark membership" style={{position:'absolute',left:1250,top:0,width:1080,height:1400,opacity:interpolate(t,[23.8,25.2],[1,0],smooth)}}>
      <div style={{position:'absolute',left:105,top:315,fontSize:63,fontFamily:'Georgia',lineHeight:1.15}}>Indeks berubah.<br/><span style={{color:accent}}>Portofolio mengikuti.</span></div>
      <div style={{position:'absolute',left:110,top:565,fontSize:29,color:muted}}>FUND PENGIKUT INDEKS TERKAIT</div>
      <svg width="1080" height="1350" style={{position:'absolute',inset:0}}>
        <path d="M115 765 V1045 Q115 1075 145 1075 H905 Q935 1075 935 1045 V765" fill="#F2F0E805" stroke="#8A917D" strokeWidth="3"/>
        <path d="M660 1115 V1170 H840 V1230" fill="none" stroke={amber} strokeWidth="4" pathLength="1" strokeDasharray="1" strokeDashoffset={interpolate(t,[17,19.1],[1,0],settle)}/>
      </svg>
      <div style={{position:'absolute',left:155,top:790}}><Holding width={195} color="#89917C"/></div>
      <div style={{position:'absolute',left:400,top:770}}><Holding width={195} color="#737C6A"/></div>
      <Interactive.Div name="Indonesian holding adjusted under mandate" style={{position:'absolute',left:650,top:825,opacity:interpolate(t,[18,19.5],[1,0],settle),translate:interpolate(t,[14.7,16.6,18.4],['0px 0px','0px 240px','35px 280px'],smooth)}}><Holding label="Indonesia" width={230}/></Interactive.Div>
      <div style={{position:'absolute',left:110,top:1150,fontSize:35,lineHeight:1.5,color:paper,opacity:interpolate(t,[20.2,21.2],[0,1],settle)}}>Penyesuaian mandat,<br/><span style={{color:muted}}>bukan vonis bisnisnya.</span></div>
      <Img src={staticFile(`${base}assets/source/currency/Rupiah_100000.png`)} style={{position:'absolute',left:680,top:1235,width:260,rotate:'-7deg',opacity:interpolate(t,[18.2,19.5],[0,1],settle),filter:'drop-shadow(2px 4px 2px #0009) drop-shadow(8px 15px 12px #0008)'}}/>
    </Interactive.Div>

    <Interactive.Div name="Proceeds have conditional conversion fork" style={{position:'absolute',left:1250,top:1450,width:1080,height:1450,opacity:interpolate(t,[23.8,25.2],[0,1],smooth)}}>
      <div style={{position:'absolute',left:105,top:260,fontSize:65,fontFamily:'Georgia',lineHeight:1.15}}>Hasil penjualan.<br/><span style={{color:accent}}>Belum tentu keluar.</span></div>
      <Img src={staticFile(`${base}assets/source/currency/Rupiah_100000.png`)} style={{position:'absolute',left:340,top:555,width:400,rotate:'-6deg',filter:'drop-shadow(2px 4px 2px #0009) drop-shadow(8px 18px 16px #0008)'}}/>
      <svg width="1080" height="1400" style={{position:'absolute',inset:0}}>
        <path d="M540 800 V875 H265 V1005 M540 875 H820 V1005" stroke="#AFB7AA" strokeWidth="3" fill="none" pathLength="1" strokeDasharray="1" strokeDashoffset={interpolate(t,[24.8,26],[1,0],settle)}/>
        <path d="M540 800 V875 H820 V1005" stroke={accent} strokeWidth="5" fill="none" pathLength="1" strokeDasharray="1" strokeDashoffset={interpolate(t,[26,27.6],[1,0],settle)}/>
        <path d="M805 990 L820 1005 L835 990" fill="none" stroke={accent} strokeWidth="4" opacity={interpolate(t,[27.1,27.6],[0,1],settle)}/>
      </svg>
      <div style={{position:'absolute',left:110,top:1035,width:310,textAlign:'center',opacity:interpolate(t,[24.8,25.8],[0,1],settle)}}><div style={{fontFamily:'Georgia',fontSize:100,color:muted}}>Rp</div><div style={{fontSize:31,color:muted}}>Tetap dalam rupiah</div></div>
      <div style={{position:'absolute',left:660,top:1035,width:320,textAlign:'center',opacity:interpolate(t,[25,26],[0,1],settle)}}><div style={{fontFamily:'Georgia',fontSize:100,color:accent}}>USD</div><div style={{fontSize:31,color:paper}}>Jika dikonversi</div></div>
      <div style={{position:'absolute',left:510,top:1290,width:495,fontSize:32,lineHeight:1.35,color:amber,opacity:interpolate(t,[27.8,29],[0,1],settle)}}>Permintaan dolar dapat<br/>menambah tekanan rupiah</div>
    </Interactive.Div>
  </Interactive.Div></div>;
};

const SampleCaptions = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const ms = frame / fps * 1000;
  const words = captions.filter(w => w.startMs >= 55400 && w.startMs < 86000);
  const index = words.findIndex(w => ms >= w.startMs && ms < w.endMs);
  if (index < 0) return null;
  const page = words.slice(Math.floor(index/5)*5, Math.floor(index/5)*5+5);
  return <div style={{position:'absolute',left:90,top:1595,width:900,textAlign:'center',fontSize:46,lineHeight:1.5}}><span style={{background:'#080A08',padding:'10px 12px',boxDecorationBreak:'clone'}}>{page.map(w=><span key={w.startMs} style={{padding:'3px 2px',color:ms>=w.startMs&&ms<w.endMs?'#10150F':paper,background:ms>=w.startMs&&ms<w.endMs?accent:'transparent'}}>{w.text}</span>)}</span></div>;
};

export const MsciMechanismSample = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const active = frame >= Math.round(55.4*fps) && frame < 86.2*fps;
  return <AbsoluteFill style={{overflow:'hidden',fontFamily:'Arial',color:paper}}>
    <Backdrop/>
    <Img src={staticFile(`${base}assets/source/brand/logo-dukun-bursa-white.png`)} style={{position:'absolute',left:90,top:95,width:190}}/>
    <Audio src={staticFile(`${base}input/01a20dc2-917e-7000-b7cc-d1f935b2d3e8-1795527331470-e7a924ff-e033-41d7-9e43-4de812fe759d-mono.wav`)}/>
    {active ? <>
      <Sequence name="Storyboard 6-8 mechanism sample" from={Math.round(55.4*fps)} durationInFrames={924}><Mechanism/></Sequence>
      <SampleCaptions/>
    </> : <div style={{position:'absolute',left:105,top:670,width:870}}><div style={{fontSize:70,fontFamily:'Georgia',lineHeight:1.15}}>Sampel mekanisme<br/><span style={{color:accent}}>MSCI → portofolio → USD</span></div><div style={{fontSize:34,lineHeight:1.6,color:muted,marginTop:50}}>Lihat 00:55,4 sampai 01:26,2.<br/>Audio final tetap utuh pada 1x.</div></div>}
  </AbsoluteFill>;
};
