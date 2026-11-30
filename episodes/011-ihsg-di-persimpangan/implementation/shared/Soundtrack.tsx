import {Html5Audio,Sequence,interpolate} from 'remotion';
import {asset} from './Art';

const Cue=({file,volume=.075}:{file:string;volume?:number})=><Html5Audio src={asset(`source/audio/${file}`)} volume={volume}/>;
export const Soundtrack=()=> <>
 <Html5Audio src={asset('source/audio/gentle-marimba-documentary-background.mp3')} volume={f=>interpolate(f,[0,45,4930,5120],[0,.028,.028,0],{extrapolateLeft:'clamp',extrapolateRight:'clamp'})}/>
 <Sequence name="Warning calendar paper" from={491} durationInFrames={75}><Cue file="props-page-turn.wav"/></Sequence>
 <Sequence name="Investigation paper" from={716} durationInFrames={75}><Cue file="foley-paper-slide.wav"/></Sequence>
 <Sequence name="Closing rebalance calendar" from={1989} durationInFrames={75}><Cue file="props-page-turn.wav"/></Sequence>
 <Sequence name="Portfolio adjustment" from={2555} durationInFrames={75}><Cue file="money-card-tap.wav"/></Sequence>
 <Sequence name="Rupiah focus" from={3240} durationInFrames={75}><Cue file="whoosh-medium-soft.wav" volume={.06}/></Sequence>
 <Sequence name="Wangsit paper punctuation" from={4423} durationInFrames={75}><Cue file="foley-paper-slide.wav" volume={.06}/></Sequence>
</>;
