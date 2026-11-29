import {AbsoluteFill, Easing, Img, Interactive, interpolate, useCurrentFrame} from 'remotion';
import {C, asset, Paper, Type} from '../shared/Art';

const clamp = {extrapolateLeft:'clamp',extrapolateRight:'clamp'} as const;
const arrive = {...clamp,easing:Easing.bezier(.16,.85,.22,1)};
const travel = {...clamp,easing:Easing.bezier(.7,0,.2,1)};

/** Global [1963,2961), 30fps. Conceptual holdings, never actual weights or sales. */
export const T04 = () => {
  const frame = useCurrentFrame();
  return <AbsoluteFill>
    <div style={{position:'absolute',inset:0,clipPath:'inset(245px 60px 450px 60px)'}}>
      <Interactive.Div name="Calendar index and portfolio shared world" style={{position:'absolute',inset:0,
        translate:interpolate(frame,[550,607,700,737,979,998],['0px 0px','0px -580px','0px -580px','0px -780px','0px -780px','-90px -780px'],travel),
        opacity:interpolate(frame,[984,998],[1,0],clamp)}}>
        <Interactive.Div name="Implementation calendar" style={{position:'absolute',left:180,top:435,width:720,height:780,
          translate:interpolate(frame,[0,22,268,305],['80px 900px','0px 0px','0px 0px','-65px -135px'],arrive),
          scale:interpolate(frame,[268,305],[1,.38],travel),transformOrigin:'0 0',
          rotate:interpolate(frame,[0,22,268,305],['12deg','-3deg','-3deg','0deg'],arrive),
          opacity:interpolate(frame,[300,313],[1,0],clamp)}}>
          <Paper style={{inset:0}}>
            <div style={{position:'absolute',left:0,top:0,width:720,height:106,background:C.green}}/>
            <Type name="Calendar year" style={{left:42,top:30,fontSize:43,letterSpacing:7,color:C.ink}}>SELASA · 2026</Type>
            <Type name="New composition day" style={{left:80,top:147,width:560,textAlign:'center',fontSize:350,color:C.ink,fontFamily:'Impact'}}>1</Type>
            <Type name="New composition month" style={{left:55,top:510,width:610,textAlign:'center',fontSize:74,color:C.ink}}>DESEMBER</Type>
            <Type name="New composition label" style={{left:48,top:663,fontSize:39,color:C.ink}}>KOMPOSISI BARU BERLAKU</Type>
            <Interactive.Div name="November leaf turns after close" style={{position:'absolute',inset:0,background:C.paper,
              transformOrigin:'50% 0',rotate:interpolate(frame,[268,289],['0deg','-16deg'],clamp),
              translate:interpolate(frame,[268,290],['0px 0px','-110px -1000px'],{...clamp,easing:Easing.bezier(.55,0,.9,.35)})}}>
              <div style={{position:'absolute',inset:'0 0 auto',height:106,background:C.green}}/>
              <Type name="Implementation weekday" style={{left:42,top:30,fontSize:43,letterSpacing:7,color:C.ink}}>SENIN · 2026</Type>
              <Type name="November thirty" style={{left:60,top:144,fontSize:350,color:C.ink,fontFamily:'Impact'}}>30</Type>
              <Type name="November month" style={{left:61,top:510,fontSize:76,color:C.ink}}>NOVEMBER</Type>
              <Type name="Close implementation stamp" style={{left:43,top:655,fontSize:42,color:C.ink,
                clipPath:`inset(0 ${interpolate(frame,[88,110],[100,0],clamp)}% 0 0)`}}>PENUTUPAN PERDAGANGAN</Type>
              <div style={{position:'absolute',left:43,top:719,height:10,width:interpolate(frame,[181,215],[0,630],arrive),background:C.red}}/>
            </Interactive.Div>
          </Paper>
        </Interactive.Div>
        <Type name="Rebalance implementation heading" style={{left:115,top:291,fontSize:51,color:C.paper,
          opacity:interpolate(frame,[0,16,253,269],[0,1,1,0],clamp)}}>UJIAN BERIKUTNYA</Type>
        <Interactive.Div name="Index regions" style={{position:'absolute',inset:0,
          opacity:interpolate(frame,[280,301,570,614],[0,1,1,0],clamp)}}>
          <Img src={asset('source/identity/msci-official-white.svg')} style={{position:'absolute',left:710,top:323,width:255,height:80,objectFit:'contain'}}/>
          <Type name="Index change title" style={{left:115,top:475,width:470,fontSize:43,
            opacity:interpolate(frame,[313,327],[0,1],clamp)}}>KOMPOSISI<br/>BERUBAH</Type>
          <Type name="Global Standard region label" style={{left:115,top:601,fontSize:38,color:C.muted}}>Global Standard</Type>
          <Type name="Small Cap region label" style={{left:592,top:601,fontSize:38,color:C.green}}>Small Cap</Type>
          <svg width="1080" height="1600" style={{position:'absolute',inset:0}}>
            <path d="M110 670 V1180 H490 V670 M565 670 V1180 H970 V670" stroke={C.muted} strokeWidth="3" fill="none"/>
          </svg>
          <Type name="BRPT index exit destination" style={{left:620,top:416,fontSize:27,color:C.red,
            opacity:interpolate(frame,[327,346],[0,1],clamp)}}>KELUAR STANDARD</Type>
          <Type name="BRMS Small Cap arrival explanation" style={{left:615,top:1078,fontSize:29,color:C.green,
            opacity:interpolate(frame,[437,451],[0,1],clamp)}}>PINDAH SEGMEN</Type>
          <Interactive.Div name="Seven Small Cap removals" style={{position:'absolute',left:588,top:795,width:360,height:240,
            opacity:interpolate(frame,[448,456],[1,0],clamp)}}>
            <Type name="Seven original Small Cap holdings" style={{left:0,top:0,fontSize:32,lineHeight:1.8,color:C.muted}}>AVIA  CTRA  MTEL<br/>EMTK  JSMR<br/>RAJA  WIFI</Type>
          </Interactive.Div>
          <Interactive.Div name="Small Cap removal group one" style={{position:'absolute',left:115,top:1230,width:780,height:60,
            opacity:interpolate(frame,[459,468],[0,1],clamp),
            translate:interpolate(frame,[456,474],['460px -370px','0px 0px'],travel)}}>
            <Type name="AVIA CTRA MTEL EMTK removed" style={{left:0,top:0,fontSize:39,color:C.red}}>AVIA · CTRA · MTEL · EMTK</Type>
          </Interactive.Div>
          <Interactive.Div name="Small Cap removal group two" style={{position:'absolute',left:115,top:1294,width:780,height:60,
            opacity:interpolate(frame,[479,488],[0,1],clamp),
            translate:interpolate(frame,[476,496],['460px -370px','0px 0px'],travel)}}>
            <Type name="JSMR RAJA WIFI removed" style={{left:0,top:0,fontSize:39,color:C.red}}>JSMR · RAJA · WIFI</Type>
          </Interactive.Div>
          <Type name="Seven exits qualification" style={{left:115,top:1380,fontSize:27,color:C.muted,
            opacity:interpolate(frame,[497,510],[0,1],clamp)}}>7 SAHAM KELUAR SMALL CAP</Type>
        </Interactive.Div>

        {/* These ticker objects persist from constituent to portfolio coordinates. */}
        <Interactive.Div name="BRPT holding follows constituent change into fund" style={{position:'absolute',left:155,top:762,width:300,height:111,zIndex:2,
          opacity:interpolate(frame,[287,301,653,677],[0,1,1,0],clamp),
          translate:interpolate(frame,[307,351,550,608,650,678],['0px 0px','465px -307px','465px -307px','10px 694px','10px 694px','10px 825px'],travel),
          rotate:interpolate(frame,[307,329,351,550,608],['0deg','-9deg','0deg','0deg','-3deg'],clamp)}}>
          <Paper style={{inset:0,borderLeft:`12px solid ${C.red}`}}><Type name="BRPT persistent ticker" style={{left:30,top:21,fontSize:65,color:C.ink}}>BRPT</Type></Paper>
        </Interactive.Div>
        <Interactive.Div name="BRMS migrates Standard to Small Cap" style={{position:'absolute',left:155,top:944,width:300,height:111,
          opacity:interpolate(frame,[287,301,568,601],[0,1,1,0],clamp),
          translate:interpolate(frame,[393,412,437],['0px 0px','165px -60px','450px 0px'],travel),
          rotate:interpolate(frame,[393,412,437],['0deg','6deg','0deg'],clamp)}}>
          <Paper style={{inset:0,borderLeft:`12px solid ${C.green}`}}><Type name="BRMS migrating ticker" style={{left:30,top:21,fontSize:65,color:C.ink}}>BRMS</Type></Paper>
        </Interactive.Div>

        <Interactive.Div name="Portfolio sheet becomes Ajaib estimate" style={{position:'absolute',left:105,top:1250,width:870,height:905,
          opacity:interpolate(frame,[557,586],[0,1],arrive)}}>
          <Paper style={{inset:0}}>
            <Type name="Fund tracker heading" style={{left:45,top:42,fontSize:38,color:C.ink,
              opacity:interpolate(frame,[701,730],[1,0],clamp)}}>DANA PELACAK INDEKS</Type>
            <Type name="Portfolio follows heading" style={{left:45,top:102,fontSize:53,color:C.ink,
              opacity:interpolate(frame,[701,730],[1,0],clamp)}}>Portofolio menyesuaikan.</Type>
            <Interactive.Div name="Fund positions react after index change" style={{position:'absolute',left:45,top:195,width:780,height:370,
              opacity:interpolate(frame,[693,720],[1,0],clamp)}}>
              <div style={{position:'absolute',left:0,top:0,width:780,height:170,borderBottom:`3px solid ${C.ink}`}}/>
              <Type name="Standard fund sell BRMS" style={{left:420,top:38,fontSize:56,color:C.ink,
                translate:interpolate(frame,[657,679],['0px 0px','0px 122px'],{...clamp,easing:Easing.bezier(.5,0,.95,.5)}),
                opacity:interpolate(frame,[669,690],[1,0],clamp)}}>BRMS</Type>
              <Type name="Standard position reduction" style={{left:0,top:225,fontSize:30,color:C.red,
                opacity:interpolate(frame,[650,668],[0,1],clamp)}}>STANDARD: KURANGI / LEPAS POSISI</Type>
              <Type name="Small Cap separate buying direction" style={{left:0,top:292,fontSize:30,color:'#45651B',
                opacity:interpolate(frame,[674,693],[0,1],clamp)}}>SMALL CAP: BELI BRMS ↑</Type>
            </Interactive.Div>
            <Type name="Conceptual portfolio disclaimer" style={{left:45,top:680,fontSize:27,color:C.ink,
              opacity:interpolate(frame,[580,600,701,720],[0,1,1,0],clamp)}}>ILUSTRASI PENYESUAIAN MANDAT INDEKS</Type>
            <Interactive.Div name="Potential outflow calculation on fund sheet" style={{position:'absolute',inset:0,
              opacity:interpolate(frame,[723,744],[0,1],clamp)}}>
              <Type name="Ajaib estimate attribution" style={{left:45,top:45,fontSize:34,letterSpacing:2,color:C.ink}}>ESTIMASI AJAIB</Type>
              <Type name="Potential passive outflow label" style={{left:45,top:103,fontSize:47,color:C.ink}}>Potensi passive outflow</Type>
              <Type name="BRPT estimate label" style={{left:45,top:220,fontSize:44,color:C.ink}}>BRPT</Type>
              <Type name="BRPT seven hundred billion estimate" style={{left:336,top:204,fontSize:77,fontFamily:'Impact',color:C.ink,
                clipPath:`inset(0 ${interpolate(frame,[811,835],[100,0],arrive)}% 0 0)`}}>Rp700 M</Type>
              <Type name="BRMS estimate label" style={{left:45,top:330,fontSize:44,color:C.ink}}>BRMS</Type>
              <Type name="BRMS two hundred eighty billion estimate" style={{left:336,top:315,fontSize:77,fontFamily:'Impact',color:C.ink,
                clipPath:`inset(0 ${interpolate(frame,[857,880],[100,0],arrive)}% 0 0)`}}>Rp280 M</Type>
              <div style={{position:'absolute',left:45,top:424,width:780,height:3,background:C.ink}}/>
              <Type name="Potential outflow sum" style={{left:40,top:460,fontFamily:'Impact',fontSize:151,color:C.ink,
                scale:interpolate(frame,[909,932,940],[.88,1.025,1],clamp),transformOrigin:'0 50%',
                opacity:interpolate(frame,[909,927],[0,1],clamp)}}>Rp980 M</Type>
              <Type name="Billion units explicit" style={{left:49,top:633,fontSize:33,color:C.ink,
                opacity:interpolate(frame,[934,947],[0,1],clamp)}}>980 MILIAR RUPIAH</Type>
              <Type name="Estimate is not realized sales" style={{left:45,top:729,fontSize:31,color:C.ink}}>POTENSI, BUKAN REALISASI PENJUALAN</Type>
              <Type name="BRMS Small Cap direction retained" style={{left:45,top:795,fontSize:30,color:'#45651B'}}>BRMS: ARAH BELI SMALL CAP TERPISAH</Type>
            </Interactive.Div>
          </Paper>
        </Interactive.Div>
      </Interactive.Div>
    </div>
  </AbsoluteFill>;
};
