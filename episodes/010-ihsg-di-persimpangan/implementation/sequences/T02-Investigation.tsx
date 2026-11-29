import {AbsoluteFill, Easing, Img, Interactive, interpolate, useCurrentFrame} from 'remotion';
import {asset, C, Paper, Type} from '../shared/Art';

/** Global [696,1496), local [0,800). Editorial fragments, never source documents. */
export const T02 = () => {
  const frame = useCurrentFrame();
  return <AbsoluteFill>
    <Interactive.Div name="Investigation opening world" style={{position:'absolute',inset:0,
      opacity:interpolate(frame,[199,218],[1,0],{extrapolateLeft:'clamp',extrapolateRight:'clamp'}),
      translate:interpolate(frame,[178,220],['0px 0px','-160px -170px'],{extrapolateLeft:'clamp',extrapolateRight:'clamp',easing:Easing.bezier(.65,0,.8,.35)})}}>
      <Type name="Bareskrim reveal" style={{left:153,top:344,fontSize:63,letterSpacing:2,
        clipPath:`inset(0 ${interpolate(frame,[32,57],[100,0],{extrapolateLeft:'clamp',extrapolateRight:'clamp'})}% 0 0)`}}>BARESKRIM</Type>
      <Type name="Investigation qualification" style={{left:157,top:540,fontSize:40,letterSpacing:7,color:C.red,
        translate:interpolate(frame,[56,84],['0px 0px','0px -62px'],{extrapolateLeft:'clamp',extrapolateRight:'clamp'})}}>DUGAAN MANIPULASI</Type>
      <Type name="DSSA investigation return" style={{left:150,top:635,fontSize:235,fontFamily:'Impact',fontWeight:400,
        translate:interpolate(frame,[66,106],['0px 0px','0px -78px'],{extrapolateLeft:'clamp',extrapolateRight:'clamp',easing:Easing.bezier(.16,.85,.28,1)})}}>DSSA</Type>
      <Interactive.Div name="First suspect archive fragment" style={{position:'absolute',left:139,top:945,width:260,height:315,
        translate:interpolate(frame,[141,151,164],['-400px 190px','12px -12px','0px 0px'],{extrapolateLeft:'clamp',extrapolateRight:'clamp'}),
        rotate:interpolate(frame,[141,164],['-19deg','-8deg'],{extrapolateLeft:'clamp',extrapolateRight:'clamp'}),
        opacity:interpolate(frame,[140,141],[0,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp'})}}>
        <Paper style={{inset:0}}><Type name="First anonymous marker" style={{left:35,top:29,fontSize:152,fontFamily:'Impact',fontWeight:400,color:C.ink}}>01</Type></Paper>
      </Interactive.Div>
      <Interactive.Div name="Second suspect archive fragment" style={{position:'absolute',left:406,top:912,width:260,height:315,
        translate:interpolate(frame,[148,160,173],['40px 380px','-4px -16px','0px 0px'],{extrapolateLeft:'clamp',extrapolateRight:'clamp'}),rotate:'2deg',
        opacity:interpolate(frame,[147,148],[0,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp'})}}>
        <Paper style={{inset:0}}><Type name="Second anonymous marker" style={{left:35,top:29,fontSize:152,fontFamily:'Impact',fontWeight:400,color:C.ink}}>02</Type></Paper>
      </Interactive.Div>
      <Interactive.Div name="Third suspect archive fragment" style={{position:'absolute',left:672,top:960,width:260,height:315,
        translate:interpolate(frame,[154,167,179],['430px 170px','-10px -7px','0px 0px'],{extrapolateLeft:'clamp',extrapolateRight:'clamp'}),rotate:'8deg',
        opacity:interpolate(frame,[153,154],[0,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp'})}}>
        <Paper style={{inset:0}}><Type name="Third anonymous marker" style={{left:35,top:29,fontSize:152,fontFamily:'Impact',fontWeight:400,color:C.ink}}>03</Type></Paper>
      </Interactive.Div>
      <Type name="Three suspects label" style={{left:280,top:1165,fontSize:57,letterSpacing:2,color:C.red,background:C.ink,padding:'12px 24px',rotate:'-3deg',
        scale:interpolate(frame,[160,168,179],[1.3,.97,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp'}),
        opacity:interpolate(frame,[159,160],[0,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp'})}}>3 TERSANGKA</Type>
    </Interactive.Div>

    <Interactive.Div name="Alleged rise editorial field" style={{position:'absolute',inset:0,
      opacity:interpolate(frame,[184,204,544,563],[0,1,1,0],{extrapolateLeft:'clamp',extrapolateRight:'clamp'}),
      translate:interpolate(frame,[184,218,529,567],['130px 230px','0px 0px','0px 0px','-100px -440px'],{extrapolateLeft:'clamp',extrapolateRight:'clamp',easing:Easing.bezier(.2,.8,.25,1)})}}>
      <Type name="Investigator attribution" style={{left:125,top:319,fontSize:37,letterSpacing:3,color:C.muted}}>MENURUT PENYIDIK</Type>
      <Paper style={{left:142,top:480,width:750,height:630,rotate:'-5deg',transform:'perspective(1600px) rotateY(7deg)'}}>
        <Type name="Rise allegation label" style={{left:39,top:30,fontSize:39,letterSpacing:5,color:C.red}}>DUGAAN MANIPULASI</Type>
        <Type name="Rise ticker" style={{left:44,top:108,fontSize:85,fontFamily:'Impact',fontWeight:400,color:C.ink}}>DSSA</Type>
      </Paper>
      <Type name="Alleged 210 percent rise" style={{left:103,top:660,fontSize:250,fontFamily:'Impact',fontWeight:400,color:C.green,letterSpacing:-5,textShadow:'10px 18px 20px #0008',
        scale:interpolate(frame,[315,329,344,366],[.72,.92,1.035,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp'}),
        translate:interpolate(frame,[315,344],['0px 100px','0px 0px'],{extrapolateLeft:'clamp',extrapolateRight:'clamp',easing:Easing.bezier(.15,.8,.2,1)}),
        opacity:interpolate(frame,[314,315],[0,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp'})}}>+210%</Type>
      <Type name="2024 full year" style={{left:548,top:976,fontSize:91,fontFamily:'Impact',fontWeight:400,color:C.ink,rotate:'-5deg',
        clipPath:`inset(0 0 ${interpolate(frame,[385,413],[100,0],{extrapolateLeft:'clamp',extrapolateRight:'clamp'})}% 0)`}}>2024</Type>
      <Interactive.Div name="MSCI criteria strip" style={{position:'absolute',left:178,top:1170,width:742,height:220,background:C.ink,borderLeft:`9px solid ${C.green}`,
        rotate:interpolate(frame,[444,468,498],['7deg','-3deg','-2deg'],{extrapolateLeft:'clamp',extrapolateRight:'clamp'}),
        translate:interpolate(frame,[437,468],['680px 50px','0px 0px'],{extrapolateLeft:'clamp',extrapolateRight:'clamp',easing:Easing.bezier(.18,.85,.28,1)}),
        opacity:interpolate(frame,[436,437],[0,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp'})}}>
        <Type name="MSCI alleged motive" style={{left:29,top:22,fontSize:33,letterSpacing:2}}>MENGEJAR KRITERIA MASUK</Type>
        <Img name="Official MSCI identity" src={asset('source/identity/msci-official-white.svg')} style={{position:'absolute',left:32,top:91,width:320,height:92,objectFit:'contain'}}/>
        <Type name="Alleged motive qualifier" style={{left:414,top:120,fontSize:28,color:C.red}}>DUGAAN</Type>
      </Interactive.Div>
    </Interactive.Div>

    <Interactive.Div name="Alleged illegal gains sheet" style={{position:'absolute',left:121,top:445,width:805,height:410,
      translate:interpolate(frame,[549,572,591,672,697,772,799],['-1050px 260px','25px -12px','0px 0px','0px 0px','-7px -35px','-7px -35px','-90px -150px'],{extrapolateLeft:'clamp',extrapolateRight:'clamp'}),
      rotate:interpolate(frame,[549,580,601,799],['-18deg','-3deg','-4deg','-7deg'],{extrapolateLeft:'clamp',extrapolateRight:'clamp'}),
      opacity:interpolate(frame,[548,549],[0,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp'})}}>
      <Paper style={{inset:0}}>
        <Type name="Gains qualification" style={{left:36,top:30,fontSize:35,color:C.red,letterSpacing:4}}>DUGAAN</Type>
        <Type name="Gains distinct measure" style={{left:36,top:83,fontSize:39,color:C.ink}}>KEUNTUNGAN ILEGAL</Type>
        <Type name="Ten trillion alleged gains" style={{left:29,top:157,fontSize:183,fontFamily:'Impact',fontWeight:400,color:C.ink,letterSpacing:-3,
          clipPath:`inset(0 ${interpolate(frame,[604,630],[100,0],{extrapolateLeft:'clamp',extrapolateRight:'clamp'})}% 0 0)`}}>Rp10 T</Type>
      </Paper>
    </Interactive.Div>
    <Interactive.Div name="Estimated loss sheet" style={{position:'absolute',left:169,top:927,width:780,height:410,
      translate:interpolate(frame,[662,684,699,772,799],['1000px 190px','-20px -16px','0px 0px','0px 0px','75px 85px'],{extrapolateLeft:'clamp',extrapolateRight:'clamp',easing:Easing.bezier(.2,.7,.3,1)}),
      rotate:interpolate(frame,[662,689,708,799],['14deg','2deg','3deg','6deg'],{extrapolateLeft:'clamp',extrapolateRight:'clamp'}),
      opacity:interpolate(frame,[661,662],[0,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp'})}}>
      <Paper style={{inset:0,background:C.red}}>
        <Type name="Loss estimation qualifier" style={{left:35,top:29,fontSize:35,color:C.ink,letterSpacing:4}}>ESTIMASI</Type>
        <Type name="Loss distinct measure" style={{left:35,top:83,fontSize:39,color:C.ink}}>KERUGIAN</Type>
        <Type name="Sixteen trillion estimated loss" style={{left:28,top:157,fontSize:183,fontFamily:'Impact',fontWeight:400,color:C.ink,letterSpacing:-3,
          scale:interpolate(frame,[735,747,761],[.9,1.035,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp'}),
          opacity:interpolate(frame,[734,735],[0,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp'})}}>Rp16 T</Type>
      </Paper>
    </Interactive.Div>
  </AbsoluteFill>;
};
