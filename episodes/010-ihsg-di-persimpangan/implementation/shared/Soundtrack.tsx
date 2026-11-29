import {Html5Audio,Sequence,interpolate,staticFile} from 'remotion';

const Sound = ({file,volume=0.11}:{file:string;volume?:number}) => <Html5Audio src={staticFile(`audio/sfx-kit-main/sounds/${file}`)} volume={volume}/>;
export const Soundtrack=()=> <>
  <Html5Audio src={staticFile('audio/backgorund-music/gentle-marimba-documentary-background.mp3')} volume={f=>interpolate(f,[0,45,5060,5135],[0,0.035,0.035,0],{extrapolateLeft:'clamp',extrapolateRight:'clamp'})}/>
  <Sequence name="Calendar warning paper" from={438} durationInFrames={90}><Sound file="everyday-props/props-page-turn.wav"/></Sequence>
  <Sequence name="Investigation paper" from={700} durationInFrames={90}><Sound file="foley/foley-paper-slide.wav" volume={0.09}/></Sequence>
  <Sequence name="Rebalance calendar" from={1963} durationInFrames={90}><Sound file="everyday-props/props-page-turn.wav" volume={0.1}/></Sequence>
  <Sequence name="Portfolio adjustment" from={2530} durationInFrames={90}><Sound file="money/money-card-tap.wav" volume={0.09}/></Sequence>
  <Sequence name="Rupiah focus handoff" from={3215} durationInFrames={90}><Sound file="whooshes/whoosh-medium-soft.wav" volume={0.08}/></Sequence>
  <Sequence name="Wangsit punctuation" from={4307} durationInFrames={90}><Sound file="foley/foley-paper-slide.wav" volume={0.09}/></Sequence>
</>;
