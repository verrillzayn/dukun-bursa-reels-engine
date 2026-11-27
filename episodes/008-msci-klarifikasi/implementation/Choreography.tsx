import {AbsoluteFill, Easing, Img, Interactive, interpolate, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {Holding} from './MechanismSample';

const base = 'episodes/008-msci-klarifikasi/';
const paper = '#F2F0E8';
const accent = '#A5CA58';
const muted = '#AFB7AA';
const red = '#C67A70';
const ease = {extrapolateLeft:'clamp', extrapolateRight:'clamp', easing:Easing.bezier(0.2,0.8,0.25,1)} as const;
const travel = {...ease,easing:Easing.bezier(0.65,0,0.35,1)};
const shadow = 'drop-shadow(3px 6px 3px #0008) drop-shadow(12px 24px 20px #0007)';
const useSeconds = () => {const f=useCurrentFrame();const {fps}=useVideoConfig();return f/fps;};

export const Opening = () => {
  const t=useSeconds();
  return <AbsoluteFill style={{overflow:'hidden'}}>
    <Interactive.Div name="IHSG ascent broken by clarification" style={{position:'absolute',inset:0}}>
      <div style={{position:'absolute',left:105,top:310,fontSize:32,color:muted}}>24 NOVEMBER 2026</div>
      <div style={{position:'absolute',left:95,top:380,fontFamily:'Georgia',fontSize:160,letterSpacing:-5,translate:interpolate(t,[0,1.7,2.7,3.3,8.6,9.5],['0px 70px','0px 70px','0px -20px','0px 0px','0px 0px','0px -10px'],travel),scale:interpolate(t,[8.6,9.5],[1,0.68],travel),transformOrigin:'0 0'}}>IHSG</div>
      <svg width="1080" height="1450" style={{position:'absolute',inset:0,opacity:interpolate(t,[8.65,10],[1,0],ease)}}>
        <path d="M125 1120 V790 M110 810 L125 790 L140 810" stroke="#697A54" strokeWidth="3" fill="none" pathLength="1" strokeDasharray="1" strokeDashoffset={interpolate(t,[1.9,3.4],[1,0],ease)}/>
        <path d="M600 700 H915 V1115" stroke="#697A54" strokeWidth="3" fill="none" strokeDasharray="8 12" opacity={interpolate(t,[5.1,6.4],[0,1],ease)}/>
      </svg>
      <Interactive.Div name="Observed IHSG intraday level, not a share certificate" style={{position:'absolute',left:170,top:1060,width:770,translate:interpolate(t,[0,1.7,3.2,4.8,6.6,8.6],['0px 200px','0px 200px','0px -180px','0px -180px','0px -120px','0px -120px'],travel),opacity:interpolate(t,[0,0.45,8.6,9.35],[0,1,1,0],ease)}}>
        <div style={{fontFamily:'Arial',fontWeight:700,fontSize:119,letterSpacing:-4,fontVariantNumeric:'tabular-nums',color:paper}}>5.314,73</div>
        <div style={{fontFamily:'Arial',fontSize:29,color:muted,marginTop:16}}>IHSG | level intraday 24 Nov</div>
        <div style={{height:3,width:interpolate(t,[2,3.3],[0,660],ease),background:'#7A876A',marginTop:28}}/>
      </Interactive.Div>
      <div style={{position:'absolute',left:145,top:660,opacity:interpolate(t,[3.85,4.3,8.6,9.3],[0,1,1,0],ease),translate:interpolate(t,[4.3,5.5,6.6],['0px 25px','0px 0px','0px -40px'],travel)}}>
        {'HARAPAN'.split('').map((c,i)=><span key={i} style={{display:'inline-block',fontSize:69,color:accent,translate:interpolate(t,[3.9+i*0.065,4.35+i*0.065],['0px 45px','0px 0px'],ease),opacity:interpolate(t,[3.9+i*0.065,4.2+i*0.065],[0,1],ease)}}>{c}</span>)}
      </div>
      <div style={{position:'absolute',left:650,top:1170,fontFamily:'Georgia',fontSize:48,color:muted,opacity:interpolate(t,[5.5,6.3,8.6,9.3],[0,1,1,0],ease)}}>Tetap EM?</div>
      <div style={{position:'absolute',left:105,top:660,width:870,background:paper,color:'#171C16',padding:'40px 45px',boxSizing:'border-box',rotate:'-1.5deg',translate:interpolate(t,[8.65,9.8,10.8,12.15],['1080px 0px','0px 0px','0px 0px','0px 370px'],travel),opacity:interpolate(t,[14.25,14.85],[1,0],ease),filter:shadow}}>
        <Img src={staticFile(`${base}assets/source/identity/msci-official-white.svg`)} style={{width:200,filter:'brightness(0.15)'}}/>
        <div style={{fontSize:37,lineHeight:1.35,marginTop:25}}>Proposal 15 Oktober masih berlaku.</div>
        <div style={{fontSize:23,marginTop:18,color:'#58624D'}}>Klarifikasi 24 Nov | Bloomberg Technoz</div>
      </div>
      <div style={{position:'absolute',left:105,top:570,fontFamily:'Georgia',fontSize:83,opacity:interpolate(t,[11.9,12.4,14.25,14.75],[0,1,1,0],ease)}}>Berbalik</div>
      <div style={{position:'absolute',left:95,top:700,whiteSpace:'nowrap',opacity:interpolate(t,[14.2,14.9],[1,0],ease)}}>{'MERAH'.split('').map((c,i)=><span key={i} style={{display:'inline-block',fontFamily:'Georgia',fontSize:155,color:red,opacity:interpolate(t,[12.7+i*0.1,13.05+i*0.1],[0,1],ease),translate:interpolate(t,[12.7+i*0.1,13.4+i*0.1],['0px -100px','0px 0px'],travel),rotate:interpolate(t,[12.7+i*0.1,13.4+i*0.1],['-8deg','0deg'],travel)}}>{c}</span>)}</div>
      <div style={{position:'absolute',left:105,top:720,fontFamily:'Georgia',fontSize:144,lineHeight:1.18,opacity:interpolate(t,[14.85,15.4],[0,1],ease),translate:interpolate(t,[14.85,15.9],['80px 40px','0px 0px'],travel)}}>Apa yang<br/><span style={{color:accent}}>sebenarnya</span><br/>terjadi<span style={{display:'inline-block',rotate:interpolate(t,[15.6,16.2],['-25deg','0deg'],ease),scale:interpolate(t,[15.6,16.2],[0.5,1],ease)}}>?</span></div>
    </Interactive.Div>
  </AbsoluteFill>;
};

export const Report = () => {
  const t=useSeconds();
  return <AbsoluteFill style={{overflow:'hidden'}}><Interactive.Div name="Reported possibility grows into market expectation" style={{position:'absolute',inset:0}}>
    <div style={{position:'absolute',left:105,top:310,fontSize:31,color:muted,clipPath:`inset(0 ${interpolate(t,[0,0.65],[100,0],ease)}% 0 0)`}}>SENIN, 23 NOVEMBER</div>
    <div style={{position:'absolute',left:100,top:435,fontFamily:'Georgia',fontSize:139,translate:interpolate(t,[0.8,1.45,3.3,4.1],['-100px 0px','0px 0px','0px 0px','0px -90px'],travel),opacity:interpolate(t,[0.75,1.3],[0,1],ease),scale:interpolate(t,[3.3,4.1],[1,0.65],travel),transformOrigin:'0 0'}}>Kabar</div>
    <Img src={staticFile(`${base}assets/source/identity/msci-official-white.svg`)} style={{position:'absolute',left:110,top:615,width:230,opacity:interpolate(t,[2.1,2.65],[0,1],ease),translate:interpolate(t,[2.1,2.8,4.5,5.3],['0px 60px','0px 0px','0px 0px','0px -70px'],travel)}}/>
    <svg width="1080" height="1450" style={{position:'absolute',inset:0}}>
      <path d="M230 725 V810 Q230 845 270 845 H510" stroke="#7C8A6B" strokeWidth="3" fill="none" pathLength="1" strokeDasharray="1" strokeDashoffset={interpolate(t,[3.3,4.5],[1,0],ease)}/>
      <path d="M825 960 V1160 H480" stroke="#7C8A6B" strokeWidth="3" fill="none" pathLength="1" strokeDasharray="1" strokeDashoffset={interpolate(t,[7,7.8],[1,0],ease)}/>
    </svg>
    <div style={{position:'absolute',left:530,top:745,width:510,translate:interpolate(t,[3.2,4.1,6.6,7.5],['120px 0px','0px 0px','0px 0px','0px -60px'],travel),opacity:interpolate(t,[3.2,3.8],[0,1],ease)}}><div style={{fontSize:28,color:muted}}>KEMUNGKINAN</div><div style={{fontFamily:'Georgia',fontSize:64,lineHeight:1.2,marginTop:24}}>Alternatif<br/><span style={{color:accent}}>downgrade?</span></div><div style={{height:3,background:accent,marginTop:25,width:`${interpolate(t,[4.8,5.8],[0,88],ease)}%`}}/></div>
    <div style={{position:'absolute',left:130,top:1030,scale:interpolate(t,[7.1,8.1],[0.8,1],travel),opacity:interpolate(t,[7.1,7.6],[0,1],ease)}}><Holding width={310} label="Indonesia"/></div>
    <div style={{position:'absolute',left:455,top:1275,fontFamily:'Georgia',fontSize:74,color:accent,opacity:interpolate(t,[9.05,9.7],[0,1],ease),translate:interpolate(t,[9.05,10.65],['0px 0px','-350px 0px'],travel)}}>Optimisme
    </div>
  </Interactive.Div></AbsoluteFill>;
};

export const Optimism = () => {
  const t=useSeconds();
  return <AbsoluteFill><Interactive.Div name="Intraday level resolves from spoken digits" style={{position:'absolute',inset:0}}>
    <div style={{position:'absolute',left:105,top:340,fontSize:32,color:muted}}>IHSG | 24 NOVEMBER 2026</div>
    <div style={{position:'absolute',left:95,top:490,whiteSpace:'nowrap'}}>{'5.314,73'.split('').map((c,i)=><span key={i} style={{display:'inline-block',fontFamily:'Georgia',fontSize:129,color:paper,opacity:interpolate(t,[2.55+i*0.17,2.9+i*0.17],[0,1],ease),translate:interpolate(t,[2.55+i*0.17,3.3+i*0.17],['0px 90px','0px 0px'],travel)}}>{c}</span>)}</div>
    <div style={{position:'absolute',left:105,top:680,fontSize:32,color:muted,opacity:interpolate(t,[3.6,4.2],[0,1],ease)}}>Level intraday, bukan penutupan</div>
    {[0,1,2].map(i=><div key={i} style={{position:'absolute',left:145+i*240,top:1030,translate:interpolate(t,[i*0.25,1.6+i*0.25,4.8+i*0.15,5.8+i*0.15],['0px 250px','0px 0px','0px 0px','0px -70px'],travel),rotate:interpolate(t,[0,2,6],['-7deg','0deg','-2deg'],travel),opacity:interpolate(t,[7.1,8.1],[1,0.35],ease)}}><Holding width={225} color={i===1?accent:'#818E70'}/></div>)}
    <div style={{position:'absolute',left:105,top:850,fontFamily:'Georgia',fontSize:83,color:accent,translate:interpolate(t,[0,1.2,5.7,6.7],['0px 130px','0px 0px','0px 0px','0px -55px'],travel),opacity:interpolate(t,[6.9,7.9],[1,0],ease)}}>Harapan naik.</div>
    <div style={{position:'absolute',left:105,top:1305,fontFamily:'Georgia',fontSize:70,color:paper,opacity:interpolate(t,[7.15,7.8],[0,1],ease),translate:interpolate(t,[7.15,8.1],['130px 0px','0px 0px'],travel)}}>Tapi...</div>
  </Interactive.Div></AbsoluteFill>;
};

export const Article = () => {
  const t=useSeconds();
  return <AbsoluteFill style={{overflow:'hidden'}}>
    <Interactive.Div name="Clarification reading follows statement then proposal" style={{position:'absolute',left:75,top:335,width:930,height:1080,background:paper,color:'#171C16',padding:'60px 60px',boxSizing:'border-box',boxShadow:'3px 8px 4px #0007,20px 35px 38px #0006',translate:interpolate(t,[0,0.8,5.2,6.2],['90px 150px','0px 0px','0px 0px','-1100px -70px'],travel),rotate:interpolate(t,[0,0.8,5.2,6.2],['3deg','-0.6deg','-0.6deg','-4deg'],travel)}}>
      <Img src={staticFile(`${base}assets/source/textures/Paper001_1K-JPG_Color.jpg`)} style={{position:'absolute',inset:0,width:'100%',height:'100%',objectFit:'cover',opacity:0.18,mixBlendMode:'multiply'}}/>
      <div style={{position:'relative',fontSize:27,color:'#58624D'}}>Bloomberg Technoz | 24 November 2026</div>
      <div style={{position:'relative',fontFamily:'Georgia',fontSize:56,lineHeight:1.2,marginTop:45}}>MSCI Tegaskan Tak Ada Kompromi Soal Konsultasi Standalone Market</div>
      <div style={{position:'relative',fontSize:35,lineHeight:1.65,marginTop:55,opacity:interpolate(t,[1.1,1.8],[0.45,1],ease)}}>Penyedia indeks global itu menyatakan proposal yang diumumkan pada 15 Oktober masih berlaku, dan keputusan akhir belum diambil.</div>
      <div style={{position:'relative',fontSize:35,lineHeight:1.6,marginTop:45}}><span style={{position:'absolute',left:-8,top:5,height:53,width:`${interpolate(t,[1.8,2.65],[0,100],ease)}%`,background:'#B7CB82'}}/><span style={{position:'relative'}}>Tidak ada perubahan pada proses</span><br/><span style={{position:'absolute',left:-8,top:61,height:50,width:`${interpolate(t,[2.9,3.75],[0,100],ease)}%`,background:'#B7CB82'}}/><span style={{position:'relative'}}>konsultasi maupun proposal 15 Oktober.</span></div>
      <svg width="810" height="70" style={{position:'relative',marginTop:35}}><path d="M0 15 Q360 8 780 18" stroke="#607B39" strokeWidth="3" fill="none" pathLength="1" strokeDasharray="1" strokeDashoffset={interpolate(t,[4.1,5],[1,0],ease)}/></svg>
    </Interactive.Div>
    <Interactive.Div name="Original October proposal becomes current focus" style={{position:'absolute',left:90,top:590,width:900,translate:interpolate(t,[5.15,6.15,6.7,7.6],['1150px 0px','0px 0px','0px 0px','0px -55px'],travel)}}>
      <div style={{position:'relative',height:590,overflow:'hidden',background:paper,boxShadow:'4px 8px 4px #0007,20px 30px 30px #0006'}}><Img src={staticFile(`${base}assets/derived/msci-proposal-page-1.png`)} style={{position:'absolute',width:900,left:0,top:0}}/></div>
      <div style={{fontSize:29,color:muted,marginTop:40}}>SUMBER PRIMER | MSCI</div>
      <div style={{fontFamily:'Georgia',fontSize:89,marginTop:25}}>{['15','Oktober','2026'].map((word,i)=><span key={word} style={{display:'inline-block',marginRight:20,opacity:interpolate(t,[6.6+i*0.22,7+i*0.22],[0,1],ease),translate:interpolate(t,[6.6+i*0.22,7.2+i*0.22],['0px 35px','0px 0px'],ease)}}>{word}</span>)}</div>
      <div style={{fontFamily:'Georgia',fontSize:78,color:accent,marginTop:65,clipPath:`inset(0 ${interpolate(t,[8,9.1],[100,0],ease)}% 0 0)`}}>Masih berlaku.</div>
    </Interactive.Div>
  </AbsoluteFill>;
};

export const Benchmark = () => {
  const t=useSeconds();
  return <AbsoluteFill><Interactive.Div name="Benchmark membership assembles and funds replicate" style={{position:'absolute',inset:0}}>
    <div style={{position:'absolute',left:105,top:330,fontFamily:'Georgia',fontSize:86,opacity:interpolate(t,[0.8,1.5,2,2.6],[1,1,1,0],ease)}}>Kenapa penting?</div>
    <Img src={staticFile(`${base}assets/source/identity/msci-official-white.svg`)} style={{position:'absolute',left:105,top:340,width:280,opacity:interpolate(t,[2.2,2.7],[0,1],ease),translate:interpolate(t,[2.2,2.9],['0px 90px','0px 0px'],travel)}}/>
    <div style={{position:'absolute',left:105,top:540,fontFamily:'Georgia',fontSize:78,opacity:interpolate(t,[3.1,3.65],[0,1],ease),translate:interpolate(t,[3.1,3.8],['-70px 0px','0px 0px'],travel)}}>Indeks <span style={{color:accent}}>acuan</span></div>
    <svg width="1080" height="1450" style={{position:'absolute',inset:0}}><path d="M115 710 V925 H960 V710" fill="#A5CA5806" stroke="#7C8A6B" strokeWidth="3" pathLength="1" strokeDasharray="1" strokeDashoffset={interpolate(t,[3.4,4.4],[1,0],ease)}/><path d="M540 930 V1100 M525 1085 L540 1100 L555 1085" stroke={accent} strokeWidth="4" fill="none" pathLength="1" strokeDasharray="1" strokeDashoffset={interpolate(t,[4.8,5.5],[1,0],ease)}/></svg>
    {[0,1,2].map(i=><div key={i} style={{position:'absolute',left:155+i*275,top:740,translate:interpolate(t,[3.4+i*0.2,4.2+i*0.2],['0px -150px','0px 0px'],travel),opacity:interpolate(t,[3.4+i*0.2,3.8+i*0.2],[0,1],ease)}}><Holding width={205} color={i===1?accent:'#859176'}/></div>)}
    <div style={{position:'absolute',left:115,top:1120,width:850,textAlign:'center',fontFamily:'Georgia',fontSize:59,opacity:interpolate(t,[5.4,5.9],[0,1],ease),translate:interpolate(t,[5.4,6.1],['0px 35px','0px 0px'],ease)}}>Manajer investasi global</div>
    {[0,1,2].map(i=><div key={i} style={{position:'absolute',left:260+i*190,top:1260,opacity:interpolate(t,[6.15+i*0.22,6.5+i*0.22],[0,1],ease),translate:interpolate(t,[6.15+i*0.22,7+i*0.22],['-45px -40px','0px 0px'],travel)}}><Holding width={135} color={i===1?accent:'#859176'}/></div>)}
  </Interactive.Div></AbsoluteFill>;
};

export const MarketClose = () => {
  const t=useSeconds();
  return <AbsoluteFill><Interactive.Div name="Intraday low hands focus to positive close" style={{position:'absolute',inset:0}}>
    <div style={{position:'absolute',left:105,top:320,fontSize:31,color:muted}}>IHSG | 24 NOVEMBER 2026</div>
    <div style={{position:'absolute',left:140,top:530,translate:interpolate(t,[0,1.5,2.6,3.7,6.1,7.2],['0px -180px','0px -180px','0px 120px','0px 120px','0px 120px','-50px -70px'],travel),scale:interpolate(t,[6.1,7.2],[1,0.57],travel),opacity:interpolate(t,[0,0.5],[0,1],ease),transformOrigin:'0 0'}}><Holding width={330} color="#89917C"/></div>
    <div style={{position:'absolute',left:105,top:895,fontFamily:'Georgia',fontSize:127,color:paper,translate:interpolate(t,[2.7,3.6,6.1,7.2],['0px -65px','0px 0px','0px 0px','250px -390px'],travel),scale:interpolate(t,[6.1,7.2],[1,0.57],travel),transformOrigin:'0 0',opacity:interpolate(t,[2.7,3.3],[0,1],ease)}}>5.198,64</div>
    <div style={{position:'absolute',left:110,top:1060,fontSize:30,color:muted,opacity:interpolate(t,[4.6,5.3,6.1,7.2],[0,1,1,0],ease)}}>Sempat menyentuh level terendah</div>
    <svg width="1080" height="1450" style={{position:'absolute',inset:0}}><path d="M120 750 V695 H960" fill="none" stroke="#6B7C57" strokeWidth="3" pathLength="1" strokeDasharray="1" strokeDashoffset={interpolate(t,[6.25,7.25],[1,0],ease)}/></svg>
    <div style={{position:'absolute',left:105,top:790,fontFamily:'Georgia',fontSize:132,color:accent,opacity:interpolate(t,[6.9,7.5],[0,1],ease),translate:interpolate(t,[6.9,7.7],['0px 95px','0px 0px'],travel)}}>5.241,58</div>
    <div style={{position:'absolute',left:110,top:970,fontSize:30,color:muted,opacity:interpolate(t,[7.3,7.9],[0,1],ease)}}>PENUTUPAN</div>
    <div style={{position:'absolute',left:105,top:1090,whiteSpace:'nowrap'}}>{'+0,49%'.split('').map((c,i)=><span key={i} style={{display:'inline-block',fontFamily:'Georgia',fontSize:105,color:accent,opacity:interpolate(t,[7.8+i*0.19,8.15+i*0.19],[0,1],ease),translate:interpolate(t,[7.8+i*0.19,8.55+i*0.19],['0px 50px','0px 0px'],travel)}}>{c}</span>)}</div>
  </Interactive.Div></AbsoluteFill>;
};

export const Fx = () => {
  const t=useSeconds();
  return <AbsoluteFill><Interactive.Div name="Rupiah observation resolves currency and unit" style={{position:'absolute',inset:0}}>
    <div style={{position:'absolute',left:105,top:330,fontSize:30,color:muted}}>24 NOVEMBER 2026 | 11:49 WIB</div>
    <Img src={staticFile(`${base}assets/source/currency/Rupiah_100000.png`)} style={{position:'absolute',left:150,top:500,width:760,translate:interpolate(t,[0,0.8,1.3,2.1,4.1,5.1],['-800px -150px','0px 0px','0px 0px','0px 90px','0px 90px','0px 30px'],travel),rotate:interpolate(t,[0,0.8,2.1,5.1],['-16deg','-6deg','-2deg','-5deg'],travel),filter:shadow}}/>
    <div style={{position:'absolute',left:105,top:980,whiteSpace:'nowrap'}}>{'Rp18.224'.split('').map((c,i)=><span key={i} style={{display:'inline-block',fontFamily:'Georgia',fontSize:115,color:paper,opacity:interpolate(t,[1.9+i*0.14,2.25+i*0.14],[0,1],ease),translate:interpolate(t,[1.9+i*0.14,2.65+i*0.14],['0px 55px','0px 0px'],travel)}}>{c}</span>)}</div>
    <div style={{position:'absolute',left:110,top:1145,fontSize:48,color:accent,clipPath:`inset(0 ${interpolate(t,[3.85,4.7],[100,0],ease)}% 0 0)`}}>per dolar AS</div>
    <svg width="1080" height="1450" style={{position:'absolute',inset:0}}><path d="M110 1235 H970" stroke="#7D8D68" strokeWidth="3" pathLength="1" strokeDasharray="1" strokeDashoffset={interpolate(t,[4.6,5.2],[1,0],ease)}/></svg>
    <div style={{position:'absolute',left:110,top:1300,fontSize:28,color:muted,opacity:interpolate(t,[4.9,5.5],[0,1],ease)}}>Snapshot intraday, bukan kurs penutupan.</div>
  </Interactive.Div></AbsoluteFill>;
};

export const Calendar = () => {
  const t=useSeconds();
  return <AbsoluteFill style={{overflow:'hidden'}}>
    <Interactive.Div name="Classification remains EM while consultation advances" style={{position:'absolute',inset:0,translate:interpolate(t,[2.9,3.75],['0px 0px','-1080px 0px'],travel)}}>
      <div style={{position:'absolute',left:105,top:370,fontFamily:'Georgia',fontSize:90,lineHeight:1.15}}><span style={{display:'inline-block',opacity:interpolate(t,[0,0.45],[0,1],ease)}}>Indonesia</span><br/><span style={{display:'inline-block',color:accent,clipPath:`inset(0 ${interpolate(t,[0.65,1.6],[100,0],ease)}% 0 0)`}}>belum resmi</span><br/><span style={{display:'inline-block',translate:interpolate(t,[1.8,2.45],['0px -55px','0px 0px'],travel),opacity:interpolate(t,[1.8,2.2],[0,1],ease)}}>turun kasta.</span></div>
      <div style={{position:'absolute',left:265,top:1010,translate:interpolate(t,[0,1,2,2.7],['0px 80px','0px 0px','0px 0px','0px -35px'],travel)}}><Holding label="Indonesia" width={390}/></div>
      <div style={{position:'absolute',left:290,top:1350,fontSize:37,color:accent}}>Emerging Market</div>
    </Interactive.Div>
    <Interactive.Div name="Consultation deadline followed by decision deadline" style={{position:'absolute',left:0,top:0,width:2180,height:1500,translate:interpolate(t,[2.9,3.75,6.5,7.4],['1080px 0px','0px 0px','0px 0px','-1040px 0px'],travel)}}>
      <div style={{position:'absolute',left:105,top:365,fontFamily:'Georgia',fontSize:80}}>Konsultasi</div>
      <svg width="2180" height="1450" style={{position:'absolute',inset:0}}><path d="M160 620 H1500" stroke="#768661" strokeWidth="4" fill="none" pathLength="1" strokeDasharray="1" strokeDashoffset={interpolate(t,[3.8,8.3],[1,0],travel)}/><circle cx="180" cy="620" r="13" fill={accent}/><circle cx="1220" cy="620" r="13" fill={accent}/><path d="M180 645 V775 M1220 645 V775" stroke="#768661" strokeWidth="3" fill="none"/></svg>
      <div style={{position:'absolute',left:105,top:810,fontFamily:'Georgia',fontSize:115,lineHeight:1.1,translate:interpolate(t,[5,5.8],['0px 70px','0px 0px'],travel),opacity:interpolate(t,[5,5.55],[0,1],ease)}}>30 April<br/><span style={{fontSize:80,color:muted}}>2027</span></div>
      <div style={{position:'absolute',left:110,top:1190,fontSize:30,color:muted,opacity:interpolate(t,[5.8,6.3],[0,1],ease)}}>Batas masukan pelaku pasar</div>
      <div style={{position:'absolute',left:1145,top:365,fontFamily:'Georgia',fontSize:80}}>Keputusan</div>
      <div style={{position:'absolute',left:1145,top:535,fontSize:30,color:muted,clipPath:`inset(0 ${interpolate(t,[7.7,8.4],[100,0],ease)}% 0 0)`}}>PALING LAMBAT</div>
      <div style={{position:'absolute',left:1145,top:810,fontFamily:'Georgia',fontSize:115,color:accent,lineHeight:1.1,translate:interpolate(t,[8.7,9.5],['0px 65px','0px 0px'],travel),opacity:interpolate(t,[8.7,9.2],[0,1],ease)}}>30 Juni<br/><span style={{fontSize:80,color:paper}}>2027</span></div>
      <div style={{position:'absolute',left:1150,top:1190,fontSize:30,color:muted,opacity:interpolate(t,[9.7,10.4],[0,1],ease)}}>*Bukan tanggal implementasi.</div>
    </Interactive.Div>
  </AbsoluteFill>;
};

export const Reform = () => {
  const t=useSeconds();
  return <AbsoluteFill><Interactive.Div name="Ownership revealed governance checked and enforcement lands" style={{position:'absolute',inset:0}}>
    <div style={{position:'absolute',left:105,top:320,fontFamily:'Georgia',fontSize:76,lineHeight:1.18}}>Bukti <span style={{display:'inline-block',color:accent,clipPath:`inset(0 ${interpolate(t,[0.6,1.5],[100,0],ease)}% 0 0)`}}>perbaikan.</span></div>
    <svg width="1080" height="1450" style={{position:'absolute',inset:0}}>
      <g opacity={interpolate(t,[4.35,5.1],[1,0.01],ease)}>
        <path d="M540 650 L230 930 M540 650 V930 M540 650 L850 930" stroke="#859774" strokeWidth="4" fill="none" pathLength="1" strokeDasharray="1" strokeDashoffset={interpolate(t,[2.2,3.6],[1,0],ease)}/>
        {[230,540,850].map((x,i)=><g key={x} opacity={interpolate(t,[1.6+i*0.2,2.2+i*0.2],[0,1],ease)}><circle cx={x} cy={930-interpolate(t,[1.6+i*0.2,2.6+i*0.2],[70,0],travel)} r="53" fill={i===1?accent:'#89957A'}/><circle cx={x} cy="930" r={interpolate(t,[3+i*0.12,3.6+i*0.12],[65,80],ease)} stroke={accent} strokeWidth="2" fill="none" opacity={interpolate(t,[3+i*0.12,3.5+i*0.12],[0,1],ease)}/></g>)}
        <circle cx="540" cy="650" r="73" fill={accent}/>
        <path d="M475 635 H605 M475 665 H605" stroke="#26351D" strokeWidth="4"/>
      </g>
      <g opacity={interpolate(t,[4.35,4.8],[0,1],ease)} transform={`translate(0 ${interpolate(t,[4.35,5.1],[60,0],travel)})`}>
        <path d="M540 600 V1030 M350 705 H730 M350 705 L280 865 H420 Z M730 705 L660 865 H800 Z M430 1030 H650" fill="none" stroke={paper} strokeWidth="7" strokeLinejoin="round"/>
        <path d="M280 865 Q350 930 420 865 M660 865 Q730 930 800 865" fill="none" stroke={accent} strokeWidth="7"/>
      </g>
      <path d="M445 805 L510 870 L650 725" stroke={accent} strokeWidth="13" fill="none" strokeLinecap="round" strokeLinejoin="round" pathLength="1" strokeDasharray="1" strokeDashoffset={interpolate(t,[5.65,6.55],[1,0],ease)}/>
    </svg>
    <div style={{position:'absolute',left:105,top:1170,fontFamily:'Georgia',fontSize:63,opacity:interpolate(t,[1.8,2.4,4.2,4.6],[0,1,1,0],ease),translate:interpolate(t,[1.8,2.6],['80px 0px','0px 0px'],travel)}}>Kepemilikan terbuka</div>
    <div style={{position:'absolute',left:105,top:1170,fontFamily:'Georgia',fontSize:70,opacity:interpolate(t,[4.4,4.8,5.5,5.9],[0,1,1,0],ease),translate:interpolate(t,[4.4,5.1],['80px 0px','0px 0px'],travel)}}>Tata kelola</div>
    <div style={{position:'absolute',left:105,top:1170,fontFamily:'Georgia',fontSize:67,color:accent,opacity:interpolate(t,[5.7,6.2],[0,1],ease),translate:interpolate(t,[5.7,6.5],['0px 60px','0px 0px'],travel)}}>Aturan ditegakkan.</div>
    <div style={{position:'absolute',left:110,top:1320,fontSize:28,color:muted,opacity:interpolate(t,[6.5,7.2],[0,1],ease)}}>Implementasi konsisten. Dampak yang terbukti.</div>
  </Interactive.Div></AbsoluteFill>;
};

export const Closing = () => {
  const t=useSeconds();
  return <AbsoluteFill style={{overflow:'hidden'}}><Interactive.Div name="Hope gives way to earned global trust and evidence" style={{position:'absolute',inset:0}}>
    <Img src={staticFile(`${base}assets/source/brand/mascot-open.png`)} style={{position:'absolute',left:-100,top:620,width:750,translate:interpolate(t,[0,0.9,4.4,5.4],['-130px 100px','0px 0px','0px 0px','-680px 120px'],travel),rotate:interpolate(t,[0,0.9],['-5deg','0deg'],travel),filter:shadow}}/>
    <div style={{position:'absolute',left:105,top:330,fontFamily:'Georgia',fontSize:75,clipPath:`inset(0 ${interpolate(t,[0,0.8],[100,0],ease)}% 0 0)`}}>Wangsit Dukun Bursa</div>
    <div style={{position:'absolute',left:420,top:670,fontFamily:'Georgia',fontSize:92,color:accent,translate:interpolate(t,[2.5,3.2,4.5,5.4],['250px -100px','0px 0px','0px 0px','-200px -120px'],travel),opacity:interpolate(t,[2.5,2.9,5,5.6],[0,1,1,0],ease)}}>Harapan</div>
    <Img src={staticFile(`${base}assets/source/currency/Rupiah_100000.png`)} style={{position:'absolute',left:530,top:1020,width:370,translate:interpolate(t,[2.2,3.4,4.1,5.3],['480px 180px','0px 0px','0px 0px','-360px -230px'],travel),rotate:interpolate(t,[2.2,3.4,5.3],['18deg','-8deg','-14deg'],travel),opacity:interpolate(t,[2,2.6,4.8,5.5],[0,0.8,1,0],ease),filter:shadow}}/>
    <svg width="1080" height="1450" style={{position:'absolute',inset:0}}>
      <path d="M750 920 Q920 830 780 730" fill="none" stroke="#8DA26F" strokeWidth="4" pathLength="1" strokeDasharray="1" strokeDashoffset={interpolate(t,[3.4,4.35],[1,0],ease)} opacity={interpolate(t,[4.7,5.4],[1,0],ease)}/>
      <g opacity={interpolate(t,[5.4,6.2,10.4,11.4],[0,1,1,0.2],ease)} transform={`translate(0 ${interpolate(t,[5.4,6.3,10.4,11.4],[120,0,0,-130],travel)})`}>
        <circle cx="540" cy="850" r="225" fill="none" stroke="#6C7D59" strokeWidth="3"/>
        <ellipse cx="540" cy="850" rx="105" ry="225" fill="none" stroke="#6C7D59" strokeWidth="2"/>
        <path d="M315 850 H765 M350 730 Q540 790 730 730 M350 970 Q540 910 730 970" stroke="#6C7D59" strokeWidth="2" fill="none"/>
        <path d="M370 720 L700 840 L430 1015 L370 720" stroke={accent} strokeWidth="4" fill="none" pathLength="1" strokeDasharray="1" strokeDashoffset={interpolate(t,[6.7,8.1],[1,0],travel)}/>
        {[['370','720'],['700','840'],['430','1015']].map(([x,y],i)=><circle key={x} cx={x} cy={y} r={interpolate(t,[6.6+i*0.45,7+i*0.45],[0,16],ease)} fill={accent}/>)}
      </g>
    </svg>
    <div style={{position:'absolute',left:105,top:445,fontFamily:'Georgia',fontSize:82,opacity:interpolate(t,[5.6,6.2,10.1,10.7],[0,1,1,0],ease),translate:interpolate(t,[5.6,6.5],['0px 45px','0px 0px'],travel)}}>Kepercayaan <span style={{color:accent}}>global</span></div>
    <div style={{position:'absolute',left:105,top:1190,fontFamily:'Georgia',fontSize:85,opacity:interpolate(t,[9.1,9.65,11.5,12],[0,1,1,0],ease)}}>Janji</div>
    <svg width="1080" height="1450" style={{position:'absolute',inset:0, top:10}}><path d="M100 1240 L315 1220" stroke={red} strokeWidth="15" pathLength="1" strokeDasharray="1" strokeDashoffset={interpolate(t,[10.7,11.4],[1,0],ease)} opacity={interpolate(t,[11.6,12.1],[1,0],ease)}/></svg>
    <Img src={staticFile(`${base}assets/source/brand/mascot-pointing.png`)} style={{position:'absolute',left:-140,top:770,width:720,translate:interpolate(t,[11.5,12.4],['-650px 50px','0px 0px'],travel),filter:shadow}}/>
    <div style={{position:'absolute',left:105,top:450,fontFamily:'Georgia',fontSize:76,opacity:interpolate(t,[11.9,12.5],[0,1],ease),translate:interpolate(t,[11.9,12.7],['0px 40px','0px 0px'],travel)}}>Indonesia butuh</div>
    <div style={{position:'absolute',left:95,top:580,whiteSpace:'nowrap'}}>{'BUKTI.'.split('').map((c,i)=><span key={i} style={{display:'inline-block',fontFamily:'Georgia',fontSize:175,color:accent,opacity:interpolate(t,[13.2+i*0.055,13.5+i*0.055],[0,1],ease),translate:interpolate(t,[13.2+i*0.055,13.85+i*0.055],['0px 95px','0px 0px'],travel),rotate:interpolate(t,[13.2+i*0.055,13.85+i*0.055],['5deg','0deg'],travel)}}>{c}</span>)}</div>
  </Interactive.Div></AbsoluteFill>;
};
