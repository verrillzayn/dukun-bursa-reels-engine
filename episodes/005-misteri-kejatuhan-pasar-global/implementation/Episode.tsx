/** biome-ignore-all assist/source/organizeImports: explanation */
/** biome-ignore-all lint/a11y/noSvgWithoutTitle: explanation */
import type {CSSProperties, ReactNode} from 'react';
import {AbsoluteFill, Html5Audio, Easing, Img, Interactive, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import captions from '../analysis/captions.json';
import {SampleVisuals} from './ValuationSample';
import {OpeningRevision, MarketAtmosphere} from './OpeningRevision';
import {ContextRevision, TreasuryPaper} from './ContextRevision';

const BG = '#111410';
const FG = '#F2F0E8';
const MUTED = '#AFB7AA';
const OLIVE = '#A5CA58';
const RED = '#D98A77';
const EP = 'episodes/005-misteri-kejatuhan-pasar-global';
const ease = {easing: Easing.bezier(0.65, 0, 0.25, 1), extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const pos: CSSProperties = {position: 'absolute', margin: 0};
const fade = (t: number, a: number, b = a + 0.55) => interpolate(t, [a, b], [0, 1], ease);
const sfx = 'audio/sfx-kit-main/sounds';

const AudioCues = () => {
  const {fps, durationInFrames} = useVideoConfig();
  const musicVolume = (frame: number) => interpolate(frame, [0, fps, durationInFrames - fps, durationInFrames], [0, 0.07, 0.07, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const whooshes = [2.4, 8.55, 11.7, 15.1, 29.6, 36.6, 41.28, 47.3, 55.1, 60.3, 66.7, 82.7, 91.37, 98.2, 104.3];
  return <>
    <Html5Audio name="Low background music, 0.2 percent gain" src={staticFile('audio/backgorund-music/sound4stock-marimba-cinematic-background-473499.mp3')} volume={musicVolume}/>
    {whooshes.map((seconds, index) => <Sequence key={seconds} name={`Soft visual handoff ${index + 1}`} from={Math.round(seconds * fps)} durationInFrames={Math.ceil(0.72 * fps)}><Html5Audio src={staticFile(`${sfx}/whooshes/whoosh-medium-soft.wav`)} volume={0.18}/></Sequence>)}
    <Sequence name="IMF excerpt highlight marker" from={Math.round(92.67 * fps)} durationInFrames={Math.ceil(0.55 * fps)}><Html5Audio src={staticFile(`${sfx}/writing-and-drawing/writing-highlighter.wav`)} playbackRate={0.85} volume={0.24}/></Sequence>
  </>;
};

const CaptionTrack = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const ms = frame / fps * 1000;
  if (ms >= 47540 && ms < 82920) return null;
  const index = captions.findIndex(w => ms >= w.startMs && ms < w.endMs);
  if (index < 0) return null;
  const page = captions.slice(Math.floor(index / 5) * 5, Math.floor(index / 5) * 5 + 5);
  return <div style={{...pos, left: 90, top: 1585, width: 900, textAlign: 'center', fontSize: 43, lineHeight: 1.5, fontWeight: 500}}>
    <span style={{backgroundColor: BG, padding: '9px 14px', boxDecorationBreak: 'clone'}}>{page.map(w => <span key={w.startMs} style={{color: ms >= w.startMs && ms < w.endMs ? BG : FG, backgroundColor: ms >= w.startMs && ms < w.endMs ? OLIVE : 'transparent'}}>{w.text}</span>)}</span>
  </div>;
};

const Stage = ({x, y, children, opacity = 1}: {x: number; y: number; children: ReactNode; opacity?: number}) => <Interactive.Div style={{...pos, left: x, top: y, width: 900, opacity}}>{children}</Interactive.Div>;

const Closing = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const keys = [0,1.1,8.3,9.07,14.2,14.86,21,21.6,24.3,25,32,32.8,36.4,36.92,38.6,39.24,42.1,44.32];
  const cx = interpolate(t,keys,[3750,3750,3750,3750,3750,3750,3750,3750,3750,3750,3750,4850,4850,5950,5950,7050,7050,7050],ease);
  const cy = interpolate(t,keys,[760,760,760,760,760,760,760,760,760,950,950,760,760,760,760,760,760,760],ease);
  const end = fade(t,42.8,43.7);
  return <AbsoluteFill>
    <MarketAtmosphere t={t+82.92} chapter={t<9?0:t<14.86?3:t<21.6?4:1}/>
    <Interactive.Div name="Return to market, buyer question and part two journey" style={{...pos,width:8000,height:2100,opacity:1-fade(t,42.1,42.8),transformOrigin:'0 0',transform:`translate(${540-cx}px, ${850-cy}px)`}}>
      <Stage x={3300} y={0}>
        <div style={{...pos,top:420,left:40,width:850,opacity:fade(t,24.3,25)}}>
          <div style={{fontFamily:'Georgia',fontSize:102,lineHeight:1.1}}>Siapa yang<br/>mau beli?</div>
          <div style={{fontFamily:'Georgia',fontSize:91,lineHeight:1.15,marginTop:170,color:OLIVE,opacity:fade(t,29,29.6)}}>Di harga<br/>berapa?</div>
          <div style={{fontSize:36,color:MUTED,marginTop:48,opacity:fade(t,30,30.6)}}>Rp900 / saham · ilustrasi</div>
        </div>
      </Stage>
      <Stage x={4400} y={0}><div style={{marginTop:260,fontSize:32,color:OLIVE,letterSpacing:6}}>PART 2</div><div style={{fontFamily:'Georgia',fontSize:160,marginTop:90,clipPath:`inset(${(1-fade(t,32,32.8))*100}% 0 0 0)`}}>The Fed</div><svg width="850" height="360" style={{marginTop:90}}><path d="M60 250 H280 V160 H500 V80 H790" stroke={MUTED} strokeWidth="10" fill="none" pathLength="1" strokeDasharray="1" strokeDashoffset={1-fade(t,33,34)}/><text x="60" y="330" fontSize="30" fill={MUTED}>TINGKAT SUKU BUNGA · KONSEPTUAL</text></svg></Stage>
      <Stage x={5500} y={0}><div style={{marginTop:260,fontSize:32,color:OLIVE,letterSpacing:6}}>PART 2</div><div style={{fontFamily:'Georgia',fontSize:210,marginTop:70}}>AI</div><svg width="850" height="400">{[0,1,2].map(i => <g key={i}>{[0,1,2].map(j => <g key={j}>{i<2 && [0,1,2].map(k=><path key={k} d={`M${150+i*270} ${90+j*100} L${420+i*270} ${90+k*100}`} stroke="#536047" strokeWidth="2" pathLength="1" strokeDasharray="1" strokeDashoffset={1-fade(t,36.92+i*.15,37.5+i*.15)}/>)}<circle cx={150+i*270} cy={90+j*100} r={18*fade(t,36.6+i*.2,37+i*.2)} fill={i===1?OLIVE:FG}/></g>)}</g>)}</svg></Stage>
      <Stage x={6600} y={0}><div style={{marginTop:260,fontSize:32,color:OLIVE,letterSpacing:6}}>PART 2</div><div style={{fontFamily:'Georgia',fontSize:135,marginTop:80}}>Leverage</div><div style={{marginTop:100,fontSize:38,color:MUTED}}>ASET</div><div style={{height:54,width:780,backgroundColor:'#536047',marginTop:22,transformOrigin:'left',scale:`${fade(t,39,39.65)} 1`}}/><div style={{height:54,width:520,backgroundColor:RED,marginTop:22,transformOrigin:'left',scale:`${fade(t,39.3,39.95)} 1`}}/><div style={{fontSize:38,color:RED,marginTop:22}}>UTANG</div><div style={{fontSize:27,color:MUTED,marginTop:65}}>ILUSTRASI HUBUNGAN · TANPA SKALA RASIO</div></Stage>
    </Interactive.Div>
    <Img src={staticFile('brand/logo-dukun-bursa-white.png')} style={{...pos,left:310,top:650,width:460,height:260,objectFit:'contain',opacity:end,scale:interpolate(end,[0,1],[0.9,1])}}/>
    <div style={{...pos,left:90,top:1060,width:900,textAlign:'center',fontSize:34,letterSpacing:7,color:MUTED,opacity:end}}>BERSAMBUNG · PART 2</div>
  </AbsoluteFill>;
};

const BrandMark = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const paperTop=(1-fade(t,91.6,92.26))*1920-fade(t,97.68,98.43)*1920;
  const onPaper=t>=91.6&&t<98.43&&paperTop<115&&paperTop+1920>115;
  return <Img src={staticFile(onPaper ? 'brand/logo-dukun-bursa.png' : 'brand/logo-dukun-bursa-white.png')} style={{...pos,left:82,top:70,width:175,height:90,objectFit:'contain',opacity:1-fade(t,125.02,126.62)}}/>;
};

export const GlobalSelloffReview = () => {
  const {fps} = useVideoConfig();
  return <AbsoluteFill style={{backgroundColor:BG,color:FG,fontFamily:'Arial',overflow:'hidden',fontVariantNumeric:'tabular-nums'}}>
    <Html5Audio name="Original complete narration at 1x" src={staticFile(`${EP}/input/01a2020f-c239-7996-be92-6f1129310ef5-1795331049812-6933c1e3-d26c-46c0-89b1-6c58868eb8d2-mono.wav`)} playbackRate={1}/>
    <AudioCues/>
    <Sequence name="01–06 Market investigation" durationInFrames={Math.round(47.54*fps)}><OpeningRevision/></Sequence>
    <Sequence name="07–11 Preserved revised valuation preview" from={Math.round(47.54*fps)} durationInFrames={Math.round(82.92*fps)-Math.round(47.54*fps)}><SampleVisuals/></Sequence>
    <Sequence name="12–17 Context, Wangsit and part two" from={Math.round(82.92*fps)}><Closing/></Sequence>
    <Sequence name="12?15 Voice cues and parallax Wangsit" from={Math.round(82.92*fps)} durationInFrames={Math.round(25*fps)}><ContextRevision/></Sequence>
    <Sequence name="13 IMF paper slides from dark and returns to dark" from={Math.round(91.6*fps)} durationInFrames={Math.round(6.83*fps)}><TreasuryPaper/></Sequence>
    <BrandMark/>
    <CaptionTrack/>
  </AbsoluteFill>;
};
