import {AbsoluteFill,Html5Audio,Img,Sequence,staticFile} from 'remotion';
import {T01} from './sequences/T01-Paradox';
import {T02} from './sequences/T02-Investigation';
import {T03} from './sequences/T03-Reform';
import {T04} from './sequences/T04-Rebalance';
import {T05} from './sequences/T05-Rupiah';
import {Backdrop,C,asset} from './shared/Art';
import {CaptionOverlay} from './shared/CaptionOverlay';
import {Soundtrack} from './shared/Soundtrack';

export const IhsgPersimpangan = () => <AbsoluteFill style={{overflow:'hidden',fontFamily:'Arial',color:C.paper}}>
  <Backdrop/>
  <Html5Audio src={staticFile('episodes/010-ihsg-di-persimpangan/input/01a22556-07c3-7004-bf7d-8b37792814a0-1795922902595-36fb995c-088e-489e-bae4-4b5eaaa25302-mono.wav')}/>
  <Soundtrack/>
  {/* Ticket scenes are integrated here by Main Agent as workers return. */}
  <Sequence name="01 Paradox and warning" from={0} durationInFrames={696}><T01/></Sequence>
  <Sequence name="02 Investigation" from={696} durationInFrames={800}><T02/></Sequence>
  <Sequence name="03 Reform and free float" from={1496} durationInFrames={467}><T03/></Sequence>
  <Sequence name="04 MSCI index and portfolio" from={1963} durationInFrames={998}><T04/></Sequence>
  <Sequence name="05 Consultation and JISDOR" from={2961} durationInFrames={519}><T05/></Sequence>
  <Img src={asset('source/brand/logo-dukun-bursa-white.png')} style={{position:'absolute',left:82,top:82,width:172}}/>
  <CaptionOverlay/>
</AbsoluteFill>;
