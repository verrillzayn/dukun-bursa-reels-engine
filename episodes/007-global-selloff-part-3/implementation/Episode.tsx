import {AbsoluteFill, Audio, Easing, Img, Interactive, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {Captions, CurrencyWorld} from './CurrencySample';
import {EpisodeBackdrop} from './EpisodeBackdrop';

const base = 'episodes/007-global-selloff-part-3/';
const asset = (name: string) => staticFile(`${base}assets/sources/manual-assets/${name}`);
const ease = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.bezier(0.65, 0, 0.25, 1)} as const;

const Opening = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  return <Interactive.Div name="Opening conflict into series title" style={{position:'absolute', inset:0, translate:interpolate(t,[0,15.6,17,23,24],['0px 0px','0px 0px','-1150px 0px','-1150px 0px','-1150px -160px'],ease)}}>
    <div style={{position:'absolute',left:100,top:270,width:880}}>
      <Interactive.Div name="Policy and currency conflict" style={{fontFamily:'Georgia',fontSize:86,lineHeight:1.12}}>Bunga naik.<br/><span style={{color:'#DAB27B',opacity:interpolate(t,[2.8,3.4],[0,1],ease)}}>Rupiah tertekan.</span></Interactive.Div>
      <div style={{position:'absolute',top:360,left:0,width:880,height:650}}>
        <div style={{position:'absolute',left:20,top:30,fontSize:30,letterSpacing:3,color:'#AFB7AA'}}>US TREASURY</div>
        <Img src={asset('icons8-bonds.svg')} style={{position:'absolute',left:0,top:100,width:430,filter:'drop-shadow(1px 3px 1px #0009) drop-shadow(7px 18px 12px #0008)',rotate:'-8deg',translate:interpolate(t,[5,8.7],['0px 75px','0px 0px'],ease)}}/>
        <div style={{position:'absolute',left:500,top:30,fontSize:30,letterSpacing:3,color:'#AFB7AA'}}>SBN INDONESIA</div>
        <Img src={asset('icons8-bonds.svg')} style={{position:'absolute',left:470,top:100,width:390,filter:'drop-shadow(1px 2px 1px #0009) drop-shadow(4px 10px 7px #0008)',rotate:'8deg',translate:interpolate(t,[9.7,12],['0px 0px','0px 85px'],ease)}}/>
        <div style={{position:'absolute',top:520,left:30,fontSize:44,color:'#A5CA58',opacity:interpolate(t,[6.5,7.5],[0,1],ease)}}>Harga ↑</div>
        <div style={{position:'absolute',top:520,left:520,fontSize:44,color:'#DAB27B',opacity:interpolate(t,[10,10.7],[0,1],ease)}}>Harga ↓</div>
      </div>
      <Interactive.Div name="Same sovereign debt different outcome" style={{position:'absolute',top:1150,left:0,width:880,textAlign:'center',fontSize:49,fontFamily:'Georgia',color:'#F2F0E8',opacity:interpolate(t,[12.7,13.5],[0,1],ease)}}>Sama-sama surat utang negara.</Interactive.Div>
      <svg width="880" height="1040" style={{position:'absolute',top:240,left:0}}><path d="M200 700 V790 H680 V700 M440 790 V850" fill="none" stroke="#AFB7AA" strokeWidth="3" pathLength="1" strokeDasharray="1" strokeDashoffset={interpolate(t,[13.2,14.7],[1,0],ease)}/></svg>
    </div>
    <div style={{position:'absolute',left:1250,top:370,width:850}}>
      <div style={{fontSize:30,letterSpacing:5,color:'#AFB7AA'}}>MISTERI KEJATUHAN</div>
      <Interactive.Div name="Series title" style={{fontFamily:'Georgia',fontSize:125,lineHeight:1.02,marginTop:30}}>Pasar<br/>global.</Interactive.Div>
      <div style={{fontFamily:'Georgia',fontSize:230,color:'#A5CA58',marginTop:10}}>03</div>
      <svg width="850" height="300"><path d="M0 40 H760 M760 40 V180" stroke="#AFB7AA" strokeWidth="3" fill="none"/></svg>
      <Img src={asset('icons8-man-holding-bags-with-money.svg')} style={{position:'absolute',left:490,top:250,width:330,rotate:'-5deg'}}/>
      <Interactive.Div name="Investor destination question" style={{position:'absolute',top:830,fontFamily:'Georgia',fontSize:64,lineHeight:1.2,opacity:interpolate(t,[20.6,21.4],[0,1],ease)}}>Uangnya parkir<br/>di mana?</Interactive.Div>
    </div>
  </Interactive.Div>;
};

const Destinations = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  return <Interactive.Div name="Liquidity routes and dated observation" style={{position:'absolute',inset:0,translate:interpolate(t,[0,13.8,15.1,26],['0px 0px','0px 0px','0px -1400px','0px -1400px'],ease)}}>
    <div style={{position:'absolute',left:100,top:280,width:880,opacity:interpolate(t,[13.8,15.1],[1,0],ease)}}>
      <div style={{fontFamily:'Georgia',fontSize:85,lineHeight:1.1}}>Mengurangi risiko.<br/><span style={{color:'#A5CA58'}}>Menjaga pilihan.</span></div>
      <Img src={asset('icons8-man-holding-bags-with-money.svg')} style={{position:'absolute',left:290,top:340,width:310,translate:interpolate(t,[0,1.2],['0px -100px','0px 0px'],ease)}}/>
      <svg width="880" height="1050" style={{position:'absolute',inset:0}}><path d="M440 650 V750 H135 V840 M440 750 V840 M440 750 H745 V840" stroke="#AFB7AA" strokeWidth="3" fill="none" pathLength="1" strokeDasharray="1" strokeDashoffset={interpolate(t,[3.5,4.5],[1,0],ease)}/></svg>
      <div style={{position:'absolute',left:0,top:870,width:270,textAlign:'center',opacity:interpolate(t,[4.1,4.8],[0,1],ease)}}><Img src={asset('icons8-stack-of-money.svg')} style={{width:240,height:230,objectFit:'contain',filter:'drop-shadow(1px 2px 1px #0009) drop-shadow(4px 10px 7px #0007)'}}/><div style={{fontSize:38,marginTop:20}}>Cash</div></div>
      <div style={{position:'absolute',left:305,top:870,width:270,textAlign:'center',opacity:interpolate(t,[5.3,5.9],[0,1],ease)}}><Img src={asset('icons8-bonds.svg')} style={{width:240,height:230,objectFit:'contain',filter:'drop-shadow(1px 2px 1px #0009) drop-shadow(4px 10px 7px #0007)'}}/><div style={{fontSize:38,marginTop:20}}>US Treasury</div></div>
      <div style={{position:'absolute',left:610,top:890,width:270,textAlign:'center',opacity:interpolate(t,[7,7.8],[0,1],ease)}}><div style={{fontFamily:'Georgia',fontSize:92,color:'#A5CA58',height:210}}>RDPU</div><div style={{fontSize:33,lineHeight:1.25}}>Reksa dana<br/>pasar uang</div></div>
    </div>
    <div style={{position:'absolute',left:100,top:1700,width:880,opacity:interpolate(t,[13.8,15.1],[0,1],ease)}}>
      <div style={{fontFamily:'Georgia',fontSize:90,lineHeight:1.1}}>Tidak semuanya<br/><span style={{color:'#A5CA58'}}>masuk cash.</span></div>
      <div style={{position:'absolute',top:410,left:0,fontSize:28,letterSpacing:3,color:'#AFB7AA'}}>DANA PASAR UANG AMERIKA</div>
      <div style={{position:'absolute',top:480,left:0,fontFamily:'Georgia',fontSize:110,color:'#DAB27B',opacity:interpolate(t,[21.6,22.5],[0,1],ease)}}>Sedikit turun ↓</div>
      <svg width="880" height="510" style={{position:'absolute',top:650,left:0}}>
        <path d="M0 90 H420" stroke="#AFB7AA" strokeWidth="3"/>
        <path d="M420 45 V135" stroke="#A5CA58" strokeWidth="4"/>
        <circle cx="420" cy="90" r="10" fill="#A5CA58"/>
        <path d="M450 90 H850" stroke="#DAB27B" strokeWidth="3" strokeDasharray="8 12"/>
        <path d="M850 65 V115" stroke="#DAB27B" strokeWidth="3"/>
      </svg>
      <div style={{position:'absolute',top:830,left:0,width:420,textAlign:'right',fontSize:42,lineHeight:1.3}}>18 Nov 2026<br/><span style={{fontSize:30,color:'#AFB7AA'}}>batas observasi ICI</span></div>
      <div style={{position:'absolute',top:830,left:500,width:350,fontSize:42,color:'#DAB27B',lineHeight:1.3}}>Jumat, 20 Nov<br/><span style={{fontSize:30}}>belum tercakup</span></div>
      <div style={{position:'absolute',top:1120,left:0,fontSize:29,color:'#AFB7AA'}}>Sumber ICI ? rilis 19 November 2026</div>
    </div>
  </Interactive.Div>;
};

const BondMechanism = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  return <Interactive.Div name="Bond price yield inverse relationship" style={{position:'absolute',inset:0,translate:interpolate(t,[0,8.1,9.1,25],['0px 0px','0px 0px','-1150px 0px','-1150px 0px'],ease)}}>
    <div style={{position:'absolute',left:100,top:280,width:880}}>
      <div style={{fontSize:30,letterSpacing:4,color:'#AFB7AA'}}>AMERIKA · US TREASURY</div>
      <div style={{fontFamily:'Georgia',fontSize:88,marginTop:30}}>Harga dan yield.</div>
      <Img src={asset('icons8-bonds.svg')} style={{position:'absolute',left:150,top:410,width:560,filter:'drop-shadow(1px 3px 1px #0009) drop-shadow(8px 22px 15px #0008)',rotate:'-9deg',translate:interpolate(t,[1.5,3.4],['0px 110px','0px 0px'],ease)}}/>
      <div style={{position:'absolute',top:950,left:0,fontSize:64,color:'#A5CA58',translate:interpolate(t,[1.5,3.4],['0px 55px','0px 0px'],ease)}}>Harga ↑</div>
      <div style={{position:'absolute',top:950,left:530,fontSize:64,color:'#DAB27B',translate:interpolate(t,[4,7],['0px -55px','0px 0px'],ease), opacity:interpolate(t,[3,5],[0,1],ease)}}>Yield ↓</div>
      <svg width="880" height="1200" style={{position:'absolute',inset:0}}><path d="M260 1000 C360 1080 430 1080 520 1000" stroke="#AFB7AA" strokeWidth="4" fill="none" pathLength="1" strokeDasharray="1" strokeDashoffset={interpolate(t,[3.8,5.7],[1,0],ease)}/></svg>
    </div>
    <div style={{position:'absolute',left:1250,top:280,width:880}}>
      <div style={{fontSize:30,letterSpacing:4,color:'#AFB7AA'}}>INDONESIA · 20 NOV 2026</div>
      <Interactive.Div name="Domestic market observation" style={{fontFamily:'Georgia',fontSize:84,marginTop:30}}>Arah berbeda.</Interactive.Div>
      <div style={{position:'absolute',top:270,left:0,opacity:interpolate(t,[11.2,12.3],[0,1],ease)}}><div style={{fontSize:31,color:'#AFB7AA'}}>IHSG</div><div style={{fontFamily:'Georgia',fontSize:110,color:'#DAB27B'}}>−0,92%</div></div>
      <div style={{position:'absolute',top:270,left:470,opacity:interpolate(t,[15.4,17],[0,1],ease)}}><div style={{fontSize:31,color:'#AFB7AA'}}>YIELD SBN 10 TAHUN</div><div style={{fontFamily:'Georgia',fontSize:110,color:'#A5CA58'}}>7,75% ↑</div></div>
      <div style={{position:'absolute',top:560,left:0,width:880,padding:'40px 45px',boxSizing:'border-box',background:'#F2F0E8',color:'#182019',rotate:'-1deg',boxShadow:'2px 3px 2px #0009, 7px 18px 22px #0007',opacity:interpolate(t,[17,18],[0,1],ease)}}>
        <Img src={staticFile(`${base}assets/reuse/textures/Paper001_1K-JPG_Color.jpg`)} style={{position:'absolute',inset:0,width:'100%',height:'100%',objectFit:'cover',mixBlendMode:'multiply',opacity:0.65}}/>
        <div style={{position:'relative',fontSize:23,letterSpacing:2}}>KEMENKO PEREKONOMIAN RI</div>
        <div style={{position:'relative',fontFamily:'Georgia',fontSize:49,lineHeight:1.15,marginTop:22}}>Laporan Pasar Harian</div>
        <div style={{position:'relative',fontSize:25,marginTop:14,color:'#596054'}}>20 November 2026 · 16.00 WIB</div>
        <div style={{position:'relative',fontSize:37,lineHeight:1.5,marginTop:36}}>“Yield obligasi pemerintah Indonesia tenor 10 tahun pada Jumat (20/11) <span style={{position:'relative',whiteSpace:'nowrap'}}><svg viewBox="0 0 500 60" preserveAspectRatio="none" style={{position:'absolute',left:-6,top:0,width:'102%',height:'100%',clipPath:`inset(0 ${interpolate(t,[19,20.5],[100,0],ease)}% 0 0)`}}><path d="M3 10 L490 4 L499 49 L5 55 Z" fill="#D8CA7B" opacity="0.7"/></svg><span style={{position:'relative'}}>naik 4,20 bps</span></span> menjadi 7,75% (dtd)”</div>
      </div>
      <div style={{position:'absolute',top:1160,fontFamily:'Georgia',fontSize:56,color:'#DAB27B',opacity:interpolate(t,[20.5,22.3],[0,1],ease)}}>Yield naik → harga tertekan.</div>
    </div>
  </Interactive.Div>;
};

const Closing = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  return <Interactive.Div name="Risk monitoring into Wangsit close" style={{position:'absolute',inset:0,translate:interpolate(t,[0,9.7,10.6,24.6],['0px 0px','0px 0px','-1150px 0px','-1150px 0px'],ease)}}>
    <div style={{position:'absolute',left:100,top:280,width:880}}>
      <div style={{fontFamily:'Georgia',fontSize:104,lineHeight:1.08}}>Krisis?<br/><span style={{color:'#A5CA58',opacity:interpolate(t,[2.5,3.3],[0,1],ease)}}>Belum tentu.</span></div>
      <svg width="880" height="850" style={{position:'absolute',top:400,left:0}}>
        <path d="M80 145 V715" stroke="#AFB7AA" strokeOpacity="0.45" strokeWidth="2" fill="none" pathLength="1" strokeDasharray="1" strokeDashoffset={interpolate(t,[3.8,8.7],[1,0],ease)}/>
        <g stroke="#A5CA58" strokeWidth="3" fill="none">
          <g opacity={interpolate(t,[4.2,4.8],[0,1],ease)}><circle cx="80" cy="145" r="26" fill="#172018"/><path d="M65 140 H95 M88 133 L95 140 L88 147 M95 151 H65 M72 144 L65 151 L72 158 M108 145 H155"/></g>
          <g opacity={interpolate(t,[5.6,6.1],[0,1],ease)}><circle cx="80" cy="335" r="26" fill="#172018"/><path d="M108 335 H155"/><text x="80" y="343" textAnchor="middle" fill="#A5CA58" stroke="none" fontSize="23" fontFamily="Georgia">Rp</text></g>
          <g opacity={interpolate(t,[6.4,7],[0,1],ease)}><circle cx="80" cy="525" r="26" fill="#172018"/><path d="M63 525 H70 L76 514 L84 537 L91 525 H97 M108 525 H155"/></g>
          <g opacity={interpolate(t,[7.7,8.4],[0,1],ease)}><circle cx="80" cy="715" r="26" fill="#172018"/><path d="M65 706 L80 699 L95 706 V716 Q93 728 80 734 Q67 728 65 716 Z M108 715 H155"/></g>
        </g>
      </svg>
      <div style={{position:'absolute',left:190,top:510,fontSize:55,lineHeight:'70px',opacity:interpolate(t,[4.2,4.8],[0,1],ease)}}>Arus asing</div>
      <div style={{position:'absolute',left:190,top:700,fontSize:55,lineHeight:'70px',opacity:interpolate(t,[5.6,6.1],[0,1],ease)}}>Rupiah</div>
      <div style={{position:'absolute',left:190,top:890,fontSize:55,lineHeight:'70px',opacity:interpolate(t,[6.4,7],[0,1],ease)}}>Volatilitas</div>
      <div style={{position:'absolute',left:190,top:1080,fontSize:55,lineHeight:'70px',opacity:interpolate(t,[7.7,8.4],[0,1],ease)}}>Risiko pembiayaan</div>
    </div>
    <div style={{position:'absolute',left:1250,top:270,width:880}}>
      <div style={{fontSize:29,color:'#AFB7AA',letterSpacing:5}}>WANGSIT DUKUN BURSA</div>
      <Img name="Dukun Bursa closing mascot" src={staticFile('brand/mascot-open.png')} style={{position:'absolute',left:110,top:170,width:700,height:790,objectFit:'contain',translate:interpolate(t,[10.5,12.4],['0px 100px','0px 0px'],ease)}}/>
      <div style={{position:'absolute',top:960,fontFamily:'Georgia',fontSize:72,lineHeight:1.35,color:'#A5CA58',opacity:interpolate(t,[17.3,18.1],[0,1],ease)}}>Perlindungan.</div>
      <div style={{position:'absolute',top:1060,fontFamily:'Georgia',fontSize:72,lineHeight:1.35,opacity:interpolate(t,[18.8,19.4],[0,1],ease)}}>Likuiditas.</div>
      <div style={{position:'absolute',top:1160,fontFamily:'Georgia',fontSize:72,lineHeight:1.35,color:'#DAB27B',opacity:interpolate(t,[20.4,21.2],[0,1],ease)}}>Kesempatan bertahan.</div>
    </div>
  </Interactive.Div>;
};

export const GlobalSelloffPart3Review = () => {
  const {fps} = useVideoConfig();
  const t = useCurrentFrame() / fps;
  const exit = interpolate(t, [126.6, 127.6], [0, 1], ease);
  const musicVolume = (frame: number) => interpolate(frame / fps, [0, 1.2, 125.5, 127.6], [0, 0.05, 0.05, 0], ease);
  const soundCues = [
    [5.1, 'swishes-and-zips/swish-soft.wav', 0.14], [10, 'whooshes/whoosh-fast-soft.wav', 0.14],
    [17, 'whooshes/whoosh-medium-soft.wav', 0.16], [24, 'whooshes/whoosh-medium-soft.wav', 0.16],
    [27.5, 'swishes-and-zips/swish-soft.wav', 0.13], [37.8, 'whooshes/whoosh-slow-soft.wav', 0.2],
    [45.6, 'data/data-decrease-short.wav', 0.14], [50, 'whooshes/whoosh-medium-soft.wav', 0.16],
    [59.1, 'whooshes/whoosh-medium-soft.wav', 0.18], [61.2, 'data/data-number-land.wav', 0.14],
    [75, 'whooshes/whoosh-medium-soft.wav', 0.16], [79.9, 'swishes-and-zips/swish-soft.wav', 0.13],
    [83.3, 'whooshes/whoosh-medium-soft.wav', 0.18], [86.3, 'data/data-number-land.wav', 0.14],
    [96, 'whooshes/whoosh-medium-soft.wav', 0.18], [96.5, 'whooshes/whoosh-fast-soft.wav', 0.14],
    [103, 'whooshes/whoosh-medium-soft.wav', 0.16], [107.2, 'notifications/notification-attention-soft.wav', 0.12],
    [113.6, 'whooshes/whoosh-medium-soft.wav', 0.18],
    [120.3, 'logo-stings/sting-minimal-short.wav', 0.12],
  ] as const;
  return <AbsoluteFill style={{backgroundColor:'#0B0D0C',color:'#F2F0E8',fontFamily:'Arial',overflow:'hidden'}}>
    <AbsoluteFill style={{opacity:1-exit, transform:`scale(${1-exit*0.04})`, transformOrigin:'center'}}>
      <EpisodeBackdrop/>
      <Sequence name="Opening and title" durationInFrames={24*fps}><Opening/></Sequence>
      <Sequence name="Liquidity and ICI boundary" from={24*fps} durationInFrames={26*fps}><Destinations/></Sequence>
      <Sequence name="Treasury and domestic bond mechanism" from={50*fps} durationInFrames={25*fps}><BondMechanism/></Sequence>
      <Sequence name="User-liked currency sample" from={75*fps} durationInFrames={28*fps}><CurrencyWorld/></Sequence>
      <Sequence name="Risk monitoring and Wangsit" from={103*fps} durationInFrames={738}><Closing/></Sequence>
      <Img name="Dukun Bursa identity" src={staticFile('brand/logo-dukun-bursa-white.png')} style={{position:'absolute',left:90,top:90,width:200}}/>
      <Captions/>
    </AbsoluteFill>
    <Audio name="Original complete narration at 1x" src={staticFile(`${base}input/01a2024f-a756-7003-a57e-1139276d73ab-1795335238562-a0562d86-5f60-43f3-9ba9-3eb292f3b82e-mono.wav`)} playbackRate={1}/>
    <Audio name="Sound4Stock marimba background at 5%" src={staticFile('audio/backgorund-music/sound4stock-marimba-cinematic-background-473499.mp3')} loop volume={musicVolume}/>
    {soundCues.map(([time, file, volume], index) => <Sequence key={`${time}-${index}`} from={Math.round(time * fps)}><Audio name={`Soft scene accent ${index + 1}`} src={staticFile(`audio/sfx-kit-main/sounds/${file}`)} volume={volume}/></Sequence>)}
  </AbsoluteFill>;
};
