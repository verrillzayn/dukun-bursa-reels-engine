import {AbsoluteFill, Img, Interactive, Easing} from 'remotion';
import {C, asset, useTime, phase, mix, Paper, TRAVEL} from '../shared/Art';

export const T08 = () => {
  const t = useTime();
  const rebuild = phase(t, 1.8, 3.5);
  const reform = phase(t, 5.9, 7.1);
  const greenDay = phase(t, 8.25, 9.35, Easing.bezier(.22, 1.3, .5, 1));
  const crisis = phase(t, 10.4, 11.6);
  const turn = phase(t, 12.95, 13.75, TRAVEL);
  const inspect = phase(t, 16.5, 17.15);
  const msci = phase(t, 18.45, 19.5, Easing.bezier(.2, .7, .3, 1));
  const flow = phase(t, 21.15, 22.35, TRAVEL);
  const rupiah = phase(t, 23.35, 24.45);
  const end = phase(t, 24.7, 25.05);

  return <AbsoluteFill style={{color:C.paper, fontFamily:'Arial', overflow:'hidden'}}>
    <div style={{position:'absolute',inset:0,opacity:1-turn,translate:`${-turn*1100}px 0px`}}>
      {/* The shared paper/character world pulls back from an oversized crop. */}
      <div style={{position:'absolute',inset:0,transformOrigin:'680px 790px',transform:`translate(${mix(-70,0,rebuild)}px, ${mix(30,-25,rebuild)}px) scale(${mix(1.28,1,rebuild)})`}}>
        <div style={{position:'absolute',left:-70,top:320,width:1130,height:190,borderTop:`2px solid ${C.muted}`,borderBottom:`1px solid ${C.muted}`,rotate:'-5deg',opacity:.35}}/>
        <Paper style={{left:-60,top:330,width:790,height:175,rotate:'-6deg',padding:'8px 60px'}}>
          <Interactive.Div name="Wangsit heading" style={{fontFamily:'Georgia',fontSize:142,lineHeight:1,letterSpacing:-8,color:C.ink,translate:`0px ${mix(25,0,phase(t,0,.4))}px`}}>WANGSIT</Interactive.Div>
        </Paper>
        <div style={{position:'absolute',left:90,top:565,width:900,opacity:phase(t,1.6,2.1),transform:`translateY(${mix(95,0,rebuild)}px) scale(${mix(1,.8,reform)})`,transformOrigin:'left top'}}>
          <Interactive.Div name="Rebuilding confidence" style={{fontFamily:'Impact',fontSize:112,lineHeight:.94,letterSpacing:1,textShadow:'3px 4px 0 #101710'}}>
            MEMBANGUN<br/><span style={{fontFamily:'Georgia',fontStyle:'italic',fontSize:107,fontWeight:400}}>KEMBALI</span><br/><span style={{display:'inline-block',background:C.green,color:C.ink,fontSize:103,padding:'8px 16px 13px',marginLeft:-14,rotate:'-2deg'}}>KEPERCAYAAN</span>
          </Interactive.Div>
        </div>
        <div style={{position:'absolute',left:mix(300,495,reform),top:mix(840,795,reform),width:mix(840,650,reform),transform:`translateY(${mix(90,0,phase(t,0,.65))}px) rotate(${mix(-5,0,rebuild)}deg)`}}>
          <Img name="Original pointing mascot" src={asset('source/brand/mascot-pointing.png')} style={{width:'100%',height:'auto',filter:'drop-shadow(14px 18px 4px #0006)'}}/>
        </div>
        <div style={{position:'absolute',left:mix(-800,75,phase(t,4.65,5.15,TRAVEL)),top:mix(1120,1025,reform),rotate:`${mix(-9,-4,reform)}deg`,transformOrigin:'left top'}}>
          <Paper style={{width:590,padding:'27px 32px 35px'}}>
            <div style={{fontSize:20,letterSpacing:5,marginBottom:18,borderBottom:`1px solid ${C.ink}`,paddingBottom:12}}>ARSIP KASUS</div>
            <div style={{fontFamily:'Impact',fontSize:57,lineHeight:1}}>1 PENANGKAPAN</div>
            <div style={{height:4,background:C.ink,marginTop:22,width:490,transform:`scaleX(${reform})`,transformOrigin:'left'}}/>
          </Paper>
        </div>
        <Interactive.Div name="Reform continues" style={{position:'absolute',left:88,top:1240,fontFamily:'Impact',fontSize:91,lineHeight:.98,opacity:reform,translate:`${mix(-70,0,reform)}px 0px`,rotate:'-2deg'}}>BUKAN AKHIR<br/><span style={{color:C.green,fontSize:110}}>REFORMASI</span></Interactive.Div>
        <Interactive.Div name="One green day" style={{position:'absolute',left:560,top:1125,background:C.green,color:C.ink,padding:'24px 27px',borderBottom:`7px solid ${C.olive}`,fontFamily:'Impact',fontSize:59,rotate:`${mix(18,7,greenDay)}deg`,scale:mix(.65,1,greenDay),opacity:greenDay}}>1 HARI HIJAU</Interactive.Div>
        <div style={{position:'absolute',left:80,top:1490,opacity:crisis,translate:`0px ${mix(70,0,crisis)}px`,rotate:'1deg'}}>
          <Paper style={{width:890,padding:'23px 28px 28px',fontFamily:'Georgia',fontSize:43,lineHeight:1.12}}>
            <Interactive.Div name="Confidence crisis remains">Belum membuktikan<br/><span style={{fontWeight:700}}>akhir krisis kepercayaan.</span></Interactive.Div>
            <div style={{position:'absolute',left:0,bottom:-7,height:8,width:645,background:C.olive,transform:`scaleX(${phase(t,10.8,11.6)})`,transformOrigin:'left'}}/>
          </Paper>
        </div>
      </div>
    </div>

    <div style={{position:'absolute',inset:0,opacity:turn*(1-end),translate:`${mix(1080,0,turn)}px 0px`}}>
      <Interactive.Div name="Euphoria recedes" style={{position:'absolute',left:90,top:345,fontFamily:'Georgia',fontSize:68,lineHeight:1.05,opacity:mix(1,.25,inspect),scale:mix(1,.72,inspect),transformOrigin:'left top'}}>Sebelum euforia…<br/><span style={{fontSize:110,color:C.green}}>WINDOW<br/>DRESSING</span><br/><span style={{fontFamily:'Arial',fontSize:33,letterSpacing:9}}>DESEMBER</span></Interactive.Div>
      <Interactive.Div name="Look first" style={{position:'absolute',left:90,top:mix(890,680,inspect),fontFamily:'Impact',fontSize:128,lineHeight:.95,color:C.paper,opacity:phase(t,16.5,16.9),scale:mix(1,.66,msci),transformOrigin:'left top'}}>LIHAT DULU.</Interactive.Div>
      <div style={{position:'absolute',left:95,top:850,translate:`0px ${mix(90,0,msci)}px`,opacity:msci,scale:mix(1,.76,flow),transformOrigin:'left top'}}>
        <Img name="MSCI recurring identity" src={asset('source/identity/msci-official-white.svg')} style={{width:385,height:'auto'}}/>
        <Interactive.Div name="MSCI absorption question" style={{marginTop:32,fontSize:46,lineHeight:1.15,fontWeight:700}}>Menyerap<br/><span style={{color:C.green}}>tekanan jual</span></Interactive.Div>
        <div style={{width:630,height:5,background:C.muted,marginTop:28,scale:`${msci} 1`,transformOrigin:'left'}}/>
      </div>
      <Interactive.Div name="Foreign flow continuity" style={{position:'absolute',left:mix(1000,440,flow),top:1130,opacity:flow,scale:mix(1,.85,rupiah),transformOrigin:'right top'}}>
        <div style={{display:'flex',alignItems:'center',gap:25}}><div style={{color:C.green,fontSize:115,lineHeight:1}}>→</div><Img src={asset('source/elements/icons8-stack-of-money.svg')} style={{width:135,height:135}}/></div>
        <div style={{fontSize:42,fontWeight:700,lineHeight:1.1}}>Mempertahankan<br/><span style={{color:C.green}}>aliran modal asing</span></div>
      </Interactive.Div>
      <Interactive.Div name="Stable rupiah focus" style={{position:'absolute',left:90,top:1335,opacity:rupiah,translate:`0px ${mix(95,0,rupiah)}px`,rotate:`${mix(-5,0,rupiah)}deg`}}>
        <Img src={asset('source/currency/Rupiah_100000.png')} style={{width:440,height:'auto',boxShadow:'10px 18px 30px #0008'}}/>
        <div style={{position:'absolute',left:475,top:55,width:400,fontSize:44,fontWeight:700,lineHeight:1.1}}>Menstabilkan<br/><span style={{color:C.green}}>rupiah</span></div>
      </Interactive.Div>
    </div>
    <Interactive.Div name="Educational closing" style={{position:'absolute',left:100,top:650,width:880,textAlign:'center',opacity:end,scale:mix(.94,1,end)}}>
      <Img name="Closing original logo" src={asset('source/brand/logo-dukun-bursa-white.png')} style={{width:620,height:'auto'}}/>
      <div style={{height:2,width:540,background:C.green,margin:'65px auto 48px'}}/>
      <div style={{fontSize:42,lineHeight:1.35,color:C.paper}}>Konten edukasi.<br/>Bukan rekomendasi transaksi.</div>
    </Interactive.Div>
  </AbsoluteFill>;
};
