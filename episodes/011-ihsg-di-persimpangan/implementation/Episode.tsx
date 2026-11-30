import {AbsoluteFill,Html5Audio,Img,Sequence,staticFile,useCurrentFrame} from 'remotion';
import {T01} from './sequences/T01-Paradox';
import {T02} from './sequences/T02-Investigation';
import {T03} from './sequences/T03-Reform';
import {T04} from './sequences/T04-Rebalance';
import {T05} from './sequences/T05-Portfolio';
import {T06} from './sequences/T06-Macro';
import {T07} from './sequences/T07-Energy';
import {T08} from './sequences/T08-Wangsit';
import {Backdrop,C,asset} from './shared/Art';
import {CaptionOverlay} from './shared/CaptionOverlay';
import {Soundtrack} from './shared/Soundtrack';
const PersistentLogo=()=>{
 const frame=useCurrentFrame();
 return frame<5164?<Img src={asset('source/brand/logo-dukun-bursa-white.png')} style={{position:'absolute',left:80,top:80,width:170}}/>:null;
};
export const IhsgEpisode11=()=> <AbsoluteFill style={{overflow:'hidden',fontFamily:'Arial,sans-serif',color:C.paper,fontVariantNumeric:'tabular-nums'}}>
 <Backdrop/>
 <Html5Audio src={staticFile('episodes/011-ihsg-di-persimpangan/input/01a227a2-77db-7005-acc1-84e179db1ad0-1795961469378-ee0f9433-81c4-41a8-8911-dcf8dc94b6c1-mono.wav')}/>
 {/* TICKETS */}
 <Soundtrack/>
 <Sequence name="01 Paradox and warning" durationInFrames={716}><T01/></Sequence>
 <Sequence name="02 DSSA investigation" from={716} durationInFrames={809}><T02/></Sequence>
 <Sequence name="03 Reform and free float" from={1525} durationInFrames={464}><T03/></Sequence>
 <Sequence name="04 MSCI membership changes" from={1989} durationInFrames={566}><T04/></Sequence>
 <Sequence name="05 Portfolio and consultation" from={2555} durationInFrames={685}><T05/></Sequence>
 <Sequence name="06 Rupiah and global macro" from={3240} durationInFrames={542}><T06/></Sequence>
 <Sequence name="07 Jobs and energy pressure" from={3782} durationInFrames={641}><T07/></Sequence>
 <Sequence name="08 Wangsit and closing" from={4423} durationInFrames={808}><T08/></Sequence>
 <PersistentLogo/>
 <CaptionOverlay/>
 </AbsoluteFill>;
