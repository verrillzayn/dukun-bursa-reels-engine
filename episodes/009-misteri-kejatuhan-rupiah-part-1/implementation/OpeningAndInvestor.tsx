import {AbsoluteFill, Img, Interactive, interpolate} from 'remotion';
import {asset, C, ease, Label, Money, move, Note, Path, useTime} from './Design';

export const Opening = () => {
  const t=useTime();
  return <AbsoluteFill>
    <Interactive.Div name="BI incentive" style={{position:'absolute',left:90,top:300,opacity:1-move(t,3.8,4.3),translate:`0px ${move(t,0,2.8,90,0)}px`}}>
      <Label>BI-RATE</Label><div style={{fontSize:300,fontWeight:800,lineHeight:1,color:C.green}}>6<span style={{fontSize:150}}>%</span></div>
      <div style={{fontSize:42,marginTop:25}}>Daya tarik aset rupiah</div>
    </Interactive.Div>
    <Money style={{left:400,top:980,opacity:1-move(t,3.8,4.4),translate:`0px ${move(t,0.5,3,-80,0)}px`}}/>
    <div style={{position:'absolute',left:80,top:450,width:920,background:C.paper,padding:'40px 30px',boxSizing:'border-box',boxShadow:'0 35px 60px #0009',opacity:move(t,3.8,4.3)*(1-move(t,7.1,7.6)),rotate:`${move(t,3.8,4.5,-3,0)}deg`,translate:`0px ${move(t,3.8,4.5,100,0)}px`}}>
      <Label style={{color:'#46513E',fontSize:24,marginBottom:32}}>BLOOMBERG TECHNOZ · 26 NOV 2026 · 15:44</Label>
      <div style={{position:'relative',width:860,height:119,background:'#fff'}}>
        <svg viewBox="0 0 728 100" style={{position:'absolute',width:860,height:119}}><path d="M2 75 L229 72 L230 94 L1 96 Z" fill={C.green} opacity={0.7} style={{clipPath:`inset(0 ${100-move(t,4.9,6.4)*100}% 0 0)`}}/></svg>
        <Img src={asset('source/articles/technoz-heading-clean.png')} style={{position:'relative',width:860,mixBlendMode:'multiply'}}/>
      </div>
    </div>
    <Interactive.Div name="JISDOR observation" style={{position:'absolute',left:90,top:520,opacity:move(t,7.3,7.8),translate:`0px ${move(t,7.3,8,60,0)}px`}}>
      <Label>JISDOR · 26 NOVEMBER 2026</Label>
      <div style={{fontSize:145,fontWeight:800,letterSpacing:-6,marginTop:35}}>Rp18.390</div>
      <div style={{fontSize:38,color:C.muted,marginTop:12}}>per dolar AS</div>
      <div style={{width:move(t,8.7,11.5,0,880),height:8,background:C.red,marginTop:45}}/>
      <div style={{fontSize:51,marginTop:48,color:C.red,opacity:move(t,10.7,12)}}>Rupiah tetap tertekan.</div>
    </Interactive.Div>
    <Note style={{opacity:move(t,11.5,12.5)}}>Kurs JISDOR terpisah dari kurs spot dalam artikel.</Note>
  </AbsoluteFill>;
};

export const TwoPressures = () => {
  const t=useTime();
  return <AbsoluteFill>
    <Img src={asset('source/elements/the-fed.png')} style={{position:'absolute',left:-190,top:600,width:830,opacity:0.3,filter:'brightness(2) drop-shadow(25px 35px 25px #000)',translate:`${move(t,0,6,-35,0)}px 0px`}}/>
    <Money style={{left:650,top:930,scale:0.85,rotate:'-10deg',opacity:0.28*move(t,4.5,6),translate:`0px ${move(t,4.5,8,65,0)}px`}}/>
    <div style={{position:'absolute',left:90,top:340,fontSize:72,lineHeight:1.15,width:860}}>Kenapa rupiah<br/><span style={{color:C.green}}>bernasib berbeda?</span></div>
    <Path d="M290 820 C290 970 470 960 470 1080" t={t} start={4.8} end={6.5}/>
    <Path d="M800 820 C800 970 610 960 610 1080" t={t} start={6} end={7.7}/>
    <div style={{position:'absolute',left:170,top:690,fontSize:46,fontWeight:900,opacity:move(t,0.5,1.5)}}>AMERIKA</div>
    <div style={{position:'absolute',left:610,top:690,fontSize:46,fontWeight:900,opacity:move(t,5,6)}}>DOMESTIK</div>
    <div style={{position:'absolute',left:90,top:1120,width:900,textAlign:'center',fontSize:190,fontWeight:800,color:C.green,textShadow:'0 22px 35px #000',scale:move(t,4.8,7.8,0.9,1)}}>USD</div>
    <Note style={{opacity:move(t,6,7)}}>Dua sumber tekanan. Besar kontribusinya tidak dihitung di sini.</Note>
  </AbsoluteFill>;
};

export const Investor = () => {
  const t=useTime();
  // Local time zero is episode 22.60s. Keep principal, gain and FX exit in one world.
  const sim=move(t,12.7,13.3);const convert=move(t,16.6,19.5);const grow=move(t,20.7,23.4);
  const exit=move(t,27.9,29.8);const erode=move(t,31.7,33.9);
  const gain=interpolate(erode,[0,1],[8,(1_944_000/18_500/100-1)*100],ease);
  const camera=move(t,26.9,29.8,0,-560);
  const depart=1-move(t,25.9,26.9);
  return <AbsoluteFill style={{opacity:1-move(t,40.4,41.5)}}>
    <div style={{position:'absolute',inset:0,translate:`${camera}px 0px`}}>
      <Interactive.Div name="Investment appeal" style={{position:'absolute',left:90,top:340,opacity:1-sim}}>
        <Label>ASET RUPIAH</Label><div style={{fontSize:95,fontWeight:800,color:C.green,marginTop:25}}>IMBAL HASIL</div>
        <Img src={asset('source/elements/icons8-bonds.svg')} style={{width:340,marginTop:60,filter:'drop-shadow(12px 22px 16px #0008)',translate:`${move(t,2.8,5.2,100,0)}px 0px`}}/>
        <div style={{position:'absolute',left:490,top:270,fontSize:85,opacity:move(t,6.4,8)}}>USD</div>
        <div style={{fontSize:51,marginTop:100,color:C.red,opacity:move(t,9.5,11.8)}}>RISIKO NILAI TUKAR</div>
      </Interactive.Div>
      <div style={{position:'absolute',left:90,top:310,opacity:sim*depart}}>
        <div style={{position:'absolute',top:140,width:900,opacity:1-convert,fontSize:140,fontWeight:800,color:C.green}}>US$100</div>
        <div style={{position:'absolute',top:140,width:900,opacity:convert,fontSize:105,fontWeight:800}}>Rp{Math.round(1_800_000+144_000*grow).toLocaleString('id-ID')}</div>
        <div style={{position:'absolute',top:300,width:900,fontSize:34,color:C.muted,opacity:convert}}>Modal Rp1.800.000 <span style={{color:C.green,opacity:grow}}>+ Rp144.000</span></div>
      </div>
      <Money style={{left:160,top:850,opacity:sim*convert*depart,translate:`${move(t,16.6,19.5,180,0)}px 0px`}}/>
      <div style={{position:'absolute',left:90,top:710,opacity:sim*convert*depart,fontSize:34,color:C.muted}}>Kurs masuk <span style={{color:C.paper}}>Rp18.000/USD</span></div>
      <div style={{position:'absolute',left:90,top:1210,width:760,height:14,background:'#333A2C',opacity:sim*depart}}>
        <div style={{width:760*grow,height:14,background:C.green}}/>
        <div style={{fontSize:38,marginTop:22,opacity:grow,color:C.green}}>Return asumsi +8%</div>
      </div>
      <div style={{opacity:1-move(t,29.8,30.6)}}><Path d="M900 570 C1040 570 1150 570 1250 570" t={t} start={27.9} end={29.8}/></div>
      <div style={{position:'absolute',left:move(t,29.8,30.6,1040,650),top:310,width:860,opacity:move(t,24.4,26.9)}}>
        <Label>KURS KELUAR</Label><div style={{fontSize:66,fontWeight:800,color:C.red,marginTop:20}}>Rp18.500</div><div style={{fontSize:32,color:C.muted}}>/ USD</div>
        <div style={{fontSize:112,fontWeight:800,marginTop:130,opacity:move(t,30.6,31)*(1-move(t,40.2,40.9))}}>US$105,08</div>
        <div style={{fontSize:33,marginTop:24,color:C.muted,opacity:exit}}>Rp1.944.000 ÷ 18.500</div>
      </div>
      <div style={{position:'absolute',left:650,top:980,width:900,opacity:move(t,29.8,30.6)}}>
        <Label>KEUNTUNGAN DALAM DOLAR</Label>
        <div style={{fontSize:128,fontWeight:800,color:C.green,marginTop:20}}>+{gain.toLocaleString('id-ID',{minimumFractionDigits:2,maximumFractionDigits:2})}%</div>
        <div style={{width:800,height:28,background:'#30372B',marginTop:30}}><div style={{width:800*gain/8,height:28,background:C.green}}/></div>
        <div style={{fontSize:33,color:C.muted,marginTop:35,opacity:erode}}>8% menyusut. Hasilnya tetap positif.</div>
      </div>
    </div>
    <Label style={{position:'absolute',left:90,top:270,opacity:sim}}>SIMULASI · INVESTOR AMERIKA · 1 TAHUN</Label>
    <Note style={{opacity:sim}}>Simulasi 1 tahun. Return investasi 8% berbeda dari BI-Rate 6%.<br/>Pajak, biaya dan lindung nilai diabaikan.</Note>
  </AbsoluteFill>;
};

export const America = () => {
  const t=useTime();const pce=move(t,3.8,8);const target=move(t,8.5,11.2);const growth=move(t,11.8,15.8);
  return <AbsoluteFill style={{opacity:move(t,0,0.65),translate:`0px ${move(t,0,0.8,45,0)}px`}}>
    <Img src={asset('source/elements/the-fed.png')} style={{position:'absolute',left:100,top:340,width:880,opacity:0.45,filter:'brightness(2.3) drop-shadow(0 30px 20px #000)',translate:`0px ${move(t,0,4,60,0)}px`}}/>
    <Label style={{position:'absolute',left:90,top:270}}>AMERIKA · INFLASI & PERTUMBUHAN</Label>
    <div style={{position:'absolute',left:90,top:770,width:900}}>
      <Label>PCE TAHUNAN · YOY</Label>
      <div style={{marginTop:30,width:800,height:80,background:'#2D3529'}}><div style={{width:800*pce,height:80,background:C.green}}/></div>
      <div style={{fontSize:110,fontWeight:800,color:C.green,opacity:pce}}>3,8%</div>
      <div style={{position:'absolute',left:800*2/3.8,top:25,width:4,height:145,background:C.paper,opacity:target}}/>
      <div style={{fontSize:33,color:C.muted,opacity:target}}>Target The Fed 2%</div>
    </div>
    <div style={{position:'absolute',left:90,top:1200,width:900,opacity:growth,translate:`0px ${move(t,11.8,13,35,0)}px`}}>
      <Label>PERTUMBUHAN PDB · ANNUALIZED</Label>
      <div style={{fontSize:66,marginTop:20}}><span style={{color:C.muted}}>3,4%</span><span style={{color:C.green}}> → 4,3%</span></div>
    </div>
    <Note>Grafik dari materi riset pengguna. Bukan tangkapan rilis BEA.</Note>
  </AbsoluteFill>;
};

export const RateGap = () => {
  const t=useTime();const rise=move(t,3.3,7.6);
  return <AbsoluteFill style={{opacity:1-move(t,10.65,11.26)}}>
    <Img src={asset('source/elements/the-fed.png')} style={{position:'absolute',left:560,top:440,width:780,opacity:0.26,filter:'brightness(2.2) drop-shadow(-20px 30px 20px #000)',translate:`0px ${move(t,0,8,45,0)}px`}}/>
    <Money style={{left:-180,top:1070,scale:0.9,opacity:0.16,rotate:'-14deg',translate:`${move(t,3.3,7.6,-30,0)}px 0px`}}/>
    <div style={{position:'absolute',left:90,top:330,fontSize:72,fontWeight:800}}>Ekspektasi kenaikan<br/><span style={{color:C.green}}>suku bunga AS</span></div>
    <div style={{position:'absolute',left:90,top:700,width:900,height:520}}>
      <Label>BI-RATE 6%</Label><div style={{position:'absolute',left:0,top:65,width:880,height:6,background:C.green}}/>
      <div style={{position:'absolute',left:0,top:move(t,3.3,7.6,390,170),width:880,borderTop:`5px dashed ${C.paper}`}}><div style={{marginTop:18,fontSize:38}}>AS · jika kembali naik</div></div>
      <div style={{position:'absolute',left:800,top:85,height:305-220*rise,borderLeft:`4px solid ${C.muted}`}}/>
    </div>
    <div style={{position:'absolute',left:90,top:1250,fontSize:53,color:C.red,opacity:move(t,7.2,9.5)}}>Keunggulan menyempit</div>
    <Note>Skema kualitatif ekspektasi, bukan perubahan resmi suku bunga AS.<br/>Selisih suku bunga kebijakan bukan return investasi.</Note>
  </AbsoluteFill>;
};
