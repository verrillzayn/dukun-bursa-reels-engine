import {AbsoluteFill, Easing, Interactive} from 'remotion';
import {C, Paper, phase, useTime} from '../shared/Art';

export const T03 = () => {
  const t = useTime();
  const questionOut = phase(t, 2.55, 3.08, Easing.in(Easing.cubic));
  const hope = phase(t, 3, 4.25, Easing.bezier(.18,.8,.22,1));
  const clean = phase(t, 6.65, 7.8, Easing.bezier(.72,0,.18,1));
  const pullback = phase(t, 8.7, 9.65, Easing.bezier(.65,0,.2,1));
  const suspension = phase(t, 9.65, 10.35);
  const explanation = phase(t, 12.48, 13.32);
  const publicShares = phase(t, 14.05, 14.72);
  return <AbsoluteFill style={{color:C.paper,fontFamily:'Arial',overflow:'hidden',perspective:1500}}>
    <Interactive.Div name="Centered question crop" style={{position:'absolute',inset:0,opacity:1-questionOut,transform:`translateY(${-420*questionOut}px) scale(${1.08-.08*phase(t,0,1.3)})`,transformOrigin:'540px 800px'}}>
      <div style={{position:'absolute',left:-80,top:420,width:1240,textAlign:'center',fontFamily:'Impact',fontSize:280,lineHeight:1,letterSpacing:-6}}>KENAPA<span style={{color:C.green}}>?</span></div>
      <div style={{position:'absolute',left:200,top:750,width:680,textAlign:'center',fontSize:53,lineHeight:1.15,opacity:phase(t,.85,1.55)}}>pasar menyambut<br/><span style={{color:C.green,fontWeight:800,fontSize:86}}>positif</span></div>
      <div style={{position:'absolute',left:520,top:1000,height:155,width:3,background:C.green,transform:`scaleY(${phase(t,1.1,1.7)})`,transformOrigin:'top'}}/>
    </Interactive.Div>

    <Interactive.Div name="Editorial reform sheet" style={{position:'absolute',inset:0,opacity:hope*(1-phase(t,9.25,9.65)),transform:`translate(${90*(1-hope)+1050*pullback}px, ${250*(1-hope)-210*pullback}px) rotate(${9*(1-hope)+14*pullback}deg) scale(${1.12-.12*hope-.25*pullback})`,transformOrigin:'540px 850px'}}>
      <Paper style={{left:105,top:375,width:865,height:900,rotate:'-5deg',padding:'60px 54px',boxSizing:'border-box'}}>
        <div style={{fontSize:25,letterSpacing:5,borderBottom:`2px solid ${C.ink}`,paddingBottom:22}}>PENEGAKAN HUKUM</div>
        <div style={{fontFamily:'Impact',fontSize:161,lineHeight:1,marginTop:50}}>HARAPAN</div>
        <div style={{display:'inline-block',background:C.green,height:14,width:680,transform:'rotate(-1deg)',marginTop:8}}/>
        <div style={{fontFamily:'Georgia',fontSize:58,lineHeight:1.15,marginTop:45}}>Pasar modal<br/>Indonesia</div>
        <div style={{position:'relative',marginTop:45,height:160}}>
          <div style={{fontFamily:'Impact',fontSize:105,letterSpacing:-1,color:'#78806a',opacity:1-clean}}>DIBERSIHKAN</div>
          <div style={{position:'absolute',left:0,top:0,fontFamily:'Impact',fontSize:105,letterSpacing:-1,clipPath:`inset(0 ${100*(1-clean)}% 0 0)`}}>DIBERSIHKAN</div>
          <div style={{position:'absolute',left:0,top:126,height:8,width:730*clean,background:C.olive,transform:'rotate(-1deg)'}}/>
        </div>
        <div style={{fontSize:24,letterSpacing:2,marginTop:12}}>HARAPAN PEMBERSIHAN PASAR</div>
      </Paper>
      <div style={{position:'absolute',left:-600+2100*clean,top:650-400*Math.sin(Math.PI*clean),width:610,height:1100,background:C.ink,borderRadius:'48% 9% 55% 16%',rotate:'-32deg',boxShadow:'-25px 12px 30px #0007',opacity:Math.sin(Math.PI*clean),borderLeft:`22px solid ${C.green}`}}/>
    </Interactive.Div>

    <Interactive.Div name="Suspension desk pullback" style={{position:'absolute',inset:0,opacity:suspension,transform:`translateY(${160*(1-suspension)}px) scale(${1.2-.2*suspension})`,transformOrigin:'760px 650px'}}>
      <div style={{position:'absolute',left:130,top:280,fontSize:26,letterSpacing:4,color:C.muted,transform:'rotate(-4deg)'}}>BEI / TINDAKAN ADMINISTRATIF</div>
      <div style={{position:'absolute',left:110,top:350,fontFamily:'Impact',fontSize:160,color:C.red,transform:'rotate(-4deg)'}}>SUSPENSI</div>
      <div style={{position:'absolute',left:882,top:560,width:27,height:580,background:C.red,boxShadow:'8px 10px 0 #6d302c,20px 22px 25px #0008',transform:'rotate(4deg)'}}/>
      <div style={{position:'absolute',left:920,top:570,width:46,height:570,background:'repeating-linear-gradient(135deg,transparent 0px,transparent 22px,#CF625C55 22px,#CF625C55 31px)',transform:'rotate(4deg)'}}/>
      {['AKKU','BAJA','FIRE','KING','KPIG'].map((ticker,i)=>{
        const start=10.4+i*.22;
        const enter=phase(t,start,start+.45,Easing.bezier(.12,.86,.22,1));
        const impact=Math.sin(Math.PI*phase(t,start+.28,start+.6));
        const angles=[-2,1,-1,2,-1];
        return <Interactive.Div key={ticker} name={`${ticker} stopped at rail`} style={{position:'absolute',left:155+i%2*18-850*(1-enter)+12*impact,top:550+i*122-16*impact,width:700,height:96,opacity:phase(t,start,start+.14),transform:`rotate(${angles[i]-12*(1-enter)+3*impact}deg) rotateY(${-8*(1-enter)}deg)`,transformOrigin:'95% 50%'}}>
          <Paper style={{inset:0,padding:'6px 30px',boxSizing:'border-box',borderRight:`18px solid ${C.red}`}}>
            <div style={{display:'flex',alignItems:'center',justifyContent:'space-between'}}><span style={{fontFamily:'Impact',fontSize:70,lineHeight:1.15}}>{ticker}</span><span style={{fontSize:20,letterSpacing:2,borderTop:`2px solid ${C.ink}`,paddingTop:8}}>BEI</span></div>
          </Paper>
        </Interactive.Div>;
      })}
      <div style={{position:'absolute',left:130,top:1195,width:830,opacity:explanation,transform:`translateY(${40*(1-explanation)}px)`}}>
        <div style={{fontSize:35,color:C.muted}}>Ketidaksesuaian laporan</div>
        <div style={{fontSize:70,fontFamily:'Georgia',fontStyle:'italic',color:C.green,lineHeight:1.2}}>free float</div>
        <div style={{position:'absolute',left:390,top:90,width:360,height:3,background:C.green,transform:`scaleX(${explanation})`,transformOrigin:'left'}}/>
      </div>
      <div style={{position:'absolute',left:140,top:1410,width:800,opacity:publicShares,transform:`translateY(${70*(1-publicShares)}px)`}}>
        {[0,1,2].map(i=><Paper key={i} style={{left:10+i*23,top:8-i*12,width:150,height:110,rotate:`${-14+i*12}deg`,padding:'18px 15px',boxSizing:'border-box',background:C.green}}><div style={{border:`2px solid ${C.ink}`,height:64,fontFamily:'Impact',fontSize:27,textAlign:'center',paddingTop:12,boxSizing:'border-box'}}>SAHAM</div></Paper>)}
        <div style={{marginLeft:260,fontSize:34,lineHeight:1.15}}>Saham yang dapat<br/>diinvestasikan publik</div>
        <div style={{marginLeft:260,fontSize:20,color:C.muted,marginTop:16}}>Ilustrasi konsep, tanpa proporsi angka</div>
      </div>
    </Interactive.Div>
  </AbsoluteFill>;
};

