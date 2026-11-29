import {AbsoluteFill, Html5Audio, Img, Sequence, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import captions from '../analysis/captions.json';
import inputs from '../inputs.json';
import {asset, Backdrop, base, C, move, useTime} from './Design';
import {America, Investor, Opening, RateGap, TwoPressures} from './OpeningAndInvestor';
import {Closing, Corporate, Exporters, Imbalance, Msci, Wangsit} from './DollarFlows';

// Captions remain driven by the retained ASR JSON, editable in source.
const Captions = () => {
  const frame=useCurrentFrame();const {fps}=useVideoConfig();const ms=frame/fps*1000;
  const i=captions.findIndex(w=>ms>=w.startMs&&ms<w.endMs);if(i<0)return null;
  const start=Math.floor(i/5)*5;
  return <div style={{position:'absolute',left:90,top:1600,width:900,textAlign:'center',fontSize:44,lineHeight:1.5,fontWeight:600}}>
    <span style={{background:'#080A08',padding:'12px 10px',boxDecorationBreak:'clone'}}>{captions.slice(start,start+5).map((w,j)=><span key={w.startMs} style={{padding:'4px 3px',color:start+j===i?C.ink:C.paper,background:start+j===i?C.green:'transparent'}}>{w.text}</span>)}</span>
  </div>;
};

const Sound = ({src,volume=0.12}:{src:string;volume?:number}) => <Html5Audio src={staticFile(`audio/sfx-kit-main/sounds/${src}`)} volume={volume}/>;

// The dollar focal point survives the investor-to-US chapter handoff.
const DollarHandoff = () => {
  const t=useTime();
  return <div style={{position:'absolute',left:move(t,0.4,1.7,90,780),top:move(t,0.4,1.7,850,380),fontSize:move(t,0.4,1.7,100,82),fontWeight:800,color:C.green,opacity:move(t,0,0.35)*(1-move(t,1.6,2.4)),textShadow:'0 20px 25px #000'}}>USD</div>;
};

export const RupiahPart1 = () => {
  const {fps}=useVideoConfig();
  return <AbsoluteFill style={{overflow:'hidden',fontFamily:'Arial, sans-serif',fontVariantNumeric:'tabular-nums',color:C.paper}}>
    <Backdrop/>
    <Html5Audio src={staticFile(`${base}${inputs.audio}`)}/>
    <Sequence name="01 BI, Asia and JISDOR" durationInFrames={Math.round(14.22*fps)}><Opening/></Sequence>
    <Sequence name="02 Two pressures" from={Math.round(14.22*fps)} durationInFrames={Math.round(22.6*fps)-Math.round(14.22*fps)}><TwoPressures/></Sequence>
    <Sequence name="03-05 Investor return and currency conversion" from={Math.round(22.6*fps)} durationInFrames={Math.round(64.1*fps)-Math.round(22.6*fps)}><Investor/></Sequence>
    <Sequence name="06 America PCE and growth" from={Math.round(63.6*fps)} durationInFrames={Math.round(80.14*fps)-Math.round(63.6*fps)}><America/></Sequence>
    <Sequence name="07 Conditional policy gap" from={Math.round(80.14*fps)} durationInFrames={Math.round(91.4*fps)-Math.round(80.14*fps)}><RateGap/></Sequence>
    <Sequence name="08 Corporate dollar obligations" from={Math.round(90.9*fps)} durationInFrames={Math.round(105.3*fps)-Math.round(90.9*fps)}><Corporate/></Sequence>
    <Sequence name="09 MSCI conditional conversion" from={Math.round(104.8*fps)} durationInFrames={Math.round(114.68*fps)-Math.round(104.8*fps)}><Msci/></Sequence>
    <Sequence name="10 Dollar demand and supply" from={Math.round(114.68*fps)} durationInFrames={Math.round(120.14*fps)-Math.round(114.68*fps)}><Imbalance/></Sequence>
    <Sequence name="11 Export receipts versus conversion" from={Math.round(120.14*fps)} durationInFrames={Math.round(133.92*fps)-Math.round(120.14*fps)}><Exporters/></Sequence>
    <Sequence name="12 Wangsit" from={Math.round(133.92*fps)} durationInFrames={Math.round(146.42*fps)-Math.round(133.92*fps)}><Wangsit/></Sequence>
    <Sequence name="13 BI next episode" from={Math.round(146.42*fps)} durationInFrames={4696-Math.round(146.42*fps)}><Closing/></Sequence>
    <Sequence name="Dollar attention handoff" from={Math.round(62.8*fps)} durationInFrames={Math.round(2.4*fps)}><DollarHandoff/></Sequence>
    <Sequence name="Article paper" from={Math.round(3.8*fps)}><Sound src="foley/foley-paper-slide.wav"/></Sequence>
    <Sequence name="Capital conversion" from={Math.round(39.2*fps)}><Sound src="money/money-notes.wav" volume={0.09}/></Sequence>
    <Sequence name="Investment gain" from={Math.round(44.4*fps)}><Sound src="money/money-card-tap.wav"/></Sequence>
    <Sequence name="USD exit" from={Math.round(50.6*fps)}><Sound src="foley/foley-card-slide.wav" volume={0.09}/></Sequence>
    <Sequence name="Corporate source" from={Math.round(91.1*fps)}><Sound src="foley/foley-paper-touch.wav"/></Sequence>
    <Img src={asset('source/brand/logo-dukun-bursa-white.png')} style={{position:'absolute',left:90,top:95,width:190}}/>
    <Captions/>
  </AbsoluteFill>;
};
