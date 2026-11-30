import {AbsoluteFill, Easing, Img, Interactive, interpolate} from 'remotion';
import {asset, C, Paper, phase, useTime} from '../shared/Art';

// Local clock starts at global frame 3782. Fixed values are editorial inputs.
export const T07 = () => {
  const t = useTime();
  const calendarOut = phase(t, 7.05, 7.95, Easing.bezier(.65, 0, .9, .4));
  const cost = phase(t, 12.65, 14.0, Easing.bezier(.25, .1, .2, 1));
  const branch = phase(t, 14.1, 15.4);
  const proposal = phase(t, 16.85, 17.35, Easing.bezier(.12, .8, .2, 1));
  return <AbsoluteFill style={{color:C.paper,fontFamily:'Arial',overflow:'hidden'}}>
    {t < 8.1 && <Interactive.Div name="NFP calendar foreground" style={{position:'absolute',left:155,top:320,width:770,translate:`0px ${interpolate(t,[0,.5],[110,0],{extrapolateLeft:'clamp',extrapolateRight:'clamp',easing:Easing.bezier(.1,.9,.3,1)})-calendarOut*1200}px`,rotate:`${-5+5*phase(t,0,.55)+calendarOut*16}deg`,scale:1+calendarOut*1.2,opacity:1-phase(t,7.75,8.05),zIndex:4}}>
      <Paper style={{position:'relative',width:770,paddingBottom:40}}>
        <div style={{background:C.green,padding:'27px 45px',fontSize:42,fontWeight:800,letterSpacing:7}}>JUMAT • 2026</div>
        <div style={{fontFamily:'Impact',fontSize:300,lineHeight:1,paddingTop:15,textAlign:'center'}}>4 DES</div>
        <div style={{margin:'15px 40px',borderTop:'4px solid #101710',paddingTop:22,display:'flex',alignItems:'baseline',gap:28}}>
          <span style={{fontFamily:'Impact',fontSize:100}}>NFP</span><span style={{fontSize:56,fontWeight:800}}>20.30 WIB</span>
        </div>
        <div style={{margin:'0 40px',fontSize:38,fontWeight:700}}>SETELAH BEI TUTUP</div>
      </Paper>
      <div style={{position:'absolute',top:750,left:35,width:700,opacity:phase(t,3.4,3.85),translate:`0px ${30*(1-phase(t,3.4,3.85))}px`}}>
        <div style={{color:C.green,fontSize:32,letterSpacing:4}}>PETUNJUK TAMBAHAN</div>
        <div style={{fontFamily:'Impact',fontSize:90,lineHeight:1.08,marginTop:16}}>ARAH SUKU<br/>BUNGA THE FED?</div>
      </div>
    </Interactive.Div>}

    {t >= 7.15 && <Interactive.Div name="Brent and rupiah cost engine" style={{position:'absolute',inset:0,opacity:phase(t,7.15,7.7)}}>
      <Interactive.Div name="Brent settlement" style={{position:'absolute',left:90,top:345-cost*40,scale:1-cost*.24,transformOrigin:'top left',translate:`${(1-phase(t,7.4,8.1))*-700}px 0px`}}>
        <div style={{fontSize:40,letterSpacing:8,color:C.green}}>MINYAK BRENT</div>
        <div style={{fontFamily:'Impact',fontSize:174,lineHeight:1.12,whiteSpace:'nowrap'}}>US$95,44</div>
        <div style={{fontSize:40,marginTop:4}}>/ barel <span style={{fontSize:28,color:C.muted}}>• PENUTUPAN PEKAN LALU</span></div>
      </Interactive.Div>
      <Interactive.Div name="Weak rupiah feeds import bill" style={{position:'absolute',left:355-cost*210,top:800-cost*205,width:560,rotate:`${-9+cost*12}deg`,opacity:phase(t,10.2,10.7),translate:`${160*(1-phase(t,10.2,11))}px ${75*(1-phase(t,10.2,11))}px`,scale:1-cost*.19}}>
        <Img src={asset('source/currency/Rupiah_100000.png')} style={{width:550,height:'auto',filter:'drop-shadow(10px 18px 8px #0009)'}}/>
        <div style={{background:C.paper,color:C.ink,fontSize:37,fontWeight:800,padding:'10px 22px',position:'absolute',left:38,bottom:-35,rotate:'5deg'}}>RUPIAH LEMAH</div>
      </Interactive.Div>
      <Interactive.Div name="Energy import cost pressure" style={{position:'absolute',left:90,top:850,width:900,opacity:phase(t,12.85,13.35),translate:`0px ${80*(1-cost)}px`}}>
        <svg width="900" height="110" viewBox="0 0 900 110" style={{position:'absolute',left:0,top:-110,overflow:'visible'}}>
          <path d="M120 -215 L120 -195 L810 -195 L810 70 Q810 88 790 88 L745 88 L745 103" fill="none" stroke={C.green} strokeWidth="7" strokeDasharray="1400" strokeDashoffset={1400*(1-cost)}/>
          <circle cx="120" cy="-215" r="8" fill={C.green}/>
          <path d="M560 -25 L590 -25 L590 103" fill="none" stroke={C.green} strokeWidth="7" strokeDasharray="260" strokeDashoffset={260*(1-cost)}/>
          <circle cx="560" cy="-25" r="8" fill={C.green}/>
          <path d="M729 85 L745 103 L761 85 M574 85 L590 103 L606 85" fill="none" stroke={C.green} strokeWidth="7"/>
        </svg>
        <div style={{borderTop:`5px solid ${C.green}`,borderBottom:`5px solid ${C.green}`,padding:'20px 0',fontFamily:'Impact',fontSize:75,textAlign:'center'}}>BIAYA IMPOR ENERGI ↑</div>
      </Interactive.Div>
      <Interactive.Div name="Subsidy versus household consequences" style={{position:'absolute',left:85,top:1028,width:910,opacity:branch,translate:`0px ${65*(1-branch)}px`}}>
        <svg width="910" height="104" viewBox="0 0 910 104"><path d="M455 0 L455 38 L225 38 L225 94 M455 38 L685 38 L685 94" fill="none" stroke={C.paper} strokeWidth="5" strokeDasharray="800" strokeDashoffset={800*(1-branch)}/><path d="M210 75 L225 95 L240 75 M670 75 L685 95 L700 75" fill="none" stroke={C.paper} strokeWidth="5"/></svg>
        <div style={{display:'flex',gap:30,textAlign:'center'}}>
          <div style={{width:440}}><div style={{fontSize:28,color:C.muted,letterSpacing:2}}>SUBSIDI DITAHAN</div><div style={{fontFamily:'Impact',fontSize:65,marginTop:12}}>BEBAN APBN</div></div>
          <div style={{width:440}}><div style={{fontSize:28,color:C.muted,letterSpacing:2}}>HARGA DISESUAIKAN</div><div style={{fontFamily:'Impact',fontSize:56,marginTop:12}}>DAYA BELI<br/>DAN INFLASI</div></div>
        </div>
      </Interactive.Div>
      <Interactive.Div name="Unconfirmed 2027 BBM proposal stamp" style={{position:'absolute',left:135,top:1380,width:810,textAlign:'center',border:`4px solid ${C.green}`,background:C.ink,rotate:`${-10+proposal*7}deg`,scale:1.3-proposal*.3,opacity:proposal,padding:'17px 0 13px'}}>
        <div style={{fontFamily:'Impact',fontSize:65,color:C.green,lineHeight:1}}>WACANA 2027</div>
        <div style={{fontSize:29,fontWeight:800,marginTop:12}}>KENAIKAN BBM BERSUBSIDI</div>
        <div style={{fontSize:30,fontWeight:800,letterSpacing:3,marginTop:8}}>BELUM KEPUTUSAN</div>
      </Interactive.Div>
    </Interactive.Div>}
  </AbsoluteFill>;
};
