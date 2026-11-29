import {AbsoluteFill,Html5Audio,Img,interpolate,Loop,Sequence,staticFile,useCurrentFrame,useVideoConfig} from 'remotion';
import captions from '../analysis/captions.json';
import inputs from '../inputs.json';
import {D,file,OUT,phase} from './RedesignArt';
import {NewInvestor,NewOpening,NewPressures} from './RedesignInvestor';
import {NewAmerica,NewClosing,NewCorporate,NewExporters,NewGap,NewImbalance,NewMsci,NewWangsit} from './RedesignChapters';

const SpokenCaptions=()=>{
  const frame=useCurrentFrame();const {fps}=useVideoConfig();const ms=frame/fps*1000;
  const i=captions.findIndex(w=>ms>=w.startMs&&ms<w.endMs);
  if(i<0)return null;
  const start=Math.floor(i/5)*5;
  return <div style={{position:'absolute',left:90,top:1660,width:900,fontSize:44,fontWeight:650,lineHeight:1.45,textAlign:'center'}}><span style={{background:'#080C08',padding:'10px 8px',boxDecorationBreak:'clone'}}>{captions.slice(start,start+5).map((w,j)=><span key={w.startMs} style={{padding:'3px 4px',color:start+j===i?D.ink:D.paper,background:start+j===i?D.green:'transparent'}}>{w.text}</span>)}</span></div>;
};

const Identity=()=>{
  const frame=useCurrentFrame();const {fps}=useVideoConfig();
  return <Img src={file('source/brand/logo-dukun-bursa-white.png')} style={{position:'absolute',left:80,top:90,width:180,filter:'drop-shadow(0 3px 4px #000)',opacity:1-phase(frame/fps,154.4,155,OUT)}}/>;
};
const Cue=({src,volume=.09}:{src:string;volume?:number})=><Html5Audio src={staticFile(`audio/sfx-kit-main/sounds/${src}`)} volume={volume}/>;

export const RupiahPart1Redesign=()=>{
  const {fps}=useVideoConfig();
  return <AbsoluteFill style={{background:D.ink,color:D.paper,overflow:'hidden',fontFamily:'Arial,sans-serif',fontVariantNumeric:'tabular-nums'}}>
    <Html5Audio src={staticFile(`episodes/009-misteri-kejatuhan-rupiah-part-1/${inputs.audio}`)}/>
    <Loop durationInFrames={4186}>
      <Html5Audio src={staticFile('audio/backgorund-music/sound4stock-marimba-cinematic-background-473499.mp3')} volume={(f) => 0.05 * interpolate(f, [0, 30, 4156, 4186], [0, 1, 1, 0], {extrapolateLeft:'clamp', extrapolateRight:'clamp'})}/>
    </Loop>
    <Sequence name="Redesign 01 / incentive, source and JISDOR" durationInFrames={Math.round(14.22*fps)}><NewOpening/></Sequence>
    <Sequence name="Redesign 02 / pressure origins" from={Math.round(14.22*fps)} durationInFrames={Math.round(22.6*fps)-Math.round(14.22*fps)}><NewPressures/></Sequence>
    <Sequence name="Redesign 03-05 / continuous investor camera journey" from={Math.round(22.6*fps)} durationInFrames={Math.round(63.6*fps)-Math.round(22.6*fps)}><NewInvestor/></Sequence>
    <Sequence name="Redesign 06 / inflation and growth" from={Math.round(63.6*fps)} durationInFrames={Math.round(80.14*fps)-Math.round(63.6*fps)}><NewAmerica/></Sequence>
    <Sequence name="Redesign 07 / relative policy gap" from={Math.round(80.14*fps)} durationInFrames={Math.round(90.9*fps)-Math.round(80.14*fps)}><NewGap/></Sequence>
    <Sequence name="Redesign 08 / source focus and corporate obligations" from={Math.round(90.9*fps)} durationInFrames={Math.round(104.8*fps)-Math.round(90.9*fps)}><NewCorporate/></Sequence>
    <Sequence name="Redesign 09 / conditional conversion" from={Math.round(104.8*fps)} durationInFrames={Math.round(114.68*fps)-Math.round(104.8*fps)}><NewMsci/></Sequence>
    <Sequence name="Redesign 10 / dollar imbalance" from={Math.round(114.68*fps)} durationInFrames={Math.round(120.14*fps)-Math.round(114.68*fps)}><NewImbalance/></Sequence>
    <Sequence name="Redesign 11 / exporter receipts" from={Math.round(120.14*fps)} durationInFrames={Math.round(133.92*fps)-Math.round(120.14*fps)}><NewExporters/></Sequence>
    <Sequence name="Redesign 12 / Wangsit" from={Math.round(133.92*fps)} durationInFrames={Math.round(146.42*fps)-Math.round(133.92*fps)}><NewWangsit/></Sequence>
    <Sequence name="Redesign 13 / next part and identity exit" from={Math.round(146.42*fps)} durationInFrames={4696-Math.round(146.42*fps)}><NewClosing/></Sequence>
    <Sequence name="Source reveal cue" from={Math.round(3.55*fps)}><Cue src="foley/foley-paper-slide.wav"/></Sequence>
    <Sequence name="Capital changes currency" from={Math.round(39.2*fps)}><Cue src="money/money-notes.wav"/></Sequence>
    <Sequence name="Assumed gain cue" from={Math.round(43.3*fps)}><Cue src="money/money-card-tap.wav" volume={.1}/></Sequence>
    <Sequence name="FX camera departure" from={Math.round(49*fps)}><Cue src="foley/foley-card-slide.wav"/></Sequence>
    <Sequence name="Corporate source cue" from={Math.round(90.9*fps)}><Cue src="foley/foley-paper-touch.wav"/></Sequence>
    <Identity/>
    <SpokenCaptions/>
  </AbsoluteFill>;
};

