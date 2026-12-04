import {AbsoluteFill, Easing, Img, Interactive, interpolate, useCurrentFrame} from 'remotion';
import {C, asset, Paper, Type} from '../shared/Art';

const clamp = {extrapolateLeft:'clamp', extrapolateRight:'clamp'} as const;
const arrive = {...clamp, easing:Easing.bezier(.16,1,.3,1)};
const observations = [
  {date:'20 NOV',value:18278}, {date:'23 NOV',value:18223},
  {date:'24 NOV',value:18204}, {date:'25 NOV',value:18303},
  {date:'26 NOV',value:18390}, {date:'27 NOV',value:18375},
];
const x = (i:number) => 225 + i * 130;
const y = (value:number) => 350 - (value - 18200) * 1.25;

export const T05 = () => {
  const frame = useCurrentFrame();
  return <AbsoluteFill style={{overflow:'hidden'}}>
    <Interactive.Div name="Two separate MSCI horizons" style={{position:'absolute',inset:0,
      opacity:interpolate(frame,[0,14,254,278],[0,1,1,0],clamp),
      scale:interpolate(frame,[0,70,254,286],[1.12,1,1,.87],arrive),
      translate:interpolate(frame,[254,286],['0px 0px','-200px -120px'],arrive),
      filter:`blur(${interpolate(frame,[254,280],[0,7],clamp)}px)`}}>
      <Type name="Distinction headline" style={{left:90,top:275,fontSize:57}}>DUA PROSES<br/><span style={{color:C.green}}>BERBEDA.</span></Type>
      <Type name="Current rebalance title" style={{left:110,top:493,fontSize:38,color:C.green,
        opacity:interpolate(frame,[28,43],[0,1],clamp)}}>REBALANCING INDEKS</Type>
      <svg width="1080" height="1450" style={{position:'absolute',inset:0}}>
        <line x1="117" y1="635" x2={interpolate(frame,[30,67],[117,490],arrive)} y2="635" stroke={C.green} strokeWidth="5"/>
        <circle cx="117" cy="635" r="9" fill={C.green} opacity={interpolate(frame,[30,38],[0,1],clamp)}/>
        <circle cx="490" cy="635" r="11" fill={C.green} opacity={interpolate(frame,[57,68],[0,1],clamp)}/>
        <line x1="117" y1="980" x2={interpolate(frame,[83,190],[117,916],{...clamp,easing:Easing.bezier(.4,0,.2,1)})} y2="980" stroke={C.paper} strokeWidth="4" strokeDasharray="13 10"/>
        <circle cx="117" cy="980" r="9" fill={C.paper} opacity={interpolate(frame,[80,90],[0,1],clamp)}/>
        <circle cx="916" cy="980" r="13" fill={C.ink} stroke={C.paper} strokeWidth="4" opacity={interpolate(frame,[180,196],[0,1],clamp)}/>
      </svg>
      <Type name="Rebalancing implementation date" style={{left:110,top:555,fontSize:53,
        opacity:interpolate(frame,[36,55],[0,1],clamp)}}>30 NOV 2026</Type>
      <Type name="Country classification consultation" style={{left:110,top:766,fontSize:35,
        opacity:interpolate(frame,[78,98],[0,1],clamp)}}>KONSULTASI STATUS NEGARA</Type>
      <Type name="Emerging to standalone proposal" style={{left:110,top:827,fontSize:49,
        opacity:interpolate(frame,[91,111],[0,1],clamp),
        translate:interpolate(frame,[91,111],['0px 16px','0px 0px'],arrive)}}>EM → Standalone</Type>
      <Type name="Not final decision qualification" style={{left:110,top:905,fontSize:29,color:C.green,
        opacity:interpolate(frame,[94,108],[0,1],clamp)}}>BELUM KEPUTUSAN FINAL</Type>
      <Paper style={{left:430,top:1045,width:535,height:226,
        rotate:interpolate(frame,[158,188],['4deg','-2deg'],arrive),
        translate:interpolate(frame,[158,188],['100px 25px','0px 0px'],arrive),
        opacity:interpolate(frame,[158,176],[0,1],clamp)}}>
        <Type name="Decision deadline qualifier" style={{left:27,top:28,fontSize:29,color:C.ink}}>PALING LAMBAT</Type>
        <Type name="June 2027 deadline" style={{left:27,top:79,fontSize:59,fontFamily:'Impact',color:C.ink}}>30 JUN 2027</Type>
        <Type name="Consultation deadline scope" style={{left:27,top:162,fontSize:24,color:C.ink}}>PENGUMUMAN KEPUTUSAN</Type>
      </Paper>
    </Interactive.Div>

    <Interactive.Div name="JISDOR focus and chart" style={{position:'absolute',inset:0,
      opacity:interpolate(frame,[254,279,506,519],[0,1,1,0],clamp),
      translate:interpolate(frame,[254,293,506,519],['150px 70px','0px 0px','0px 0px','-110px 0px'],arrive),
      scale:interpolate(frame,[254,305,506,519],[.93,1,1,1.04],arrive)}}>
      <Type name="JISDOR observation date" style={{left:92,top:292,fontSize:39,letterSpacing:2}}>JISDOR · 27 NOV 2026</Type>
      <Type name="Rupiah pressure headline" style={{left:92,top:365,fontSize:60}}>RUPIAH</Type>
      <div style={{position:'absolute',left:435,top:466,width:545,height:250,
        rotate:interpolate(frame,[254,301,328],['14deg','-10deg','-7deg'],arrive),
        translate:interpolate(frame,[254,293],['190px 80px','0px 0px'],{...clamp,easing:Easing.bezier(.18,.8,.25,1)}),
        filter:'drop-shadow(10px 27px 16px #000a)',
        opacity:interpolate(frame,[254,273],[0,1],clamp)}}>
        <Img src={asset('source/currency/Rupiah_100000.png')} style={{width:545,height:250}}/>
      </div>
      <Type name="Exact JISDOR value without count up" style={{left:85,top:660,fontSize:169,fontFamily:'Impact',letterSpacing:-3,
        opacity:interpolate(frame,[344,361],[0,1],clamp),
        translate:interpolate(frame,[344,366],['0px 24px','0px 0px'],arrive)}}>18.375</Type>
      <Type name="Rupiah per USD unit" style={{left:100,top:842,fontSize:32,color:C.green,
        opacity:interpolate(frame,[352,369],[0,1],clamp)}}>RUPIAH PER USD</Type>
      <Interactive.Div name="Six supplied daily observations" style={{position:'absolute',left:0,top:938,
        opacity:interpolate(frame,[291,313],[0,1],clamp)}}>
        <svg width="1000" height="432" style={{overflow:'visible',fontFamily:'Arial'}}>
          {[18200,18300,18400].map(tick => <g key={tick}>
            <line x1="215" y1={y(tick)} x2="915" y2={y(tick)} stroke={C.muted} strokeOpacity=".25" strokeDasharray="5 8"/>
            <text x="90" y={y(tick)+8} fill={C.muted} fontSize="22">{tick.toLocaleString('id-ID')}</text>
          </g>)}
          {observations.map((point,i) => <g key={point.date} opacity={interpolate(frame,[309+i*12,319+i*12],[0,1],clamp)}>
            {i>0 && <line x1={x(i-1)} y1={y(observations[i-1].value)} x2={x(i)} y2={y(point.value)} stroke={C.green} strokeWidth="4"/>}
            <circle cx={x(i)} cy={y(point.value)} r={i===5?9:6} fill={C.green}/>
            <text x={x(i)} y={y(point.value)-22} fill={i===5?C.green:C.paper} fontSize="25" textAnchor="middle" fontWeight="700">{point.value.toLocaleString('id-ID')}</text>
            <text x={x(i)} y="399" fill={C.paper} fontSize="24" textAnchor="middle">{point.date}</text>
          </g>)}
        </svg>
      </Interactive.Div>
      <Type name="Chart source and date range" style={{left:100,top:1385,fontSize:25,color:C.muted,
        opacity:interpolate(frame,[367,386],[0,1],clamp)}}>JISDOR · 20–27 NOV 2026</Type>
    </Interactive.Div>
  </AbsoluteFill>;
};
