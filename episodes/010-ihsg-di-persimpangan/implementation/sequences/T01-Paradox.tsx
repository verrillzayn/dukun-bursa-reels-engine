import {AbsoluteFill, Easing, Img, Interactive, interpolate, useCurrentFrame} from 'remotion';
import {asset, C, Paper, Type} from '../shared/Art';

/** Local frames 0–695. The numbers are snapshots, never animated observations. */
export const T01 = () => {
  const frame = useCurrentFrame();
  return <AbsoluteFill>
    {/* The rising index is physically hidden by the falling ticker sheet. */}
    <Interactive.Div name="Market behind the falling ticker" style={{position:'absolute',inset:0,
      opacity:interpolate(frame,[150,165,438,459],[0,1,1,0],{extrapolateLeft:'clamp',extrapolateRight:'clamp'}),
      translate:interpolate(frame,[160,205,305,350],['0px 80px','0px 0px','0px 0px','0px -55px'],{extrapolateLeft:'clamp',extrapolateRight:'clamp',easing:Easing.bezier(0.18,0.8,0.3,1)})}}>
      <Type name="Market snapshot date" style={{left:105,top:290,fontSize:29,letterSpacing:3,color:C.muted}}>27 NOV 2026</Type>
      <Type name="Index identity" style={{left:108,top:437,fontSize:90}}>IHSG</Type>
      <Type name="Index daily gain" style={{left:85,top:535,fontFamily:'Impact',fontWeight:400,fontSize:232,letterSpacing:-5,color:C.green,
        scale:interpolate(frame,[185,204,218],[0.91,1.025,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp'})}}>+1,84%</Type>
      <Type name="Index closing level" style={{left:120,top:795,fontSize:45,fontWeight:400,color:C.muted}}>5.338,46</Type>
      <Interactive.Div name="Gain underline" style={{position:'absolute',left:120,top:868,height:9,background:C.green,
        width:interpolate(frame,[214,250],[0,790],{extrapolateLeft:'clamp',extrapolateRight:'clamp',easing:Easing.bezier(0.7,0,0.25,1)})}}/>
    </Interactive.Div>

    <Interactive.Div name="DSSA falling sheet" style={{position:'absolute',left:135,top:445,width:800,height:440,transformOrigin:'50% 50%',
      translate:interpolate(frame,[0,16,94,112,135,151,168,438,460],['0px -105px','0px 0px','0px 0px','0px -30px','-10px 210px','-25px 610px','-15px 610px','-15px 610px','-15px 850px'],{extrapolateLeft:'clamp',extrapolateRight:'clamp'}),
      rotate:interpolate(frame,[0,18,112,151,168],['-12deg','-5deg','-5deg','8deg','5deg'],{extrapolateLeft:'clamp',extrapolateRight:'clamp'}),
      scale:interpolate(frame,[151,180],[1,0.72],{extrapolateLeft:'clamp',extrapolateRight:'clamp'}),
      opacity:interpolate(frame,[440,463],[1,0],{extrapolateLeft:'clamp',extrapolateRight:'clamp'})}}>
      <Paper style={{inset:0,borderTop:`17px solid ${C.red}`}}>
        <Type name="DSSA ticker" style={{left:43,top:82,fontFamily:'Impact',fontWeight:400,fontSize:210,color:C.ink,letterSpacing:-4}}>DSSA</Type>
        <Type name="Suspects arrested context" style={{left:48,top:30,fontSize:28,letterSpacing:2,color:C.ink}}>TERSANGKA DITANGKAP</Type>
        <Type name="ARB impact" style={{left:390,top:285,fontSize:75,color:C.red,border:`6px solid ${C.red}`,padding:'8px 22px',rotate:'-9deg',
          opacity:interpolate(frame,[126,130],[0,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp'}),
          scale:interpolate(frame,[126,134,143],[1.7,0.95,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp'})}}>ARB ↓</Type>
      </Paper>
    </Interactive.Div>

    <Interactive.Div name="Foreign inflow slip" style={{position:'absolute',left:265,top:1020,width:700,height:330,
      translate:interpolate(frame,[302,326,348,438,460],['900px 150px','-25px -8px','0px 0px','0px 0px','-80px -40px'],{extrapolateLeft:'clamp',extrapolateRight:'clamp'}),
      rotate:interpolate(frame,[302,330,353],['-18deg','-3deg','-6deg'],{extrapolateLeft:'clamp',extrapolateRight:'clamp'}),
      opacity:interpolate(frame,[301,302,448,467],[0,1,1,0],{extrapolateLeft:'clamp',extrapolateRight:'clamp'})}}>
      <Paper style={{inset:0,background:C.green}}>
        <Type name="Foreign net buy label" style={{left:38,top:33,fontSize:32,color:C.ink,letterSpacing:2}}>NET BUY ASING</Type>
        <Type name="Foreign net buy amount" style={{left:32,top:99,fontSize:120,fontFamily:'Impact',fontWeight:400,color:C.ink,letterSpacing:-2}}>Rp1,01 T</Type>
        <Type name="Foreign inflow date" style={{left:40,top:259,fontSize:24,fontWeight:400,color:C.ink}}>27 NOV 2026</Type>
      </Paper>
    </Interactive.Div>

    {/* The oversized foreground sheet interrupts the market composition. */}
    <Interactive.Div name="Calendar foreground interruption" style={{position:'absolute',left:175,top:350,width:730,height:990,transformOrigin:'50% 50%',zIndex:2,
      translate:interpolate(frame,[438,455,473,495,665,678,695],['650px 1500px','-30px 90px','0px 0px','0px 0px','0px 0px','30px -80px','120px -1600px'],{extrapolateLeft:'clamp',extrapolateRight:'clamp'}),
      scale:interpolate(frame,[438,456,482],[2.4,1.65,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp',easing:Easing.bezier(0.18,0.75,0.25,1)}),
      rotate:interpolate(frame,[438,455,479,495,665,695],['25deg','-10deg','3deg','-3deg','-3deg','8deg'],{extrapolateLeft:'clamp',extrapolateRight:'clamp'}),
      opacity:interpolate(frame,[437,438],[0,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp'})}}>
      <Paper style={{inset:0}}>
        <div style={{position:'absolute',inset:'0 0 auto',height:120,background:C.red}}/>
        <Type name="Calendar warning" style={{left:44,top:38,fontSize:39,letterSpacing:3}}>JANGAN BURU-BURU</Type>
        <Type name="Tomorrow anchor" style={{left:48,top:170,fontSize:35,letterSpacing:4,color:C.ink,
          opacity:interpolate(frame,[526,541],[0,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp'})}}>BESOK</Type>
        <Type name="November day" style={{left:45,top:225,fontSize:320,fontFamily:'Impact',fontWeight:400,color:C.ink,letterSpacing:-5}}>30</Type>
        <Type name="November year" style={{left:55,top:570,fontSize:71,color:C.ink}}>NOV 2026</Type>
        <div style={{position:'absolute',left:49,right:49,top:689,height:2,background:C.ink,opacity:0.25}}/>
        <Type name="Market test" style={{left:52,top:731,fontSize:33,color:C.ink}}>UJIAN PASAR</Type>
        <Interactive.Div name="MSCI official identity field" style={{position:'absolute',left:48,top:796,width:634,height:142,background:C.ink,
          clipPath:`inset(0 ${interpolate(frame,[622,642],[100,0],{extrapolateLeft:'clamp',extrapolateRight:'clamp'})}% 0 0)`}}>
          <Img src={asset('source/identity/msci-official-white.svg')} style={{position:'absolute',left:40,top:32,width:255,height:78,objectFit:'contain'}}/>
        </Interactive.Div>
      </Paper>
    </Interactive.Div>

    <Interactive.Div name="Investigation handoff" style={{position:'absolute',left:150,top:540,width:780,height:470,zIndex:1,
      opacity:interpolate(frame,[676,687],[0,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp'})}}>
      <Type name="Investigation qualification" style={{left:7,top:0,fontSize:40,letterSpacing:7,color:C.red}}>DUGAAN MANIPULASI</Type>
      <Type name="DSSA investigation return" style={{left:0,top:95,fontSize:235,fontFamily:'Impact',fontWeight:400,color:C.paper}}>DSSA</Type>
    </Interactive.Div>
  </AbsoluteFill>;
};
