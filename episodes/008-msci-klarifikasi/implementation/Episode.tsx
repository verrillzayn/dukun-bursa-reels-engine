import {AbsoluteFill, Html5Audio, Img, Loop, Sequence, staticFile, useCurrentFrame, useVideoConfig, interpolate} from 'remotion';
import captions from '../analysis/captions.json';
import {Backdrop, Mechanism} from './MechanismSample';
import {Opening, Report, Optimism, Article, Benchmark, MarketClose, Fx, Calendar, Reform, Closing} from './Choreography';

const base = 'episodes/008-msci-klarifikasi/';
const paper = '#F2F0E8';
const accent = '#A5CA58';
const audio = 'audio/sfx-kit-main/sounds/';

const Sound = ({src, volume = 0.2}: {src: string; volume?: number}) => <Html5Audio src={staticFile(`${audio}${src}`)} volume={volume}/>;

const Captions = () => {
  const frame=useCurrentFrame();const {fps}=useVideoConfig();const ms=frame/fps*1000;
  const i=captions.findIndex(w=>ms>=w.startMs&&ms<w.endMs);if(i<0)return null;
  const page=captions.slice(Math.floor(i/5)*5,Math.floor(i/5)*5+5);
  return <div style={{position:'absolute',left:90,top:1595,width:900,textAlign:'center',fontSize:46,lineHeight:1.5}}><span style={{background:'#080A08',padding:'10px 12px',boxDecorationBreak:'clone'}}>{page.map(w=><span key={w.startMs} style={{padding:'3px 2px',color:ms>=w.startMs&&ms<w.endMs?'#10150F':paper,background:ms>=w.startMs&&ms<w.endMs?accent:'transparent'}}>{w.text}</span>)}</span></div>;
};

export const MsciKlarifikasiReview = () => {
  const {fps}=useVideoConfig();
  return <AbsoluteFill style={{overflow:'hidden',fontFamily:'Arial',color:paper}}>
    <Backdrop/>
    <Img src={staticFile(`${base}assets/source/brand/logo-dukun-bursa-white.png`)} style={{position:'absolute',left:90,top:95,width:190}}/>
    <Html5Audio src={staticFile(`${base}input/01a20dc2-917e-7000-b7cc-d1f935b2d3e8-1795527331470-e7a924ff-e033-41d7-9e43-4de812fe759d-mono.wav`)}/>
    <Loop durationInFrames={4186}>
      <Html5Audio src={staticFile('audio/backgorund-music/sound4stock-marimba-cinematic-background-473499.mp3')} volume={(f) => 0.05 * interpolate(f, [0, 30, 4156, 4186], [0, 1, 1, 0], {extrapolateLeft:'clamp', extrapolateRight:'clamp'})}/>
    </Loop>
    <Sequence from={Math.round(8.6*fps)}><Sound src="whooshes/whoosh-medium-soft.wav" volume={0.16}/></Sequence>
    <Sequence from={Math.round(17.2*fps)}><Sound src="everyday-props/props-page-turn.wav" volume={0.18}/></Sequence>
    <Sequence from={Math.round(36.6*fps)}><Sound src="foley/foley-paper-slide.wav" volume={0.18}/></Sequence>
    <Sequence from={Math.round(39.5*fps)}><Sound src="writing-and-drawing/writing-marker-draw.wav" volume={0.13}/></Sequence>
    <Sequence from={Math.round(55.4*fps)}><Sound src="whooshes/whoosh-slow-soft.wav" volume={0.16}/></Sequence>
    <Sequence from={Math.round(63.2*fps)}><Sound src="money/money-card-tap.wav" volume={0.16}/></Sequence>
    <Sequence from={Math.round(86.2*fps)}><Sound src="whooshes/whoosh-medium-soft.wav" volume={0.15}/></Sequence>
    <Sequence from={Math.round(97*fps)}><Sound src="foley/foley-paper-touch.wav" volume={0.14}/></Sequence>
    <Sequence from={Math.round(103.2*fps)}><Sound src="everyday-props/props-page-turn.wav" volume={0.15}/></Sequence>
    <Sequence name="01 Market reversal" durationInFrames={Math.round(17.26*fps)}><Opening/></Sequence>
    <Sequence name="02 Reported optimism" from={Math.round(17.26*fps)} durationInFrames={Math.round(11.24*fps)}><Report/></Sequence>
    <Sequence name="03 Intraday optimism" from={Math.round(28.5*fps)} durationInFrames={Math.round(8.1*fps)}><Optimism/></Sequence>
    <Sequence name="04 MSCI clarification" from={Math.round(36.6*fps)} durationInFrames={Math.round(10.4*fps)}><Article/></Sequence>
    <Sequence name="05 Global benchmark" from={Math.round(47*fps)} durationInFrames={Math.round(8.4*fps)}><Benchmark/></Sequence>
    <Sequence name="06-08 Approved membership portfolio FX mechanism" from={Math.round(55.4*fps)} durationInFrames={Math.round(30.8*fps)}><Mechanism/></Sequence>
    <Sequence name="09 IHSG close" from={Math.round(86.2*fps)} durationInFrames={Math.round(10.8*fps)}><MarketClose/></Sequence>
    <Sequence name="10 Rupiah snapshot" from={Math.round(97*fps)} durationInFrames={Math.round(6.2*fps)}><Fx/></Sequence>
    <Sequence name="11 Proposal timeline" from={Math.round(103.2*fps)} durationInFrames={Math.round(11.2*fps)}><Calendar/></Sequence>
    <Sequence name="12 Reform evidence" from={Math.round(114.4*fps)} durationInFrames={Math.round(8.4*fps)}><Reform/></Sequence>
    <Sequence name="13 Evidence payoff" from={Math.round(122.8*fps)}><Closing/></Sequence>
    <Captions/>
  </AbsoluteFill>;
};
