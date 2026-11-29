import {AbsoluteFill, Easing, Interactive, interpolate, useCurrentFrame} from 'remotion';
import {C, Paper, Type} from '../shared/Art';

/** Global [1496,1963). Papers are editorial graphics, never source evidence. */
export const T03 = () => {
  const frame = useCurrentFrame();
  return <AbsoluteFill>
    <Interactive.Div name="Departing alleged gains" style={{position:'absolute',left:31,top:295,width:805,height:410,rotate:'-7deg',
      translate:interpolate(frame,[0,30],['0px 0px','-1100px -270px'],{extrapolateLeft:'clamp',extrapolateRight:'clamp',easing:Easing.bezier(.55,0,.8,.35)})}}>
      <Paper style={{inset:0}}>
        <Type name="Gains allegation carry" style={{left:36,top:30,fontSize:35,color:C.red,letterSpacing:4}}>DUGAAN</Type>
        <Type name="Gains measure carry" style={{left:36,top:83,fontSize:39,color:C.ink}}>KEUNTUNGAN ILEGAL</Type>
        <Type name="Gains amount carry" style={{left:29,top:157,fontSize:183,fontFamily:'Impact',fontWeight:400,color:C.ink,letterSpacing:-3}}>Rp10 T</Type>
      </Paper>
    </Interactive.Div>
    <Interactive.Div name="Departing estimated losses" style={{position:'absolute',left:244,top:1012,width:780,height:410,rotate:'6deg',
      translate:interpolate(frame,[0,35],['0px 0px','1100px 320px'],{extrapolateLeft:'clamp',extrapolateRight:'clamp',easing:Easing.bezier(.45,0,.8,.3)})}}>
      <Paper style={{inset:0,background:C.red}}>
        <Type name="Loss estimate carry" style={{left:35,top:29,fontSize:35,color:C.ink,letterSpacing:4}}>ESTIMASI</Type>
        <Type name="Loss measure carry" style={{left:35,top:83,fontSize:39,color:C.ink}}>KERUGIAN</Type>
        <Type name="Loss amount carry" style={{left:28,top:157,fontSize:183,fontFamily:'Impact',fontWeight:400,color:C.ink,letterSpacing:-3}}>Rp16 T</Type>
      </Paper>
    </Interactive.Div>

    <Interactive.Div name="Central editorial question" style={{position:'absolute',inset:0,
      opacity:interpolate(frame,[0,12,75,88],[0,1,1,0],{extrapolateLeft:'clamp',extrapolateRight:'clamp'}),
      scale:interpolate(frame,[0,24,75,94],[.88,1,1,1.08],{extrapolateLeft:'clamp',extrapolateRight:'clamp',easing:Easing.bezier(.16,.8,.25,1)})}}>
      <Type name="Why question" style={{left:100,top:743,width:880,textAlign:'center',fontFamily:'Georgia',fontWeight:400,fontSize:139}}>KENAPA?</Type>
      <Type name="Positive market question" style={{left:130,top:936,width:820,textAlign:'center',fontSize:35,letterSpacing:3,color:C.green}}>PASAR MENYAMBUT POSITIF?</Type>
    </Interactive.Div>

    <Interactive.Div name="Hope opens the paper" style={{position:'absolute',inset:0,
      opacity:interpolate(frame,[81,90,276,293],[0,1,1,0],{extrapolateLeft:'clamp',extrapolateRight:'clamp'}),
      translate:interpolate(frame,[81,118,267,296],['0px 150px','0px 0px','0px 0px','-130px -300px'],{extrapolateLeft:'clamp',extrapolateRight:'clamp',easing:Easing.bezier(.22,.75,.3,1)})}}>
      <Paper style={{left:146,top:508,width:778,height:570,rotate:'-4deg',background:C.green,
        clipPath:`inset(0 ${interpolate(frame,[81,115],[100,0],{extrapolateLeft:'clamp',extrapolateRight:'clamp',easing:Easing.bezier(.2,.8,.25,1)})}% 0 0)`}}/>
      <Type name="Law enforcement" style={{left:170,top:565,fontSize:43,color:C.ink,rotate:'-4deg',
        opacity:interpolate(frame,[92,105],[0,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp'})}}>PENEGAKAN HUKUM</Type>
      <Type name="Reform hope" style={{left:170,top:722,fontFamily:'Georgia',fontWeight:400,fontSize:128,color:C.ink,
        translate:interpolate(frame,[123,145,157],['0px 80px','0px -7px','0px 0px'],{extrapolateLeft:'clamp',extrapolateRight:'clamp'}),
        opacity:interpolate(frame,[122,130],[0,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp'})}}>HARAPAN</Type>
      <Type name="Market reform context" style={{left:199,top:957,fontSize:45,color:C.ink,rotate:'-4deg',
        clipPath:`inset(0 ${interpolate(frame,[166,202],[100,0],{extrapolateLeft:'clamp',extrapolateRight:'clamp'})}% 0 0)`}}>PEMBENAHAN PASAR</Type>
      <Type name="Cleaning is beginning" style={{left:200,top:1164,fontSize:52,letterSpacing:3,color:C.green,
        opacity:interpolate(frame,[225,244],[0,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp'}),
        translate:interpolate(frame,[225,244],['0px 22px','0px 0px'],{extrapolateLeft:'clamp',extrapolateRight:'clamp'})}}>MULAI DIBERSIHKAN</Type>
    </Interactive.Div>

    <Interactive.Div name="Administrative suspension field" style={{position:'absolute',inset:0,
      opacity:interpolate(frame,[280,290],[0,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp'}),
      translate:interpolate(frame,[445,466],['0px 0px','-1250px -90px'],{extrapolateLeft:'clamp',extrapolateRight:'clamp',easing:Easing.bezier(.65,0,.8,.4)})}}>
      <Type name="Exchange authority plain type" style={{left:153,top:300,fontSize:65,letterSpacing:5}}>BEI</Type>
      <Type name="Suspension boundary title" style={{left:146,top:405,fontFamily:'Impact',fontWeight:400,fontSize:118,color:C.red}}>SUSPENSI</Type>
      <Interactive.Div name="Trading suspension stop boundary" style={{position:'absolute',left:742,top:580,width:8,height:594,background:C.red,
        scale:interpolate(frame,[295,310],[.01,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp'}),transformOrigin:'top'}}/>
      <Type name="Five issuers count" style={{left:786,top:699,fontSize:117,fontFamily:'Impact',fontWeight:400,color:C.paper,
        opacity:interpolate(frame,[334,342],[0,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp'})}}>5</Type>
      <Type name="Issuers count label" style={{left:782,top:846,fontSize:25,color:C.muted,letterSpacing:2}}>EMITEN</Type>
      <Paper style={{left:341,top:585,width:385,height:100,rotate:'-1deg',
        translate:interpolate(frame,[300,314,319],['-750px 0px','0px 0px','-9px 0px'],{extrapolateLeft:'clamp',extrapolateRight:'clamp'})}}><Type name="AKKU stopped" style={{left:30,top:16,fontSize:65,color:C.ink}}>AKKU</Type></Paper>
      <Paper style={{left:341,top:703,width:385,height:100,rotate:'1deg',
        translate:interpolate(frame,[309,323,328],['-750px 0px','0px 0px','-9px 0px'],{extrapolateLeft:'clamp',extrapolateRight:'clamp'})}}><Type name="BAJA stopped" style={{left:30,top:16,fontSize:65,color:C.ink}}>BAJA</Type></Paper>
      <Paper style={{left:341,top:821,width:385,height:100,rotate:'-1deg',
        translate:interpolate(frame,[318,332,337],['-750px 0px','0px 0px','-9px 0px'],{extrapolateLeft:'clamp',extrapolateRight:'clamp'})}}><Type name="FIRE stopped" style={{left:30,top:16,fontSize:65,color:C.ink}}>FIRE</Type></Paper>
      <Paper style={{left:341,top:939,width:385,height:100,rotate:'1deg',
        translate:interpolate(frame,[327,341,346],['-750px 0px','0px 0px','-9px 0px'],{extrapolateLeft:'clamp',extrapolateRight:'clamp'})}}><Type name="KING stopped" style={{left:30,top:16,fontSize:65,color:C.ink}}>KING</Type></Paper>
      <Paper style={{left:341,top:1057,width:385,height:100,rotate:'-1deg',
        translate:interpolate(frame,[336,350,355],['-750px 0px','0px 0px','-9px 0px'],{extrapolateLeft:'clamp',extrapolateRight:'clamp'})}}><Type name="KPIG stopped" style={{left:30,top:16,fontSize:65,color:C.ink}}>KPIG</Type></Paper>
      <Type name="Reporting mismatch" style={{left:151,top:1222,fontSize:35,color:C.paper,letterSpacing:1,
        opacity:interpolate(frame,[383,398],[0,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp'})}}>KETIDAKSESUAIAN LAPORAN</Type>
      <Type name="Free float reporting term" style={{left:151,top:1277,fontSize:55,color:C.green,
        clipPath:`inset(0 ${interpolate(frame,[413,433],[100,0],{extrapolateLeft:'clamp',extrapolateRight:'clamp'})}% 0 0)`}}>FREE FLOAT</Type>
      <Type name="Administrative separation qualification" style={{left:151,top:1373,fontSize:27,color:C.muted,letterSpacing:1}}>ADMINISTRATIF · BUKAN VONIS PIDANA</Type>
    </Interactive.Div>
  </AbsoluteFill>;
};
