import {AbsoluteFill, Easing, Interactive, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, mix, Paper, phase, TRAVEL, useTime} from '../shared/Art';

// Local clock: global frame 2555. Index changes precede fund adjustments.
export const T05 = () => {
  const t = useTime();
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const follow = phase(t, .8, 2.5, TRAVEL);
  const estimate = phase(t, 4.9, 6.2, Easing.bezier(.22,.7,.22,1));
  const separate = phase(t, 13.25, 14, TRAVEL);
  const consultation = phase(t, 16.1, 17.45);
  const deadline = phase(t, 19.3, 21.1);
  const total = spring({frame: frame - Math.round(10.87 * fps), fps, config: {damping: 17, stiffness: 135, mass: .8}});
  return <AbsoluteFill style={{color:C.paper, fontFamily:'Arial', overflow:'hidden'}}>
    {/* Same world coordinates as T04 at the cut; ownership flows only afterward. */}
    <Interactive.Div name="Index world continuing from T04" style={{position:'absolute',inset:0,transformOrigin:'100px 385px',translate:`${mix(0,15,follow)}px ${mix(0,-50,follow)}px`,scale:mix(1,.56,follow),opacity:1-estimate}}>
      <div style={{position:'absolute',left:100,top:385,width:880,height:310,border:`3px solid ${C.muted}`,boxSizing:'border-box'}}>
        <div style={{padding:'30px 34px',fontSize:49,fontWeight:700,letterSpacing:2}}>GLOBAL STANDARD</div>
        <div style={{position:'absolute',left:34,top:150,fontSize:37,color:C.muted}}>BRPT & BRMS keluar</div>
      </div>
      <div style={{position:'absolute',left:100,top:930,width:880,height:445,border:`3px solid ${C.green}`,boxSizing:'border-box'}}>
        <div style={{padding:'30px 34px',fontSize:49,fontWeight:700,color:C.green,letterSpacing:2}}>SMALL CAP</div>
      </div>
      <div style={{position:'absolute',left:438,top:1038,fontSize:96,fontFamily:'Impact',color:C.green}}>BRMS</div>
    </Interactive.Div>

    <Interactive.Div
      name="Funds follow index changes"
      style={{
        position: 'absolute',
        left: mix(80, 660, follow),
        top: mix(285, 355, follow),
        width: mix(340, 340, follow),
        opacity:  phase(t, 1.85, 2.5) * (1-phase(t,4.35,4.85)),
        translate: '25px 0px'
      }}
    >
      <div style={{fontSize:mix(55,43,follow),fontWeight:700,lineHeight:1.07}}>DANA<br/>PENGIKUT INDEKS</div>
      <div style={{height:4,background:C.green,marginTop:22,width:mix(0,310,phase(t,1.6,2.5))}}/>
      <div style={{fontSize:30,color:C.green,marginTop:20,opacity:phase(t,2,2.65)}}>menyesuaikan<br/>kepemilikan ↓</div>
    </Interactive.Div>

    <Interactive.Div name="Portfolio responds after index" style={{position:'absolute',left:90,top:mix(1110,950,phase(t,2,3.1)),width:900,opacity:phase(t,1.9,2.6)*(1-estimate),rotate:`${mix(-5,0,phase(t,2,3.4))}deg`}}>
      <Paper style={{position:'relative',padding:40,height:360,boxSizing:'border-box'}}>
        <div style={{position:'absolute',left:0,top:-48,width:430,height:55,background:C.paper,padding:'12px 30px',fontSize:26,fontWeight:700,boxSizing:'border-box'}}>PORTOFOLIO DANA</div>
        <div style={{fontFamily:'Impact',fontSize:77,lineHeight:1.05}}>BOBOT INDEKS<br/>BERUBAH</div>
        <div style={{fontSize:31,marginTop:26}}>Kepemilikan dana ikut menyesuaikan</div>
      </Paper>
    </Interactive.Div>
    <Interactive.Div name="BRPT Standard holding adjustment" style={{position:'absolute',left:mix(260,170,phase(t,2.5,3.55,TRAVEL)),top:mix(465,1230,phase(t,2.5,3.55,TRAVEL)),width:280,padding:'10px 15px',background:C.ink,color:C.paper,border:`2px solid ${C.red}`,fontSize:30,fontWeight:700,rotate:`${mix(-8,0,phase(t,2.5,3.55))}deg`,opacity:phase(t,2.35,2.65)*(1-estimate)}}>BRPT ↓ STANDARD</Interactive.Div>
    <Interactive.Div name="BRMS Standard holding adjustment" style={{position:'absolute',left:mix(340,530,phase(t,2.85,4,TRAVEL)),top:mix(465,1230,phase(t,2.85,4,TRAVEL)),width:280,padding:'10px 15px',background:C.ink,color:C.paper,border:`2px solid ${C.red}`,fontSize:30,fontWeight:700,rotate:`${mix(7,0,phase(t,2.85,4))}deg`,opacity:phase(t,2.7,3)*(1-estimate)}}>BRMS ↓ STANDARD</Interactive.Div>
    <Interactive.Div name="Small Cap buying route retained" style={{position:'absolute',left:115,top:mix(1430,1410,estimate),width:850,opacity:phase(t,3.05,3.8)*(1-phase(t,4.35,4.85)),translate:`${mix(-35,0,phase(t,3.05,3.8))}px 0px`,color:C.green}}>
      <div style={{fontSize:33,fontWeight:700}}>↳ BRMS MASUK SMALL CAP</div>
      <div style={{fontSize:29,marginTop:10}}>Dana pelacak Small Cap → arah beli</div>
    </Interactive.Div>

    <Interactive.Div name="Black focus backdrop before Ajaib estimate" style={{position:'absolute',inset:0,background:'#000',opacity:.1*phase(t,4.35,4.85)*(1-separate)}}/>

    {/* A single paper opens into the calculation, then recedes on 'tapi ingat'. */}
    <Interactive.Div name="Ajaib potential outflow estimate" style={{position:'absolute',left:90,top:mix(650,400,estimate),width:900,opacity:estimate*(1-phase(t,14.9,15.65)),translate:`${mix(0,-1050,separate)}px ${mix(0,-180,separate)}px`,rotate:`${mix(4,-7,separate)}deg`,scale:mix(1,.72,separate),transformOrigin:'0 0'}}>
      <Paper style={{position:'relative',height:960,padding:'42px 46px',boxSizing:'border-box'}}>
        <div style={{fontSize:32,fontWeight:700,letterSpacing:3,color:'#4A5D2B'}}>ESTIMASI AJAIB</div>
        <div style={{fontFamily:'Impact',fontSize:67,lineHeight:1.07,marginTop:15}}>POTENSI<br/>PASSIVE OUTFLOW</div>
        <div style={{position:'absolute',left:46,top:285,right:46,borderTop:'3px solid #879176',paddingTop:26,opacity:phase(t,8.13,8.65),translate:`${mix(80,0,phase(t,8.13,8.65))}px 0px`}}>
          <span style={{fontSize:38,fontWeight:700}}>BRPT</span><span style={{float:'right',fontFamily:'Impact',fontSize:85}}>Rp700 M</span>
        </div>
        <div style={{position:'absolute',left:46,top:430,right:46,opacity:phase(t,9.21,9.85),translate:`${mix(80,0,phase(t,9.21,9.85))}px 0px`}}>
          <span style={{fontSize:38,fontWeight:700}}>BRMS</span><span style={{float:'right',fontFamily:'Impact',fontSize:85}}>+ Rp280 M</span>
        </div>
        <div style={{position:'absolute',left:46,right:46,top:565,height:5,background:C.ink,scale:`${phase(t,10,10.7)} 1`,transformOrigin:'right'}}/>
        <div style={{position:'absolute',left:32,right:32,top:610,opacity:phase(t,10.87,11.15),scale:mix(.83,1,total),rotate:`${mix(-3,0,total)}deg`,textAlign:'center'}}>
          <div style={{fontFamily:'Impact',fontSize:155,lineHeight:1,letterSpacing:-3}}>Rp980 M</div>
          <div style={{fontSize:31,marginTop:20,fontWeight:700}}>700 + 280 = 980 MILIAR</div>
          <div style={{fontSize:28,marginTop:24,color:'#4A5D2B'}}>Estimasi potensi, bukan arus keluar aktual</div>
        </div>
      </Paper>
    </Interactive.Div>

    <Interactive.Div name="Different decisions and deadlines" style={{position:'absolute',left:85,top:285,width:920,opacity:phase(t,14.05,14.65),translate:`0px ${mix(65,0,phase(t,14.05,14.9))}px`}}>
      <div style={{fontSize:34,color:C.green,fontWeight:700,letterSpacing:4}}>TAPI INGAT</div>
      <div style={{fontFamily:'Impact',fontSize:100,lineHeight:1.02,marginTop:14}}>DUA AGENDA<br/>BERBEDA</div>
    </Interactive.Div>
    <Interactive.Div name="Index rebalancing date" style={{position:'absolute',left:90,top:620,width:900,opacity:phase(t,14.85,15.5),translate:`${mix(100,0,phase(t,14.85,15.65))}px 0px`}}>
      <div style={{borderLeft:`8px solid ${C.green}`,padding:'16px 30px',borderBottom:`2px solid ${C.muted}`}}>
        <div style={{fontSize:31,color:C.muted}}>REBALANCING INDEKS</div>
        <div style={{fontFamily:'Impact',fontSize:79,marginTop:10}}>30 NOV 2026</div>
        <div style={{fontSize:29,marginTop:10}}>Perubahan konstituen & portofolio</div>
      </div>
    </Interactive.Div>

    <Interactive.Div name="Indonesia country status consultation" style={{position:'absolute',left:90,top:mix(1060,960,consultation),width:900,opacity:consultation,rotate:`${mix(3,0,consultation)}deg`}}>
      <Paper style={{position:'relative',height:580,padding:'32px 40px',boxSizing:'border-box'}}>
        <div style={{fontSize:30,fontWeight:700,letterSpacing:2}}>KONSULTASI STATUS NEGARA</div>
        <div style={{fontFamily:'Impact',fontSize:77,lineHeight:1.03,marginTop:13}}>INDONESIA</div>
        <div style={{fontSize:29,marginTop:15}}>Risiko downgrade masih dalam konsultasi</div>
        <div style={{position:'absolute',left:40,top:230,fontSize:27,fontWeight:700,opacity:phase(t,18.55,19.3)}}>BATAS PENGUMUMAN KEPUTUSAN</div>
        <div style={{position:'absolute',left:35,top:280,fontFamily:'Impact',fontSize:100,letterSpacing:-1,opacity:deadline,translate:`0px ${mix(35,0,deadline)}px`}}>30 JUN 2027</div>
        <div style={{position:'absolute',left:40,right:40,top:440,border:'4px solid #4A5D2B',padding:'16px 10px',color:'#4A5D2B',fontWeight:700,fontSize:33,textAlign:'center',rotate:`${mix(-4,-1,phase(t,18.4,19.2))}deg`,opacity:phase(t,17.8,18.4)}}>BELUM KEPUTUSAN FINAL</div>
      </Paper>
    </Interactive.Div>
  </AbsoluteFill>;
};
