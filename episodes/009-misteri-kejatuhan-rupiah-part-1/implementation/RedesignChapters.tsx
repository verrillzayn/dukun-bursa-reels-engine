import {Img} from 'remotion';
import {Cash,D,EXIT,file,mix,OUT,phase,Small,Stroke,Surface,TradePhoto,TRAVEL,useSeconds,View} from './RedesignArt';

export const NewAmerica=()=>{
  const t=useSeconds();const rise=phase(t,3.7,4.65,OUT);const target=phase(t,8.4,8.85,OUT);const growth=phase(t,11.65,12.3,TRAVEL);
  return <Surface>
    <Img src={file('source/elements/the-fed.png')} style={{position:'absolute',left:-100,top:570,width:1270,opacity:mix(.45,.12,rise),filter:`brightness(2.4) blur(${mix(0,6,rise)}px) drop-shadow(15px 40px 25px #000)`,scale:mix(1.16,1,phase(t,0,.8,OUT))}}/>
    <div style={{position:'absolute',left:50,top:265,width:980,textAlign:'center',fontFamily:'Georgia,serif',fontStyle:'italic',fontSize:95,color:D.quiet}}>Amerika.</div>
    <div style={{opacity:1-growth}}>
      <div style={{position:'absolute',left:240,top:710,width:270,height:mix(0,520,rise),background:D.green,transformOrigin:'bottom',translate:`0px ${520*(1-rise)}px`,boxShadow:'18px 20px 0 #48533D'}}/>
      <div style={{position:'absolute',left:70,top:420,width:940,textAlign:'center',fontSize:200,lineHeight:1,fontWeight:900,color:D.green,opacity:rise}}>3,8<span style={{fontSize:110}}>%</span></div>
      <Small style={{position:'absolute',left:190,top:1290}}>PCE TAHUNAN · YOY</Small>
      <div style={{position:'absolute',left:130,top:1230-520*2/3.8,width:800,borderTop:`4px dashed ${D.paper}`,opacity:target}}><div style={{textAlign:'right',fontSize:52,marginTop:24}}>Target 2%</div></div>
    </div>
    <div style={{position:'absolute',left:80,top:510,width:920,textAlign:'center',opacity:growth,translate:`0px ${mix(90,0,growth)}px`}}>
      <Small>PDB AS · ANNUALIZED</Small>
      <div style={{fontSize:103,color:D.quiet,marginTop:55,textDecoration:'line-through'}}>3,4%</div>
      <div style={{fontSize:250,fontWeight:900,color:D.green,lineHeight:1.15}}>4,3<span style={{fontSize:110}}>%</span></div>
      <div style={{fontSize:43}}>Melampaui estimasi awal</div>
    </div>
  </Surface>;
};

export const NewGap=()=>{
  const t=useSeconds();const rise=phase(t,3.3,4.15,TRAVEL);const zoom=phase(t,5.1,5.65,OUT);const exit=phase(t,10.1,10.76,EXIT);
  return <Surface>
    <Img src={file('source/elements/the-fed.png')} style={{position:'absolute',left:580,top:670,width:950,opacity:.35,rotate:'-6deg',filter:'brightness(2.1)'}}/>
    <View y={mix(960,880,zoom)} zoom={mix(1,1.08,zoom)}>
      <div style={{position:'absolute',left:80,top:310,width:920,textAlign:'center',fontSize:92,lineHeight:1.05,fontWeight:850}}>JARAK<br/><span style={{fontFamily:'Georgia,serif',fontWeight:400,fontStyle:'italic',color:D.green}}>menyempit.</span></div>
      <div style={{position:'absolute',left:160,top:650,width:760,borderBottom:`12px solid ${D.green}`,fontSize:108,fontWeight:850,color:D.green}}>BI <span style={{float:'right'}}>6%</span></div>
      <div style={{position:'absolute',left:160,top:mix(1090,860,rise),width:760,borderTop:`8px dashed ${D.paper}`,paddingTop:30,fontSize:53}}>AS <span style={{float:'right',fontSize:40}}>jika kembali naik</span></div>
      <div style={{position:'absolute',left:530,top:815,height:mix(255,25,rise),borderLeft:`5px solid ${D.red}`}}/>
    </View>
    <Cash x={mix(-550,800,exit)} y={mix(1300,500,exit)} width={1250} angle={-28} blur={3} opacity={.8*exit}/>
  </Surface>;
};

export const NewCorporate=()=>{
  const t=useSeconds();const detail=phase(t,2.7,3.3,TRAVEL);const reveal=phase(t,7.1,7.75,TRAVEL);
  return <Surface>
    <TradePhoto style={{left:mix(430,-90,reveal),top:240,width:1200,height:1300,rotate:'-8deg',opacity:mix(.12,.65,reveal)}}/>
    <div style={{position:'absolute',left:80,top:mix(430,340,detail),width:920,background:D.paper,padding:'46px 35px',boxSizing:'border-box',rotate:`${mix(5,-2,phase(t,0,.65,OUT))}deg`,boxShadow:'10px 20px 0 #49533C,25px 45px 40px #0008',opacity:1-reveal,scale:mix(.82,1,phase(t,0,.6,OUT))}}>
      <Small style={{color:'#405036',fontSize:26,marginBottom:36}}>ANTARA · 26 NOV 2026 · 13:48</Small>
      <Img src={file('source/articles/antara-heading.png')} style={{width:850}}/>
      <div style={{position:'relative',width:850,height:300,marginTop:55,overflow:'hidden',opacity:detail}}>
        <div style={{position:'absolute',top:45,left:0,height:58,width:mix(0,820,phase(t,3.5,4.2,OUT)),background:D.green}}/>
        <Img src={file('derived/redesign/corporate-need.png')} style={{position:'relative',width:850,mixBlendMode:'multiply'}}/>
        <div style={{position:'absolute',top:135,left:0,height:46,width:mix(0,850,phase(t,4.6,5.35,OUT)),background:D.green}}/>
        <Img src={file('derived/redesign/corporate-period.png')} style={{position:'absolute',left:0,top:125,width:850,mixBlendMode:'multiply'}}/>
      </div>
    </div>
    <div style={{opacity:reveal}}>
      <div style={{position:'absolute',left:100,top:390,fontSize:92,fontFamily:'Georgia,serif',fontStyle:'italic'}}>Jatuh tempo.</div>
      <div style={{position:'absolute',left:90,top:650,fontSize:75,fontWeight:850,opacity:phase(t,7.5,8,OUT)}}>IMPOR</div>
      <div style={{position:'absolute',left:90,top:870,fontSize:64,fontWeight:850,opacity:phase(t,9.3,9.8,OUT)}}>UTANG</div>
      <div style={{position:'absolute',left:90,top:1090,fontSize:58,fontWeight:850,opacity:phase(t,11.1,11.55,OUT)}}>KEWAJIBAN BISNIS</div>
      <Stroke d="M390 710 H850" progress={phase(t,7.6,8.5,OUT)}/>
      <Stroke d="M850 710 V1300" progress={phase(t,8.3,12,OUT)} width={7}/>
      <Stroke d="M370 930 H850" progress={phase(t,9.4,10.2,OUT)}/>
      <Stroke d="M750 1140 H850" progress={phase(t,11.2,12,OUT)}/>
      <div style={{position:'absolute',left:610,top:1310,fontSize:145,fontWeight:900,color:D.green}}>USD</div>
    </div>
  </Surface>;
};

export const NewMsci=()=>{
  const t=useSeconds();const split=phase(t,5.4,6.1,TRAVEL);const follow=phase(t,7.4,8.1,TRAVEL);
  return <Surface>
    {/* <Cash x={-250} y={1190} width={950} angle={20} blur={3} opacity={.22}/> */}
    <View x={mix(540,600,follow)} y={mix(840,980,split)} zoom={mix(1.15,1,split)}>
      <Img src={file('source/identity/msci-official-white.svg')} style={{position:'absolute',left:280,top:390,width:520,scale:mix(1.2,1,phase(t,0,.55,OUT))}}/>
      <div style={{position:'absolute',left:80,top:610,width:920,textAlign:'center',fontSize:56,color:D.red,opacity:phase(t,.5,1,OUT)}}>Jika terjadi downgrade</div>
      <Cash x={mix(300,400,phase(t,4.1,4.8,OUT))} y={800} width={440} angle={-9} opacity={1-phase(t,5.2,5.7,EXIT)}/>
      <div style={{position:'absolute',left:170,top:820,width:760,textAlign:'center',fontSize:65,opacity:split}}>HASIL PENJUALAN</div>
      <Stroke d="M540 950 L540 1020 L250 1020 L250 1160" progress={phase(t,6.2,6.75,OUT)} color={D.quiet}/>
      <Stroke d="M540 950 L540 1020 L840 1020 L840 1160" progress={phase(t,7.4,8.05,OUT)} width={8}/>
      <div style={{position:'absolute',left:90,top:1190,width:380,textAlign:'center',fontSize:65,color:D.quiet,opacity:phase(t,6.2,6.75,OUT)}}>TETAP IDR</div>
      <div style={{position:'absolute',left:650,top:1150,width:380,textAlign:'center',fontSize:155,fontWeight:900,color:D.green,opacity:phase(t,7.4,8.05,OUT)}}>USD</div>
    </View>
  </Surface>;
};

export const NewImbalance=()=>{
  const t=useSeconds();const press=phase(t,1.1,1.65,OUT);
  return <Surface>
    <Cash x={mix(250,180,press)} y={mix(950,1080,press)} width={720} angle={mix(-6,-19,press)}/>
    <div style={{position:'absolute',left:70,top:340,width:940,textAlign:'center',fontSize:190,fontWeight:900,color:D.green,scale:mix(.85,1,press)}}>USD</div>
    <div style={{position:'absolute',left:80,top:630,width:920,textAlign:'center',fontSize:47,opacity:phase(t,1.8,2.25,OUT)}}>PERMINTAAN <span style={{fontSize:95,color:D.green, top:-30, left:440, position:"absolute"}}>&gt;</span> <span style={{marginRight:100}}></span>PENAWARAN</div>
    <div style={{position:'absolute',left:70,top:840,width:940,textAlign:'center',fontFamily:'Georgia,serif',fontStyle:'italic',fontSize:90,color:D.red,opacity:phase(t,3.4,3.85,OUT)}}>Rupiah tertekan.</div>
  </Surface>;
};

export const NewExporters=()=>{
  const t=useSeconds();const fork=phase(t,7.7,8.4,TRAVEL);
  return <Surface>
    <TradePhoto style={{left:-140,top:190,width:1400,height:1120,rotate:'-5deg',opacity:mix(.9,.3,fork),scale:mix(1.08,1,phase(t,0,.8,OUT))}}/>
    <div style={{position:'absolute',left:90,top:420,width:900,textAlign:'center',opacity:1-fork}}>
      <Small>SURPLUS PERDAGANGAN BARANG</Small>
      <div style={{fontSize:160,fontWeight:900,color:D.green,marginTop:80}}>EKSPOR</div>
      <div style={{fontSize:120,opacity:phase(t,3.4,3.85,OUT)}}>&gt;</div>
      <div style={{fontSize:150,fontWeight:850,opacity:phase(t,4.5,4.95,OUT)}}>IMPOR</div>
    </div>
    <div style={{position:'absolute',left:110,top:mix(1130,470,fork),width:860,textAlign:'center'}}><Small>PENERIMAAN EKSPORTIR</Small><div style={{fontSize:190,fontWeight:900,color:D.green}}>USD</div></div>
    <div style={{opacity:fork}}>
      <Stroke d="M540 730 C400 800 240 880 240 1070" progress={phase(t,9.2,9.8,OUT)} color={D.quiet}/>
      <Stroke d="M540 730 C700 800 830 880 830 1070" progress={phase(t,11,11.65,OUT)}/>
      <div style={{position:'absolute',left:65,top:1110,width:390,textAlign:'center',fontSize:45,color:D.quiet}}>Simpan / gunakan<br/><span style={{fontSize:105}}>USD</span></div>
      <div style={{position:'absolute',left:570,top:1110,width:450,textAlign:'center',fontSize:45,opacity:phase(t,11,11.65,OUT)}}>Tukar menjadi<br/><span style={{fontSize:85,color:D.green,fontWeight:850}}>RUPIAH</span></div>
    </div>
  </Surface>;
};

export const NewWangsit=()=>{
  const t=useSeconds();const risk=phase(t,5.2,5.85,OUT);
  return <Surface>
    <div style={{position:'absolute',left:-110,top:270,fontFamily:'Georgia,serif',fontStyle:'italic',fontSize:235,color:'#4E6042',opacity:.28,rotate:'-9deg'}}>Wangsit</div>
    <div style={{position:'absolute',left:75,top:510,width:930,textAlign:'center',fontSize:110,fontWeight:850,color:D.green}}>IMBAL HASIL</div>
    <div style={{position:'absolute',left:160,top:690,fontSize:210,fontWeight:900,color:D.green,opacity:1-risk}}>+8%</div>
    <Small style={{position:'absolute',left:170,top:930,fontSize:28,opacity:1-risk}}>SIMULASI SEBELUMNYA</Small>
    <div style={{position:'absolute',left:350,top:740,fontSize:135,fontWeight:850,color:D.red,opacity:risk,rotate:`${mix(7,0,risk)}deg`}}>RISIKO</div>
    <Img src={file('source/brand/mascot-pointing.png')} style={{position:'absolute',left:-90,top:mix(1190,980,phase(t,0,.8,OUT)),width:700,filter:'drop-shadow(20px 35px 25px #0008)'}}/>
    <div style={{position:'absolute',left:530,top:1080,width:460,fontFamily:'Georgia,serif',fontStyle:'italic',fontSize:63,lineHeight:1.1,opacity:phase(t,9.5,10.05,OUT)}}>Daya tarik<br/><span style={{color:D.green}}>bisa memudar.</span></div>
    <Small style={{position:'absolute',left:510,top:1380,width:470,fontSize:28,letterSpacing:0,opacity:risk}}>Return harus sepadan<br/>dengan risiko.</Small>
  </Surface>;
};

export const NewClosing=()=>{
  const t=useSeconds();const question=phase(t,3.7,4.3,OUT);const end=phase(t,8,8.65,TRAVEL);
  return <Surface>
    <div style={{position:'absolute',left:20,top:400,fontSize:850,fontWeight:900,lineHeight:1,color:'#35482C',opacity:.4,rotate:'-10deg'}}>BI</div>
    <Cash x={mix(-180,-650,end)} y={1150} width={900} angle={22} opacity={.35}/>
    <div style={{position:'absolute',left:80,top:460,width:920,textAlign:'center',opacity:1-end}}>
      <Small style={{color:D.green}}>MISTERI KEJATUHAN RUPIAH · PART 2</Small>
      <div style={{fontFamily:'Georgia,serif',fontSize:125,fontWeight:700,lineHeight:1.03,marginTop:80,scale:mix(.84,1,phase(t,0,.6,OUT))}}>Senjata<br/>pertahanan BI</div>
      <div style={{fontSize:57,lineHeight:1.2,marginTop:140,opacity:question}}>Kenapa bunga nggak bisa<br/>terus dinaikkan?</div>
    </div>
    <Img src={file('source/brand/logo-dukun-bursa-white.png')} style={{position:'absolute',left:330,top:730,width:420,opacity:end,scale:mix(.7,1,end)}}/>
  </Surface>;
};
