import {AbsoluteFill, Easing, Img, Interactive} from 'remotion';
import {asset, C, mix, Paper, phase, useTime} from '../shared/Art';

export const T02 = () => {
  const t = useTime();
  const pull = phase(t, 3.7, 5.65, Easing.bezier(.65, 0, .2, 1));
  const number = phase(t, 10.55, 11.35, Easing.bezier(.12, .85, .2, 1));
  const criteria = phase(t, 15.25, 16.45, Easing.bezier(.7, 0, .22, 1));
  const fileExit = phase(t, 18.4, 19.15, Easing.bezier(.65, 0, .9, .45));
  const gain = phase(t, 18.59, 19.45, Easing.bezier(.12, .85, .22, 1));
  const loss = phase(t, 22.41, 23.45, Easing.bezier(.65, 0, .2, 1));
  const open = phase(t, 26.15, 26.95);
  const suspects = phase(t, 4.85, 5.5) * (1-phase(t, 8.6, 9.15));

  return <AbsoluteFill style={{fontFamily:'Arial', color:C.paper, perspective:1800}}>
    <Interactive.Div name="DSSA dossier camera" style={{position:'absolute',inset:0,transformOrigin:'500px 710px',transform:`translate(${-1450*fileExit}px, ${mix(110,0,pull)-200*criteria}px) scale(${mix(1.32,.94,pull)-.035*criteria}) rotate(${mix(-7,-2,pull)+4*criteria}deg)`,opacity:1-fileExit}}>
      <div style={{position:'absolute',left:105,top:420,width:890,height:1080,background:'#424a31',borderRadius:'4px 22px 8px 6px',transform:'rotate(4deg)',boxShadow:'10px 22px 0 #1e2519,35px 60px 70px #0009'}}/>
      <div style={{position:'absolute',left:140,top:391,width:280,height:70,background:'#68704d',borderRadius:'10px 20px 0 0',fontSize:24,letterSpacing:4,padding:'18px 26px',boxSizing:'border-box'}}>DSSA / KASUS</div>
      <Paper style={{left:110,top:440,width:850,height:1010,padding:'46px 52px',boxSizing:'border-box',transform:'rotate(-2deg)'}}>
        <div style={{fontSize:24,letterSpacing:5,borderBottom:'2px solid #101710',paddingBottom:22}}>RINGKASAN EDITORIAL</div>
        <div style={{fontFamily:'Impact',fontSize:208,lineHeight:1.12,marginTop:28}}>DSSA</div>
        <div style={{fontSize:32,fontWeight:700,letterSpacing:6}}>BARESKRIM</div>
        <div style={{width:90,height:7,background:C.ink,marginTop:30}}/>
        <Interactive.Div name="Dugaan manipulasi stamp" style={{marginTop:30,fontFamily:'Impact',fontSize:66,lineHeight:1.03,color:'#943f38',rotate:'-5deg',opacity:phase(t,2.35,2.75)}}>DUGAAN MANIPULASI<br/>SAHAM</Interactive.Div>
        <div style={{marginTop:70,fontSize:24,letterSpacing:4,opacity:.6}}>CATATAN KASUS</div>
      </Paper>
      <div style={{position:'absolute',left:765,top:426,width:54,height:145,border:'10px solid #939989',borderRadius:26,transform:'rotate(12deg)',boxShadow:'6px 9px 5px #0005,inset 3px 0 2px #fff9'}}/>
      <Interactive.Div name="Three suspect index slips" style={{position:'absolute',left:70,top:1110,display:'flex',gap:20,opacity:suspects}}>
        {[1,2,3].map((n)=><div key={n} style={{width:245,height:230,boxSizing:'border-box',padding:'25px',background:'#d1d1b9',color:C.ink,boxShadow:'8px 16px 18px #0008',transform:`translateY(${mix(180,0,phase(t,4.85+(n-1)*.13,5.55+(n-1)*.13))}px) rotate(${n*3-7}deg)`}}><div style={{fontSize:22,letterSpacing:3,borderBottom:'2px solid',paddingBottom:10}}>TERSANGKA</div><div style={{fontFamily:'Impact',fontSize:108,lineHeight:1.2}}>0{n}</div></div>)}
      </Interactive.Div>
      <Interactive.Div name="According to investigators" style={{position:'absolute',left:145,top:340,fontSize:30,fontWeight:700,letterSpacing:5,color:C.green,opacity:phase(t,6.77,7.15)*(1-criteria)}}>MENURUT PENYIDIK</Interactive.Div>

      <Interactive.Div name="Alleged 210 percent ink plane" style={{position:'absolute',left:52,top:790,width:970,height:600,opacity:phase(t,10.55,10.72),transform:`translateY(${mix(230,0,number)}px) rotate(${mix(9,3,number)}deg) perspective(1800px) rotateX(${mix(22,0,number)}deg)`,transformOrigin:'50% 100%'}}>
        <Paper style={{left:20,top:38,width:925,height:510,transform:'rotate(-1deg)'}}/>
        <div style={{position:'absolute',left:70,top:64,fontSize:31,fontWeight:700,letterSpacing:6,color:C.ink}}>DIDUGA NAIK</div>
        <div style={{position:'absolute',left:24,top:102,fontFamily:'Impact',fontSize:367,lineHeight:1,letterSpacing:-8,color:'#27351c',textShadow:'1px 2px 0 #617442,3px 5px 0 #86916d,6px 9px 0 #a4ac90,13px 22px 18px #0004'}}>210<span style={{fontSize:218,letterSpacing:-5}}>%</span></div>
        <div style={{position:'absolute',left:35,top:108,width:880,height:360,backgroundImage:'radial-gradient(#e6e5d2 1px,transparent 1.2px)',backgroundSize:'5px 5px',opacity:.16,pointerEvents:'none'}}/>
        <div style={{position:'absolute',right:65,top:438,fontFamily:'Impact',fontSize:70,lineHeight:1,color:'#36432b',opacity:phase(t,12.65,13.2),transform:'rotate(-5deg)',borderBottom:'5px solid #36432b'}}>2024</div>
      </Interactive.Div>
      <Interactive.Div name="MSCI criteria marginal note" style={{position:'absolute',left:130,top:1520,width:840,opacity:criteria,transform:`translateY(${mix(90,0,criteria)}px) rotate(-3deg)`,color:C.paper}}>
        <div style={{position:'absolute',left:-45,top:-65,width:35,height:105,borderLeft:`5px solid ${C.green}`,borderBottom:`5px solid ${C.green}`}}/>
        <div style={{fontSize:31,letterSpacing:3}}>MENGEJAR KRITERIA MASUK</div>
        <div style={{fontFamily:'Impact',fontSize:132,lineHeight:1.15,textShadow:'5px 9px 10px #0008'}}>INDEKS MSCI</div>
        <div style={{height:7,background:C.green,width:`${100*phase(t,16.6,17.2)}%`,transform:'rotate(-1deg)'}}/>
      </Interactive.Div>
    </Interactive.Div>

    <Interactive.Div name="Alleged illegal gains ledger" style={{position:'absolute',left:95,top:570,width:870,height:590,opacity:gain,transformOrigin:'20% 50%',transform:`translate(${mix(1200,0,gain)-25*loss-20*open}px, ${-165*loss-20*open}px) rotate(${mix(14,-5,gain)-2*loss}deg) scale(${1-.055*loss})`}}>
      <Paper style={{inset:0,padding:50,boxSizing:'border-box'}}>
        <div style={{fontSize:25,letterSpacing:4,borderBottom:'2px solid #101710',paddingBottom:18}}>MENURUT PENYIDIK</div>
        <div style={{fontSize:38,fontWeight:700,lineHeight:1.15,marginTop:24}}>DUGAAN<br/>KEUNTUNGAN ILEGAL</div>
        <div style={{fontFamily:'Impact',fontSize:208,whiteSpace:'nowrap',lineHeight:1.2,marginTop:20,opacity:phase(t,20.6,21.05),color:'#34472a',textShadow:'2px 3px 0 #a0aa89'}}><span style={{fontSize:78}}>Rp</span>10<span style={{fontSize:105}}> T</span></div>
        <div style={{width:650,height:5,background:'#34472a',transform:'rotate(-1deg)'}}/>
      </Paper>
      <div style={{position:'absolute',right:-30,top:52,width:155,height:45,background:'#8e9b6f90',transform:'rotate(42deg)',boxShadow:'1px 2px 2px #0003'}}/>
    </Interactive.Div>

    <Interactive.Div name="Estimated losses red accounting plane" style={{position:'absolute',left:170,top:940,width:790,height:580,opacity:loss,transform:`translate(${mix(1100,0,loss)+35*open}px, ${mix(180,0,loss)+25*open}px) rotate(${mix(-12,4,loss)}deg)`}}>
      <div style={{position:'absolute',inset:0,background:'#552d27',boxShadow:'2px 3px 0 #ad8270,5px 8px 0 #44241d,18px 35px 45px #000a',overflow:'hidden'}}>
        <Img src={asset('source/textures/Paper001_1K-JPG_Color.jpg')} style={{position:'absolute',inset:0,width:'100%',height:'100%',objectFit:'cover',mixBlendMode:'multiply',opacity:.6}}/>
        <div style={{position:'absolute',inset:0,background:'linear-gradient(125deg,#ffffff12,transparent 50%,#0005)',boxShadow:'inset 1px 1px 0 #d9baa655'}}/>
      </div>
      <div style={{position:'relative',padding:'43px 48px'}}>
        <div style={{fontSize:37,fontWeight:700,lineHeight:1.12,letterSpacing:2}}>ESTIMASI<br/>KERUGIAN</div>
        <div style={{fontFamily:'Impact',fontSize:214,whiteSpace:'nowrap',lineHeight:1.2,marginTop:26,color:'#f0d9bb',textShadow:'3px 5px 0 #281b16',opacity:phase(t,24.87,25.3)}}><span style={{fontSize:78}}>Rp</span>16<span style={{fontSize:105}}> T</span></div>
        <div style={{fontSize:24,marginTop:18,borderTop:'2px solid #e3c5aa80',paddingTop:22,letterSpacing:1}}>ESTIMASI, BUKAN KEUNTUNGAN</div>
      </div>
    </Interactive.Div>
  </AbsoluteFill>;
};


