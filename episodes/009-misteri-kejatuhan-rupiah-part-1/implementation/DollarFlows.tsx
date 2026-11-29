import {AbsoluteFill, Img, Interactive} from 'remotion';
import {asset, C, Cargo, CargoCredit, Label, Money, move, Note, Path, useTime} from './Design';

export const Corporate = () => {
  const t=useTime();const paper=1-move(t,7.2,8.2);const flows=move(t,7,8.2);
  return <AbsoluteFill style={{opacity:move(t,0,0.6)*(1-move(t,13.7,14.4))}}>
    <Cargo style={{left:420,top:240,width:660,height:1150,opacity:flows*0.6,translate:`0px ${move(t,7,13.5,60,0)}px`}}/>
    <div style={{position:'absolute',left:75,top:420,width:930,padding:35,boxSizing:'border-box',background:C.paper,boxShadow:'0 35px 60px #0009',opacity:paper,translate:`0px ${move(t,0,1,80,0)}px`}}>
      <Label style={{color:'#46513E',fontSize:25,marginBottom:30}}>ANTARA · 26 NOVEMBER 2026 · 13:48</Label>
      <Img src={asset('source/articles/antara-heading.png')} style={{width:860}}/>
      <div style={{position:'relative',width:860,height:80,marginTop:50,background:'#fff'}}>
        <svg viewBox="0 0 730 68" style={{position:'absolute',width:860,height:80}}>
          <path d="M468 11 L727 12 L724 30 L466 29 Z" fill={C.green} opacity={0.7} style={{clipPath:`inset(0 ${100-move(t,3.5,4.6)*100}% 0 0)`}}/>
          <path d="M0 39 L421 38 L419 56 L1 57 Z" fill={C.green} opacity={0.7} style={{clipPath:`inset(0 ${100-move(t,4.6,6.8)*100}% 0 0)`}}/>
        </svg>
        <Img src={asset('derived/antara-corporate-excerpt.png')} style={{position:'relative',width:860,mixBlendMode:'multiply'}}/>
      </div>
    </div>
    <div style={{opacity:flows}}>
      <Label style={{position:'absolute',left:90,top:320}}>KEWAJIBAN KORPORASI · AKHIR BULAN</Label>
      <Path d="M430 610 C670 610 720 720 720 1080" t={t} start={7.5} end={8.8}/>
      <Path d="M490 810 C610 810 660 900 660 1080" t={t} start={9.3} end={10.6}/>
      <Path d="M440 1010 C540 1010 580 1020 580 1080" t={t} start={11.1} end={12.7}/>
      <div style={{position:'absolute',left:90,top:560,fontSize:48,opacity:move(t,7.5,8.6)}}>IMPOR</div>
      <div style={{position:'absolute',left:90,top:760,fontSize:42,opacity:move(t,9.3,10.6)}}>UTANG LUAR NEGERI</div>
      <div style={{position:'absolute',left:90,top:960,fontSize:42,opacity:move(t,11.1,12.7)}}>KEWAJIBAN BISNIS</div>
      <div style={{position:'absolute',left:460,top:1130,fontSize:145,fontWeight:800,color:C.green}}>USD</div>
    </div>
    <div style={{opacity:flows}}><CargoCredit/></div>
  </AbsoluteFill>;
};

export const Msci = () => {
  const t=useTime();
  return <AbsoluteFill style={{opacity:move(t,0,0.65),translate:`0px ${move(t,0,0.8,40,0)}px`}}>
    <Money style={{left:720,top:620,scale:1.1,rotate:'12deg',opacity:0.14,translate:`0px ${move(t,0,8,45,0)}px`}}/>
    <Img src={asset('source/identity/msci-official-white.svg')} style={{position:'absolute',left:90,top:320,width:350}}/>
    <div style={{position:'absolute',left:90,top:510,fontSize:52,color:C.red,opacity:move(t,0.5,1.8)}}>Jika terjadi downgrade</div>
    <Money style={{left:70,top:680,scale:0.55,transformOrigin:'left top',opacity:1-move(t,5.5,7.2),translate:`${move(t,4.3,6.4,0,260)}px 0px`}}/>
    <div style={{position:'absolute',left:390,top:735,fontSize:55,opacity:move(t,4.3,6.2)}}>Hasil penjualan</div>
    <Path d="M650 850 L650 960 L300 960 L300 1080" t={t} start={6.2} end={7.5} color={C.muted}/>
    <Path d="M650 850 L650 960 L800 960 L800 1080" t={t} start={7.4} end={9.2}/>
    <div style={{position:'absolute',left:90,top:1130,width:420,fontSize:44,color:C.muted,opacity:move(t,6.2,7.5)}}>TETAP IDR</div>
    <div style={{position:'absolute',left:650,top:1100,width:350,fontSize:90,fontWeight:800,color:C.green,opacity:move(t,7.4,9.2)}}>USD</div>
    <Note>Potensi penjualan bersifat kondisional.<br/>Net sell menjadi permintaan dolar jika hasilnya dikonversi.</Note>
  </AbsoluteFill>;
};

export const Imbalance = () => {
  const t=useTime();
  return <AbsoluteFill>
    <Label style={{position:'absolute',left:90,top:330}}>PASAR VALUTA ASING · SKEMA KUALITATIF</Label>
    <div style={{position:'absolute',left:90,top:600,width:420}}>
      <div style={{fontSize:41}}>PERMINTAAN USD</div>
      <div style={{marginTop:30,height:move(t,0.6,2.5,110,400),width:240,background:C.green}}/>
    </div>
    <div style={{position:'absolute',left:610,top:600,width:380}}>
      <div style={{fontSize:41,color:C.muted}}>PENAWARAN</div>
      <div style={{marginTop:30,height:170,width:240,background:'#6E7867',opacity:move(t,2.1,3.2)}}/>
    </div>
    <div style={{position:'absolute',left:90,top:1200,fontSize:66,color:C.red,fontWeight:800,opacity:move(t,3.8,4.8),translate:`0px ${move(t,3.8,5.2,-35,0)}px`}}>RUPIAH TERTEKAN</div>
    <Note>Tinggi bidang menunjukkan hubungan, bukan volume terukur.</Note>
  </AbsoluteFill>;
};

export const Exporters = () => {
  const t=useTime();const branch=move(t,7.8,9.6);
  return <AbsoluteFill>
    <Cargo style={{left:0,top:210,width:1080,height:740,opacity:0.65,translate:`${move(t,0,8,-45,0)}px 0px`}}/>
    <div style={{position:'absolute',left:90,top:350,opacity:1-move(t,7.8,8.8)}}>
      <Label>SURPLUS PERDAGANGAN BARANG</Label>
      <div style={{fontSize:85,fontWeight:800,marginTop:50}}><span style={{color:C.green}}>EKSPOR</span></div>
      <div style={{fontSize:90,margin:'20px 0',color:C.green,opacity:move(t,3.5,4.5)}}>&gt;</div>
      <div style={{fontSize:85,fontWeight:800,color:C.muted,opacity:move(t,4.5,5.4)}}>IMPOR</div>
    </div>
    <Interactive.Div name="Exporter dollar receipts" style={{position:'absolute',left:90,top:move(t,7.8,9.6,1000,520)}}>
      <Label>PENERIMAAN EKSPORTIR</Label><div style={{fontSize:130,fontWeight:800,color:C.green}}>USD</div>
    </Interactive.Div>
    <div style={{opacity:branch}}>
      <Path d="M310 760 L310 860 L280 860 L280 1010" t={t} start={9.5} end={10.7} color={C.muted}/>
      <Path d="M310 760 L310 860 L780 860 L780 1010" t={t} start={11} end={12.7}/>
      <div style={{position:'absolute',left:90,top:1060,width:410,fontSize:43,color:C.muted,lineHeight:1.25}}>Simpan / gunakan<br/><span style={{fontSize:72}}>USD</span></div>
      <div style={{position:'absolute',left:620,top:1060,width:390,fontSize:43,lineHeight:1.25,opacity:move(t,11,12.7)}}>Tukar menjadi<br/><span style={{fontSize:72,color:C.green}}>RUPIAH</span></div>
    </div>
    <Note style={{top:1395,opacity:move(t,6,7.4)}}>Dolar diterima belum tentu ditawarkan untuk ditukar.</Note>
    <CargoCredit/>
  </AbsoluteFill>;
};

export const Wangsit = () => {
  const t=useTime();const risk=move(t,5.2,9.3);
  return <AbsoluteFill>
    <Img src={asset('source/brand/mascot-pointing.png')} style={{position:'absolute',left:move(t,0,1.6,-130,0),top:880,width:460,filter:'drop-shadow(20px 35px 20px #0009)'}}/>
    <Label style={{position:'absolute',left:90,top:290,color:C.green}}>WANGSIT</Label>
    <Interactive.Div name="Return and currency risk" style={{position:'absolute',left:90,top:440,width:900}}>
      <div style={{fontSize:71,fontWeight:800,color:C.green}}>IMBAL HASIL</div>
      <div style={{width:820,height:32,background:'#333A2D',marginTop:32}}><div style={{width:820*(1-0.365*risk),height:32,background:C.green}}/></div>
      <div style={{fontSize:35,color:C.muted,marginTop:25}}>8% → 5,08% dalam simulasi tadi</div>
      <div style={{fontSize:95,fontWeight:800,color:C.red,marginTop:65,opacity:move(t,5.2,6.6)}}>RISIKO</div>
      <div style={{fontSize:38,width:640,marginTop:20,color:C.muted,opacity:move(t,6.6,8.2)}}>Imbal hasil harus sepadan<br/>dengan risiko yang ditanggung.</div>
    </Interactive.Div>
    <div style={{position:'absolute',left:450,top:1200,width:550,fontSize:47,lineHeight:1.2,opacity:move(t,10.3,11.8),color:C.green}}>Daya tarik<br/>bisa memudar.</div>
  </AbsoluteFill>;
};

export const Closing = () => {
  const t=useTime();
  return <AbsoluteFill>
    <Money style={{left:650,top:1150,opacity:0.16*(1-move(t,3,6)),rotate:'12deg'}}/>
    <Label style={{position:'absolute',left:90,top:340,color:C.green}}>MISTERI KEJATUHAN RUPIAH · PART 2</Label>
    <div style={{position:'absolute',left:90,top:530,width:900,fontSize:87,fontWeight:800,lineHeight:1.13,translate:`0px ${move(t,0,2.8,70,0)}px`}}>Senjata<br/>pertahanan BI</div>
    <div style={{position:'absolute',left:90,top:900,width:870,fontSize:54,lineHeight:1.25,opacity:move(t,3.8,6.5)}}>Kenapa suku bunga<br/>nggak bisa terus dinaikkan?</div>
    <div style={{position:'absolute',left:90,top:1240,width:move(t,6.5,8.2,0,890),height:8,background:C.green}}/>
    <Label style={{position:'absolute',left:90,top:1310,opacity:move(t,7.5,8.5)}}>LANJUT DI PART DUA</Label>
  </AbsoluteFill>;
};
