import {AbsoluteFill, Easing, Img, Interactive, interpolate, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {MarketAtmosphere, MarketObject} from './OpeningRevision';

const EP='episodes/005-misteri-kejatuhan-pasar-global';
const BG='#111410',MUTED='#AFB7AA',GREEN='#A5CA58',RED='#D98A77';
const ease={easing:Easing.bezier(.65,0,.25,1),extrapolateLeft:'clamp',extrapolateRight:'clamp'} as const;
const reveal=(t:number,a:number,b=a+.42)=>interpolate(t,[a,b],[0,1],ease);

// Timings are local to the 82.92s narration boundary, not evenly spaced staggers.
export const ContextRevision=()=>{
  const frame=useCurrentFrame(),{fps}=useVideoConfig(),t=frame/fps;
  const cashIn=reveal(t,14.86,15.48),cashOut=reveal(t,20.95,21.6),wangsit=reveal(t,21.3,22.15),exit=reveal(t,24.3,25);
  const marketOut=reveal(t,8.68,9.12);
  return <AbsoluteFill style={{opacity:1-exit,overflow:'hidden'}}>
    <MarketAtmosphere t={t+82.92} chapter={t<14.86?0:t<21.3?4:1}/>
    <Interactive.Div name="Voice-cued asset rows, no money-flow links" style={{position:'absolute',inset:0,opacity:(1-marketOut)}}>
      {(['shares','gold','bitcoin'] as const).map((kind,i)=>{
        const cue=[.6,1.74,2.18][i],p=reveal(t,cue,cue+.38);
        return <div key={kind} style={{position:'absolute',left:110,top:260+i*360,width:860,height:320,opacity:p,translate:`0px ${(1-p)*75}px`,filter:`blur(${(1-p)*9}px)`}}>
          <div style={{position:'absolute',left:0,top:0}}><MarketObject kind={kind} size={320}/></div>
          <div style={{position:'absolute',left:390,top:125,fontSize:62,letterSpacing:4}}>{['SAHAM','EMAS','BITCOIN'][i]} <span style={{color:RED}}>{'\u2193'}</span></div>
        </div>;
      })}
    </Interactive.Div>
    <Interactive.Div name="Cash question exits faster than foreground mascot" style={{position:'absolute',left:90,top:450,width:850,opacity:cashIn,translate:`${-cashOut*1280}px 0px`,filter:`blur(${cashOut*5}px)`}}>
      <div style={{fontFamily:'Georgia',fontSize:190}}>Cash<span style={{color:GREEN}}>?</span></div>
      <div style={{fontSize:47,color:MUTED,marginTop:65,opacity:reveal(t,17.16,17.58)}}>Sebagian mungkin.</div>
      <div style={{fontSize:39,color:MUTED,width:610,lineHeight:1.35,marginTop:35,opacity:reveal(t,18.5,19.15)}}>Belum bisa disimpulkan semuanya.</div>
    </Interactive.Div>
    <Img name="One continuous mascot, half reveal to centered Wangsit" src={staticFile('brand/mascot-pointing.png')} style={{position:'absolute',width:740,left:interpolate(wangsit,[0,1],[720,170]),top:interpolate(wangsit,[0,1],[690,440]),opacity:reveal(t,19.4,20.2)*(.26+.74*wangsit),filter:`blur(${(1-wangsit)*3}px)`,translate:`${-exit*180}px 0px`}}/>
    <div style={{position:'absolute',left:90,top:270,width:900,textAlign:'center',fontSize:50,lineHeight:1.22,letterSpacing:5,color:GREEN,opacity:reveal(t,21.6,22.15),translate:`0px ${(1-wangsit)*40}px`}}>WANGSIT<br/>DUKUN BURSA</div>
  </AbsoluteFill>;
};

export const TreasuryPaper=()=>{
  const frame=useCurrentFrame(),{fps}=useVideoConfig(),t=frame/fps;
  const enter=reveal(t,0,.66),leave=reveal(t,6.08,6.83);
  const marker=reveal(t,1.3,2.35);
  return <AbsoluteFill style={{color:BG,backgroundColor:'#DADBD3',translate:`0px ${(1-enter)*1920-leave*1920}px`,overflow:'hidden'}}>
    <Img src={staticFile(`${EP}/assets/source/textures/Paper001_1K-JPG_Color.jpg`)} style={{position:'absolute',inset:0,width:'100%',height:'100%',objectFit:'cover',opacity:.26,mixBlendMode:'multiply'}}/>
    <Interactive.Div name="IMF paper and layered physical marker" style={{position:'absolute',left:80,top:235,width:920,height:1270,backgroundColor:'#F5F0E4',boxShadow:'8px 20px 28px #00000035',rotate:`${interpolate(t,[0,.9,5.7,6.83],[3,-.8,-.4,-2],ease)}deg`,scale:interpolate(t,[0,.9,5.7],[.96,1,1.018],ease)}}>
      <div style={{position:'absolute',inset:0,overflow:'hidden',pointerEvents:'none'}}>
        <Img src={staticFile(`${EP}/assets/source/textures/Paper001_1K-JPG_Color.jpg`)} style={{width:'100%',height:'100%',objectFit:'cover',mixBlendMode:'multiply',opacity:.7,filter:'grayscale(1)'}}/>
        <Img src={staticFile(`${EP}/assets/source/textures/Paper003_1K-JPG_Color.jpg`)} style={{position:'absolute',inset:0,width:'100%',height:'100%',objectFit:'cover',mixBlendMode:'multiply',opacity:.16,filter:'grayscale(1)'}}/>
      </div>
      <div style={{position:'absolute',left:65,top:65,width:790}}>
        <div style={{fontSize:25,letterSpacing:2}}>IMF · GLOBAL MARKETS MONITOR</div>
        <div style={{fontSize:25,color:'#58604F',marginTop:18}}>20 NOV 2026 · SNAPSHOT PAGI 07:54</div>
        <div style={{height:135,overflow:'hidden',marginTop:35,borderBottom:'1px solid #B8BCB1'}}><Img src={staticFile(`${EP}/assets/derived/imf-gmm-page-1.png`)} style={{width:790}}/></div>
        <div style={{fontFamily:'Georgia',fontSize:55,lineHeight:1.27,marginTop:55}}>“The benchmark 10-year<br/>Treasury yield<br/><span style={{position:'relative',whiteSpace:'nowrap'}}><svg width="365" height="75" style={{position:'absolute',left:-9,top:-5}}><path d="M3 18 L356 12 L363 65 L0 69 Z" fill="#CDC378" opacity=".65" style={{clipPath:`inset(0 ${(1-marker)*100}% 0 0)`}}/></svg><span style={{position:'relative'}}>fell below 5%</span></span><br/>for the first time in<br/>over three weeks”</div>
        <div style={{fontSize:25,color:'#58604F',marginTop:35}}>Kutipan halaman 1 · bukan harga penutupan</div>
        <div style={{display:'flex',gap:70,marginTop:60,opacity:reveal(t,3.2,3.8)}}><div style={{fontSize:29}}>HARGA OBLIGASI<br/><span style={{fontSize:93,color:'#526E2C'}}>↑</span></div><div style={{fontSize:29,color:'#58604F'}}>YIELD<br/><span style={{fontSize:93}}>↓</span></div></div>
      </div>
    </Interactive.Div>
  </AbsoluteFill>;
};
