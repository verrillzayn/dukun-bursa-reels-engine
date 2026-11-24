import type {CSSProperties} from 'react';
import {useId} from 'react';
import {AbsoluteFill, Easing, Img, Interactive, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';

const BG = '#111410', FG = '#F2F0E8', GREEN = '#A5CA58', RED = '#D98A77', MUTED = '#AFB7AA';
const at: CSSProperties = {position: 'absolute'};
const smooth = {easing: Easing.bezier(0.65, 0, 0.25, 1), extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const mix = (t:number, a:number, b:number, x=0, y=1) => interpolate(t,[a,b],[x,y],smooth);

// These are conceptual objects, not securities, bullion products or historical charts.
export const MarketObject = ({kind, size=500}: {kind:'shares'|'gold'|'bitcoin'; size?:number}) => {
  const id=useId().replace(/:/g,'');
  if(kind==='gold') return <div style={{width:size,height:size,display:'flex',alignItems:'center',justifyContent:'center'}}><Img src={staticFile('episodes/005-misteri-kejatuhan-pasar-global/assets/derived/gold-3-fit.svg')} style={{width:'82%',height:'65%',objectFit:'contain'}}/></div>;
  return <svg width={size} height={size} viewBox="0 0 600 600" style={{overflow:'visible'}}>
  <defs>
    <linearGradient id={`metal-${id}`} x1="0" y1="0" x2="1" y2="1"><stop stopColor={'#ADB78F'}/><stop offset="0.5" stopColor={'#626F48'}/><stop offset="1" stopColor={'#303A27'}/></linearGradient>
    <filter id={`contact-${id}`} x="-50%" y="-50%" width="200%" height="220%"><feDropShadow dx="10" dy="30" stdDeviation="18" floodColor="#000" floodOpacity="0.45"/></filter>
  </defs>
  {kind==='shares' ? <g transform="translate(50 95) rotate(-12 250 220)" filter={`url(#contact-${id})`}>
    {Array.from({length:9},(_,i)=><g key={i} transform={`translate(${i%3*150} ${Math.floor(i/3)*135})`}><path d="M0 28 L115 0 L140 22 L25 51 Z" fill="#8DA16B"/><path d="M0 28 L25 51 V134 L0 111Z" fill="#303D26"/><path d="M25 51 L140 22 V106 L25 134Z" fill="#596E40"/><path d="M45 70 L116 51 M45 89 L92 77" stroke="#A9BC86" strokeWidth="3" opacity="0.5"/></g>)}
  </g> : <g filter={`url(#contact-${id})`} transform="translate(300 290) rotate(-18) scale(1 .86)">
    <circle cy="24" r="217" fill="#313C27"/>
    <circle r="217" fill={`url(#metal-${id})`} stroke="#A7B67F" strokeWidth="6"/>
    <circle r="187" fill="none" stroke="#C4CEA9" strokeWidth="3" opacity="0.5"/>
    {Array.from({length:40},(_,i)=><path key={i} d="M0 -198 V-210" stroke="#D5DBBC" strokeWidth="3" transform={`rotate(${i*9})`} opacity="0.5"/>)}
    <text y="86" textAnchor="middle" fill="#E8EDD8" fontFamily="Arial" fontSize="280">₿</text>
  </g>}
</svg>;
};

export const MarketAtmosphere = ({t, chapter=0}:{t:number;chapter?:number}) => <AbsoluteFill style={{overflow:'hidden',pointerEvents:'none'}}>
  <AbsoluteFill style={{background:'linear-gradient(125deg,#20251D,#111410 52%,#090C09)'}}/>
  <svg width="1500" height="2300" style={{...at,left:-220,top:-200,opacity:0.25,transform:`translate(${Math.sin(t*.18)*36}px,${Math.cos(t*.16)*24}px) rotate(${chapter*9+t*.3}deg)`}}>
    {chapter===2 ? <g fill="none" stroke="#63714F" strokeWidth="1.5"><path d="M290 -200 V2500 M1300 -200 V2500"/>{Array.from({length:24},(_,i)=><path key={i} d={`M290 ${i*100} h${i%4===0?60:20} M1300 ${i*100} h-20`}/>)}</g>
      : chapter===1 ? <g fill="none" stroke="#63714F" strokeWidth="2"><path d="M-400 600 L1600 100 M-400 660 L1600 160 M-300 2300 L1700 1000 M-300 2360 L1700 1060"/></g>
      : chapter===3 ? <g fill="none" stroke="#63714F" strokeWidth="1.5"><path d="M180 200 V2100 M1320 200 V2100 M180 200 H1320 M180 2100 H1320" strokeDasharray="2 18"/></g>
      : chapter===4 ? <g fill="none" stroke="#63714F" strokeWidth="1.5"><ellipse cx="200" cy="1100" rx="600" ry="800"/><ellipse cx="1300" cy="1100" rx="600" ry="800"/></g>
      : <g fill="none" stroke="#63714F" strokeWidth="1.5"><ellipse cx="750" cy="1080" rx="720" ry="730"/><ellipse cx="750" cy="1080" rx="370" ry="730"/><ellipse cx="750" cy="1080" rx="720" ry="310" transform="rotate(-32 750 1080)"/><path d="M0 380 Q600 1650 1500 1910 M-50 1350 Q750 900 1500 1600"/></g>}
  </svg>
  <svg width="1080" height="1920" style={{...at,opacity:.08,translate:`${-t*1.5%40}px ${t*2%40}px`}}><defs><pattern id="survey-grid" width="80" height="80" patternUnits="userSpaceOnUse"><path d="M0 8 V0 H8 M72 0 H80 V8" stroke={MUTED} fill="none"/></pattern></defs><rect width="1080" height="1920" fill="url(#survey-grid)"/></svg>
  <Img src={staticFile('brand/dark-grain.png')} style={{...at,width:'106%',height:'106%',left:-30,top:-30,objectFit:'cover',filter:'grayscale(1)',opacity:.24,mixBlendMode:'soft-light',translate:`${Math.sin(t*.3)*8}px ${Math.cos(t*.4)*8}px`}}/>
</AbsoluteFill>;

const Hook = () => {
  const f=useCurrentFrame(), {fps}=useVideoConfig(), t=f/fps;
  const reveal=mix(t,0,.9), gather=mix(t,6.7,7.7), question=mix(t,8.8,9.5), exit=mix(t,11.2,12.1);
  const camZ=interpolate(t,[0,1.2,2.6,3.5,4.8,5.5,6.7,7.7,10.8,12.1],[1.5,1.05,1.05,.97,.97,1.04,1.04,.84,.84,1.4],smooth);
  return <AbsoluteFill style={{opacity:1-exit}}>
    <MarketAtmosphere t={t}/>
    <Interactive.Div name="Hook camera, foreground objects and focus handoffs" style={{...at,inset:0,transformOrigin:'540px 900px',scale:camZ,rotate:`${interpolate(t,[0,1.2,6.7,7.7,12.1],[-6,0,0,-4,5],smooth)}deg`,filter:`blur(${(1-reveal)*16+exit*18}px)`}}>
      <div style={{...at,left:100,top:320,opacity:reveal*(1-gather*.25),translate:`${-mix(t,3.2,4)*130+gather*100}px ${mix(t,2.6,3.2)*150-gather*150}px`,scale:1-mix(t,3.2,4)*.35-gather*.15}}>
        <div style={{fontSize:48,letterSpacing:9,color:MUTED,opacity:mix(t,.65,1.2)}}>SAHAM</div>
        <div style={{translate:`0px ${mix(t,2.64,3.25)*110}px`,rotate:`${mix(t,2.64,3.25)*8}deg`}}><MarketObject kind="shares" size={620}/></div>
      </div>
      <div style={{...at,left:interpolate(t,[3.2,3.9,6.7,7.7],[1100,290,290,400],smooth),top:interpolate(t,[3.2,3.9,6.7,7.7],[760,650,650,360],smooth),scale:interpolate(t,[3.2,3.9,6.7,7.7],[1.4,1,1,.55],smooth),opacity:mix(t,3.2,3.8),filter:`blur(${(1-mix(t,3.2,3.9))*12}px)`}}><div style={{fontSize:48,color:MUTED,letterSpacing:9}}>EMAS</div><div style={{translate:`0px ${mix(t,4,4.6)*90}px`,rotate:`${mix(t,4,4.6)*-9}deg`}}><MarketObject kind="gold" size={620}/></div></div>
      <div style={{...at,left:interpolate(t,[4.7,5.2,6.7,7.7],[-550,470,470,740],smooth),top:interpolate(t,[4.7,5.2,6.7,7.7],[400,370,370,300],smooth),scale:interpolate(t,[4.7,5.2,6.7,7.7],[1.4,1,1,.55],smooth),opacity:mix(t,4.7,5.2),filter:`blur(${(1-mix(t,4.7,5.2))*16}px)`}}><div style={{fontSize:43,color:MUTED,letterSpacing:6}}>BITCOIN</div><div style={{translate:`0px ${mix(t,5.34,6.2)*130}px`,rotate:`${mix(t,5.34,6.2)*16}deg`}}><MarketObject kind="bitcoin" size={520}/></div></div>
      <svg width="1080" height="1600" style={{...at,inset:0,opacity:mix(t,2.64,3.2)*(1-gather)}}><path d="M850 700 V1170 l-35 -45 M850 1170 l35 -45" stroke={RED} strokeWidth="13" fill="none" pathLength="1" strokeDasharray="1" strokeDashoffset={1-mix(t,2.64,3.2)}/></svg>
      <div style={{...at,left:110,top:990,opacity:gather*(1-question),fontFamily:'Georgia',fontSize:130,lineHeight:1.05,color:RED,clipPath:`inset(0 ${(1-gather)*100}% 0 0)`}}>Sama-sama<br/>jatuh.</div>
      <div style={{...at,left:110,top:990,width:750,fontFamily:'Georgia',fontSize:130,lineHeight:1.05,opacity:question,scale:.85+question*.15,filter:`blur(${(1-question)*15}px)`}}>Uangnya<br/><i style={{color:GREEN}}>ke mana?</i></div>
    </Interactive.Div>
    <Img src={staticFile('episodes/005-misteri-kejatuhan-pasar-global/assets/source/currency/Rupiah_10000.png')} style={{...at,left:-600,width:820,top:interpolate(t,[0,1.3,3.1,10.7,12.1],[1480,1590,1690,1490,420],smooth),rotate:`${-30+t*2}deg`,filter:'blur(8px)',opacity:.2,scale:1.3}}/>
    <Img src={staticFile('episodes/005-misteri-kejatuhan-pasar-global/assets/source/currency/Rupiah_100000.png')} style={{...at,left:-600,width:820,top:interpolate(t,[0,1.3,3.1,10.7,12.1],[1480,1490,1590,1390,420],smooth),rotate:`${-40+t*2}deg`,filter:'blur(8px)',opacity:.2,scale:1.3}}/>
  </AbsoluteFill>;
};

const Identity = () => {
  const f=useCurrentFrame(),{fps}=useVideoConfig(),t=f/fps;
  const enter=mix(t,0,.65),exit=mix(t,3,3.8);
  return <AbsoluteFill style={{opacity:enter*(1-exit)}}>
    <MarketAtmosphere t={t+12} chapter={1}/>
    <div style={{...at,left:80,top:260,color:GREEN,fontSize:33,letterSpacing:8,translate:`0px ${(1-enter)*70}px`}}>MISTERI</div>
    <div style={{...at,left:80,top:360,width:850,fontFamily:'Georgia',fontSize:125,lineHeight:1.03,clipPath:`inset(0 0 ${(1-enter)*100}% 0)`,translate:`${exit*-110}px ${exit*-100}px`,filter:`blur(${exit*15}px)`}}>Kejatuhan<br/><i>pasar global</i></div>
    <Img src={staticFile('brand/mascot-open.png')} style={{...at,width:820,left:250,top:690,translate:`${(1-enter)*400}px ${exit*100}px`,scale:.9+enter*.1,opacity:enter,filter:`blur(${(1-enter)*12}px)`}}/>
    <div style={{...at,left:85,top:850,fontSize:54,color:MUTED,rotate:'-90deg',transformOrigin:'left'}}>PART 1</div>
    <div style={{...at,left:-230,top:1160,rotate:'-32deg',filter:'blur(8px)',opacity:.32}}><MarketObject kind="gold" size={600}/></div>
  </AbsoluteFill>;
};

const MarketSnapshot = () => {
  const f=useCurrentFrame(),{fps}=useVideoConfig(),t=f/fps;
  const enter=mix(t,0,.65),exit=mix(t,14.5,15.3);
  const keys=[0,2.5,3.15,5.1,5.65,7.8,8.4,10.7,11.3,14.45,15.3];
  const cx=interpolate(t,keys,[540,540,540,540,540,540,540,540,540,540,540],smooth);
  const cy=interpolate(t,keys,[660,660,700,700,1900,1900,3100,3100,4300,4300,4300],smooth);
  const z=interpolate(t,keys,[1.18,1.18,1,1,1.08,1.08,.98,.98,1.04,1.04,1.5],smooth);
  return <AbsoluteFill style={{opacity:enter*(1-exit)}}>
    <MarketAtmosphere t={t+15} chapter={2}/>
    <div style={{...at,left:85,top:230,fontSize:32,color:MUTED,letterSpacing:4}}>20 NOVEMBER 2026</div>
    <Interactive.Div name="Snapshot descending price axis, object-linked reveals" style={{...at,width:1080,height:5400,transformOrigin:`${cx}px ${cy}px`,transform:`translate(${540-cx}px,${860-cy}px) scale(${z}) rotate(${interpolate(t,[0,.65,5.1,5.65,7.8,8.4,10.7,11.3],[-5,0,0,3,3,-3,-3,0],smooth)}deg)`,filter:`blur(${(1-enter)*15+exit*12}px)`}}>
      <svg width="1080" height="5400" style={{...at,opacity:.3}}><path d="M960 390 V4800" stroke="#71805E" strokeWidth="2" strokeDasharray="3 18"/>{[700,1900,3100,4300].map(y=><path key={y} d={`M935 ${y} H985`} stroke={RED} strokeWidth="5"/>)}</svg>
      <div style={{...at,left:145,top:310,width:900,opacity:1-mix(t,4.9,5.65)}}>
        <div style={{...at,left:380,top:-160,rotate:'-7deg',scale:.9,opacity:.88,translate:`0px ${mix(t,2.8,3.7)*100}px`}}><MarketObject kind="shares" size={510}/></div>
        <div style={{...at,left:0,top:180,fontSize:52,letterSpacing:6}}>NASDAQ</div>
        <div style={{...at,left:0,top:280,fontFamily:'Georgia',fontSize:206,color:RED,letterSpacing:-10,clipPath:`inset(${(1-mix(t,2.5,3.2))*100}% 0 0 0)`}}>−5,28%</div>
        <div style={{...at,left:10,top:540,fontSize:31,color:MUTED}}>PENUTUPAN</div>
      </div>
      <div style={{...at,left:90,top:1510,width:900,opacity:mix(t,4.9,5.65)*(1-mix(t,7.8,8.4))}}>
        <div style={{...at,left:-70,top:-400,rotate:'13deg',opacity:.8,scale:.85,translate:`${mix(t,5.2,5.9)*75}px ${mix(t,5.2,6.1)*100}px`}}><MarketObject kind="gold" size={650}/></div>
        <div style={{...at,left:540,top:140,fontSize:56,letterSpacing:6}}>EMAS</div>
        <div style={{...at,left:115,top:270,fontFamily:'Georgia',fontSize:202,color:RED,letterSpacing:-10,clipPath:`inset(0 ${(1-mix(t,5.35,6))*100}% 0 0)`}}>−2,81%</div>
        <div style={{...at,left:330,top:525,fontSize:31,color:MUTED}}>SPOT · USD</div>
      </div>
      <div style={{...at,left:90,top:2710,width:900,opacity:mix(t,7.8,8.4)*(1-mix(t,10.7,11.3))}}>
        <div style={{...at,left:450,top:-300,rotate:'18deg',opacity:.8,translate:`0px ${mix(t,8,8.8)*90}px`}}><MarketObject kind="shares" size={500}/></div>
        <div style={{...at,left:0,top:150,fontSize:60,letterSpacing:9}}>IHSG</div>
        <div style={{...at,left:0,top:280,fontFamily:'Georgia',fontSize:202,color:RED,letterSpacing:-10,clipPath:`inset(${(1-mix(t,8.1,8.8))*100}% 0 0 0)`}}>−0,92%</div>
        <div style={{...at,left:10,top:540,fontSize:31,color:MUTED}}>PENUTUPAN</div>
      </div>
      <div style={{...at,left:90,top:3910,width:900,opacity:mix(t,10.7,11.3)}}>
        <div style={{...at,left:320,top:-180,rotate:'-13deg',opacity:.85,translate:`0px ${mix(t,11.2,12)*140}px`}}><MarketObject kind="bitcoin" size={550}/></div>
        <div style={{...at,left:0,top:220,fontSize:51,letterSpacing:6}}>BITCOIN</div>
        <div style={{...at,left:0,top:350,fontSize:30,color:MUTED,opacity:mix(t,11.3,11.8)}}>SEMPAT DI BAWAH</div>
        <div style={{...at,left:0,top:430,fontFamily:'Georgia',fontSize:145,color:RED,letterSpacing:-7,whiteSpace:'nowrap',clipPath:`inset(0 ${(1-mix(t,11.7,12.4))*100}% 0 0)`}}>US$59.000</div>
      </div>
    </Interactive.Div>
    <div style={{...at,left:-280,top:1200,rotate:`${-12+t}deg`,opacity:.19,filter:'blur(10px)',translate:`${Math.sin(t*.25)*40}px ${-t*4}px`}}><MarketObject kind="bitcoin" size={610}/></div>
  </AbsoluteFill>;
};

const ValuationQuestion = () => {
  const f=useCurrentFrame(),{fps}=useVideoConfig(),t=f/fps;
  const enter=mix(t,0,.7),question=mix(t,6.5,7.4),exit=mix(t,11.1,11.8);
  return <AbsoluteFill style={{opacity:enter*(1-exit)}}>
    <MarketAtmosphere t={t+30} chapter={3}/>
    <svg width="1300" height="1300" style={{...at,left:-100,top:120,opacity:interpolate(t,[0,.7,6.5,7.4],[0,.6,.6,.19],smooth),rotate:`${-15+t*.8}deg`,scale:interpolate(t,[0,.7,6.5,7.4],[1.4,1,1,1.3],smooth)}}>
      <g transform="translate(650 650)" fill="none" stroke="#7D8F62" strokeWidth="1.8"><circle r="440"/>{[-60,-30,0,30,60].map((a,i)=><ellipse key={a} rx={90+i*75} ry="440" transform={`rotate(${a})`}/>)}<ellipse rx="440" ry="150"/><ellipse rx="440" ry="320"/></g>
    </svg>
    <Interactive.Div name="Global market valuation, period, then cash question" style={{...at,left:90,top:370,width:900,translate:`0px ${question*-110}px`,scale:1-question*.17,filter:`blur(${question*1.2}px)`}}>
      <div style={{fontSize:31,color:MUTED,letterSpacing:5}}>NILAI SAHAM DUNIA</div>
      <div style={{fontSize:43,color:RED,marginTop:85,opacity:mix(t,.55,1)}}>HAMPIR</div>
      <div style={{fontFamily:'Georgia',fontSize:266,lineHeight:1.04,letterSpacing:-15,clipPath:`inset(${(1-mix(t,.7,1.4))*100}% 0 0 0)`}}>US$9</div>
      <div style={{fontFamily:'Georgia',fontSize:145,color:RED,lineHeight:1}}>triliun</div>
      <div style={{fontSize:31,color:MUTED,marginTop:70,opacity:mix(t,3.8,4.5)}}>SEJAK PUNCAK AGUSTUS 2026</div>
      <svg width="850" height="130" style={{marginTop:30}}><path d="M10 30 H830" stroke={MUTED} strokeWidth="2" pathLength="1" strokeDasharray="1" strokeDashoffset={1-mix(t,4,4.8)}/><circle cx={interpolate(t,[4,4.8],[10,830],smooth)} cy="30" r="8" fill={GREEN}/><text x="10" y="90" fill={MUTED} fontSize="28">AGUSTUS</text><text x="830" y="90" textAnchor="end" fill={MUTED} fontSize="28">20 NOV</text></svg>
    </Interactive.Div>
    <div style={{...at,left:110,top:1030,width:860,opacity:question,translate:`0px ${(1-question)*190}px`,filter:`blur(${(1-question)*16}px)`}}><div style={{fontSize:38,color:MUTED,letterSpacing:4}}>UANG TUNAI</div><div style={{fontFamily:'Georgia',fontSize:111,color:GREEN,lineHeight:1.1,marginTop:30}}>Benar-benar<br/>hilang?</div></div>
    <div style={{...at,right:-250,top:interpolate(t,[0,6.5,7.4],[1100,1100,650],smooth),opacity:.22,filter:'blur(8px)',rotate:'27deg'}}><MarketObject kind="shares" size={650}/></div>
  </AbsoluteFill>;
};

const Mechanism = () => {
  const f=useCurrentFrame(),{fps}=useVideoConfig(),t=f/fps;
  const enter=mix(t,0,.5),payment=mix(t,2.25,3.1),price=mix(t,3.85,4.55),field=mix(t,5.35,6.04);
  return <AbsoluteFill>
    <MarketAtmosphere t={t+41.5} chapter={4}/>
    <Interactive.Div name="Payment transfers, price changes, ownership stays" style={{...at,inset:0,opacity:enter*(1-field),filter:`blur(${(1-enter)*14}px)`,scale:1+(1-enter)*.25}}>
      <div style={{...at,left:85,top:250,fontFamily:'Georgia',fontSize:110,color:GREEN,clipPath:`inset(0 ${(1-enter)*100}% 0 0)`}}>Beda mekanisme.</div>
      <svg width="1080" height="950" style={{...at,top:400}}>
        <g fill={FG}><circle cx="220" cy="190" r="40"/><path d="M145 350 V280 Q145 240 185 240 H255 Q295 240 295 280 V350Z"/></g>
        <g fill={GREEN}><circle cx="840" cy="190" r="40"/><path d="M765 350 V280 Q765 240 805 240 H875 Q915 240 915 280 V350Z"/></g>
        <text x="220" y="430" fill={MUTED} fontSize="34" textAnchor="middle">PENJUAL</text><text x="840" y="430" fill={MUTED} fontSize="34" textAnchor="middle">PEMBELI</text>
        <path d="M780 510 H280 l25 -18 M280 510 l25 18" stroke={GREEN} strokeWidth="5" fill="none" pathLength="1" strokeDasharray="1" strokeDashoffset={1-payment}/>
        <circle cx={interpolate(payment,[0,1],[770,290])} cy="510" r="14" fill={FG} opacity={payment>0&&payment<1?1:0}/>
        <text x="530" y="590" fill={MUTED} fontSize="32" textAnchor="middle" opacity={payment}>UANG BERPINDAH</text>
        <rect x="487" y="100" width="86" height="86" fill="#596E40" stroke="#92AA6C" strokeWidth="2"/>
      </svg>
      <div style={{...at,left:350,top:620,width:360,textAlign:'center'}}><div style={{fontFamily:'Georgia',fontSize:85,color:price?RED:FG,height:110,position:'relative'}}><div style={{...at,inset:0,opacity:1-price,translate:`0px ${-price*65}px`}}>Rp1.000</div><div style={{...at,inset:0,opacity:price,translate:`0px ${(1-price)*65}px`}}>Rp900</div></div><div style={{fontSize:27,color:MUTED}}>/ saham · ilustrasi</div></div>
      <div style={{...at,left:250,top:1190,width:580,textAlign:'center',fontSize:39,color:RED,opacity:price}}>HARGA BERUBAH</div>
    </Interactive.Div>
    <div style={{...at,inset:0,opacity:field,backgroundColor:BG}}>
      <div style={{...at,left:157,top:278,fontFamily:'Georgia',fontSize:88}}>100 juta saham</div>
      <svg width="1080" height="1920">{Array.from({length:100},(_,i)=><rect key={i} x={157.2+i%10*78.88} y={509.6+Math.floor(i/10)*78.88} width="64.96" height="64.96" rx="2" fill={i===99?GREEN:'#596E40'} stroke="#92AA6C" strokeWidth="1.7"/>)}</svg>
    </div>
  </AbsoluteFill>;
};

export const OpeningRevision = () => {
  const {fps}=useVideoConfig();
  return <AbsoluteFill style={{backgroundColor:BG}}>
    <Sequence name="01 Physical market hook, reveal and focus" durationInFrames={Math.round(12.1*fps)}><Hook/></Sequence>
    <Sequence name="02 Identity resolves through foreground" from={Math.round(11.65*fps)} durationInFrames={Math.round(3.8*fps)}><Identity/></Sequence>
    <Sequence name="03 Data follows the descending price axis" from={Math.round(15.1*fps)} durationInFrames={Math.round(15.3*fps)}><MarketSnapshot/></Sequence>
    <Sequence name="04–05 Global valuation and cash question" from={Math.round(29.8*fps)} durationInFrames={Math.round(11.8*fps)}><ValuationQuestion/></Sequence>
    <Sequence name="06 Two mechanisms become the ownership field" from={Math.round(41.5*fps)}><Mechanism/></Sequence>
  </AbsoluteFill>;
};
