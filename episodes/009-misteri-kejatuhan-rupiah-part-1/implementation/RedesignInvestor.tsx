import {Img, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {Cash,D,EXIT,file,LINEAR,mix,OUT,phase,Small,Stroke,Surface,TRAVEL,useSeconds,View} from './RedesignArt';

export const NewOpening=()=>{
  const t=useSeconds();const frame=useCurrentFrame();const {fps}=useVideoConfig();
  const land=spring({frame,fps,config:{damping:16,stiffness:170,mass:.75}});
  const paper=phase(t,3.55,4.05,OUT);const data=phase(t,7.1,7.65,TRAVEL);
  return <Surface>
    <div style={{position:'absolute',left:100,top:0,width:900,textAlign:'center',fontFamily:'Georgia,serif',fontSize:380,color:'#53654A',opacity:.03,rotate:'-12deg'}}>Rupiah</div>
    <Cash x={-280} y={mix(1250,1050,land)} width={940} angle={24} blur={2} opacity={.45}/>
    <div style={{position:'absolute',left:110,top:410,width:860,textAlign:'center',opacity:1-paper,scale:mix(.7,1,land),rotate:`${mix(-8,0,land)}deg`}}>
      <Small style={{fontSize: 42, fontWeight: 600}}>BI-RATE</Small><div style={{fontSize:410,fontWeight:900,letterSpacing:-25,lineHeight:1,color:D.green}}>6<span style={{fontSize:185,letterSpacing:-10}}>%</span></div>
    </div>
    <div style={{position:'absolute',left:90,top:490,width:900,padding:'44px 36px',boxSizing:'border-box',background:D.paper,boxShadow:'12px 22px 0 #495044,22px 50px 45px #0009',rotate:`${mix(11,-3,paper)}deg`,scale:mix(1.22,1,paper),opacity:paper*(1-data)}}>
      <Small style={{fontSize:27,color:'#3D4A37',marginBottom:35}}>BLOOMBERG TECHNOZ · 26 NOV 2026</Small>
      <div style={{position:'relative',background:'#fff'}}>
        <div style={{position:'absolute',left:-10,top:62,width:mix(0,215,phase(t,4.9,5.35,OUT)),height:47,background:D.green}}/>
        <Img src={file('source/articles/technoz-heading-clean.png')} style={{position:'relative',width:828,mixBlendMode:'multiply'}}/>
      </div>
    </div>
    <div style={{position:'absolute',left:70,top:480,width:940,textAlign:'center',opacity:data,translate:`0px ${mix(100,0,data)}px`,filter:`blur(${mix(12,0,data)}px)`}}>
      <Small>JISDOR · 26 NOVEMBER 2026</Small>
      <div style={{fontSize:155,fontWeight:900,letterSpacing:-7,marginTop:45}}>Rp18.390</div>
      <Small style={{fontSize:35,letterSpacing:0}}>per dolar AS</Small>
      <div style={{fontFamily:'Georgia,serif',fontStyle:'italic',fontSize:76,color:D.red,marginTop:120,opacity:phase(t,10.5,10.95,OUT)}}>Tetap tertekan.</div>
    </div>
    <Cash x={mix(890,190,phase(t,6.85,7.5,EXIT))} y={mix(1400,1180,phase(t,6.85,7.5,EXIT))} width={1000} angle={-18} opacity={.9} blur={3}/>
  </Surface>;
};

export const NewPressures=()=>{
  const t=useSeconds();const reveal=phase(t,4.5,5.2,TRAVEL);
  return <Surface>
    <View x={540} y={mix(880,960,reveal)} zoom={mix(1.12,1,reveal)}>
      <Img src={file('source/elements/the-fed.png')} style={{position:'absolute',left:-160,top:520,width:800,filter:'brightness(100) drop-shadow(12px 30px 25px #000)',opacity:mix(.12,.65,reveal),rotate:'-8deg',translate:`${mix(-150,0,reveal)}px -170px`}}/>
      <TradeOrigins reveal={reveal}/>
      <div style={{position:'absolute',left:80,top:350,width:920,textAlign:'center',fontSize:118,fontWeight:850,lineHeight:.98,opacity:1-reveal}}>KENAPA<br/><span style={{fontFamily:'Georgia,serif',fontWeight:400,fontStyle:'italic',color:D.green}}>berbeda?</span></div>
      <div style={{position:'absolute',left:60,top:300,width:960,textAlign:'center',opacity:reveal}}><Small>TEKANAN DARI</Small><div style={{fontSize:156,fontWeight:900,lineHeight:1}}>DUA ARAH</div></div>
      <Small style={{position:'absolute',left:180,top:920,opacity:reveal,fontWeight:600,color:D.green}}>AMERIKA</Small>
      <Small style={{position:'absolute',left:720,top:920,opacity:reveal,fontWeight:600,color:D.green}}>DOMESTIK</Small>
      <Stroke d="M265 1000 C265 1110 400 1120 460 1190" progress={phase(t,4.8,5.6,OUT)} style={{opacity:phase(t,4,5,OUT)}}/>
      <Stroke d="M805 1000 C805 1110 680 1120 620 1190" progress={phase(t,5.7,6.45,OUT)} style={{opacity:phase(t,4,5,OUT)}}/>
      <div style={{position:'absolute',left:180,top:1180,width:720,textAlign:'center',fontSize:215,fontWeight:900,color:D.green,scale:mix(.9,1,phase(t,5.7,6.8,OUT))}}>USD</div>
    </View>
  </Surface>;
};

const TradeOrigins=({reveal}:{reveal:number})=><>
  <Img src={file('source/elements/container-loading.jpg')} style={{position:'absolute',left:650,top:600,width:670,height:650,objectFit:'cover',clipPath:'polygon(5% 0,100% 8%,100% 100%,0 87%)',filter:'saturate(.2) brightness(.4)',opacity:reveal,rotate:'9deg'}}/>
  <Cash x={640} y={1050} width={600} angle={-18} opacity={.35*reveal} blur={1}/>
</>;

export const NewInvestor=()=>{
  const t=useSeconds();const sim=phase(t,12.8,13.35,OUT);
  const convert=phase(t,16.6,17.3,TRAVEL);const growth=phase(t,20.7,23.3,LINEAR);
  const travel=phase(t,28,28.8,TRAVEL);const depart=1-phase(t,23.5,24,EXIT);
  const erosion=phase(t,31.7,33.9,OUT);const dollarReturn=mix(8,(1944000/18500/100-1)*100,erosion);
  const tail=phase(t,39.8,41,EXIT);
  return <Surface>
    <View x={mix(540,1540,travel)} y={960} zoom={mix(1,.96,travel)}>
      <div style={{position:'absolute',left:70,top:350,width:940,textAlign:'center',opacity:1-sim}}>
        <div style={{fontSize:155,fontWeight:900,lineHeight:.92,color:D.green,scale:mix(.84,1,phase(t,0,.6,OUT))*mix(1,1.12,phase(t,3.1,3.65,OUT)),opacity:1-.75*phase(t,8.9,9.6,OUT),translate:`${mix(0,-90,phase(t,5.8,6.4,TRAVEL))}px ${mix(0,-80,phase(t,8.9,9.6,OUT))}px`}}>IMBAL<br/>HASIL</div>
        <Cash x={-180} y={580} width={930} angle={-18} opacity={interpolate(t,[8.8,9.3],[1,0.1],{easing:OUT,extrapolateLeft:'clamp',extrapolateRight:'clamp'})} style={{translate:`${mix(-110,0,phase(t,1.2,1.85,OUT))}px 0px`}} />
        <div style={{position:'absolute',left:360,top:570,width:600,fontSize:145,lineHeight:.95,fontWeight:850,color:D.paper,opacity:phase(t,8.9,9.6,OUT),rotate:'6deg'}}>RISIKO<br/><span style={{fontFamily:'Georgia,serif',fontStyle:'italic',color:D.red,fontWeight:400}}>kurs.</span></div>
      </div>
      <div style={{position:'absolute',left:90,top:400,width:900,textAlign:'center',opacity:sim*depart}}>
        <Small>MODAL INVESTOR · 1 TAHUN</Small>
        <div style={{position:'relative',height:350,marginTop:80}}>
          <div style={{position:'absolute',width:900,fontSize:240,fontWeight:900,color:D.green,opacity:1-convert,scale:mix(1,.8,convert),left:-60}}>US$100</div>
          <div style={{position:'absolute',width:900,fontSize:126,fontWeight:850,top:70,opacity:convert,filter:`blur(${mix(15,0,convert)}px)`}}>Rp{Math.round(1800000+144000*growth).toLocaleString('id-ID')}</div>
        </div>
        <div style={{fontSize:43,color:D.quiet,opacity:convert}}>Kurs masuk Rp18.000 / USD</div>
        <div style={{fontSize:168,fontWeight:850,color:D.green,marginTop:55,opacity:phase(t,20.6,21.1,OUT)}}>+8<span style={{fontSize:80}}>%</span></div>
        <div style={{fontSize:37,color:D.quiet,opacity:growth}}>Rp144.000 keuntungan investasi</div>
      </div>
      <Cash x={mix(480,780,growth)} y={mix(1060,1120,growth)} width={580} angle={mix(20,-8,convert)} opacity={sim*convert*depart*(1-.92*growth)}/>
      <div style={{position:'absolute',left:130,top:1350,width:820,textAlign:'center',fontSize:42,color:D.red,opacity:phase(t,23.5,24,OUT)*depart}}>Kurs melemah ke Rp18.500/USD</div>
      <div style={{opacity:phase(t,28,28.3,OUT)*(1-phase(t,28.75,29.15,EXIT))}}>
        <Stroke d="M650 1050 C950 1250 1400 1250 1540 1050" progress={travel}/>
        <Cash x={mix(360,1680,travel)} y={mix(1100,800,travel)-Math.sin(travel*Math.PI)*120} width={580} angle={mix(-8,15,travel)} blur={Math.sin(travel*Math.PI)*3}/>
      </div>
      <div style={{position:'absolute',left:1090,top:350,width:900,textAlign:'center',opacity:phase(t,28.8,29.2,OUT)*(1-tail)}}>
        <Small>KEMBALI KE DOLAR</Small>
        <div style={{fontSize:144,fontWeight:900,letterSpacing:-5,marginTop:65}}>US$105,08</div>
        <Small style={{fontSize:35,letterSpacing:0,marginTop:15}}>Rp1.944.000 ÷ Rp18.500/USD</Small>
        <Small style={{fontSize:28,marginTop:90}}>{erosion<.5?'8% DALAM RUPIAH':'RETURN DALAM DOLAR'}</Small>
        <div style={{marginTop:12,fontSize:220,fontWeight:900,color:D.green,lineHeight:1}}>+{dollarReturn.toLocaleString('id-ID',{minimumFractionDigits:2,maximumFractionDigits:2})}<span style={{fontSize:90}}>%</span></div>
        <div style={{position:'relative',width:740,height:20,margin:'40px auto',background:'#303C29'}}><div style={{height:20,width:740*dollarReturn/8,background:D.green}}/></div>
        <div style={{fontFamily:'Georgia,serif',fontStyle:'italic',fontSize:65,opacity:erosion}}>Tetap untung.<br/><span style={{color:D.quiet,fontSize:48}}>Sebagiannya tergerus kurs.</span></div>
      </div>
      <Cash x={mix(2130,1000,phase(t,39.6,41,EXIT))} y={1120} width={1100} angle={-22} blur={4} opacity={.8*tail}/>
    </View>
    <div style={{position:'absolute',left:90,top:650,width:900,textAlign:'center',opacity:phase(t,23.7,24,OUT)*(1-phase(t,28,28.4,EXIT))}}><Small>KONVERSI KEMBALI</Small><div style={{fontSize:125,fontWeight:850,color:D.red}}>Rp18.500</div><Small>/ USD</Small></div>
  </Surface>;
};
