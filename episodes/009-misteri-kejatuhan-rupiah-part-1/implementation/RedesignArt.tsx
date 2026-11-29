import type {CSSProperties, ReactNode} from 'react';
import {AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';

export const D={ink:'#101710',paper:'#F0EDE2',green:'#B2CE71',quiet:'#A8B29E',red:'#E58C77'};
export const file=(name:string)=>staticFile(`episodes/009-misteri-kejatuhan-rupiah-part-1/assets/${name}`);
export const OUT=Easing.bezier(0.16,1,0.3,1);
export const TRAVEL=Easing.bezier(0.76,0,0.24,1);
export const EXIT=Easing.bezier(0.65,0,0.95,0.45);
export const LINEAR=Easing.linear;
export const phase=(t:number,a:number,b:number,curve:(n:number)=>number)=>interpolate(t,[a,b],[0,1],{easing:curve,extrapolateLeft:'clamp',extrapolateRight:'clamp'});
export const mix=(a:number,b:number,p:number)=>a+(b-a)*p;
export const useSeconds=()=>{const frame=useCurrentFrame();const {fps}=useVideoConfig();return frame/fps;};

export const Surface=({children,style}:{children?:ReactNode;style?:CSSProperties})=><AbsoluteFill style={{background:D.ink,overflow:'hidden',...style}}>
  <Img src={file('source/textures/Paper003_1K-JPG_Color.jpg')} style={{position:'absolute',inset:-50,width:1180,height:2020,objectFit:'cover',mixBlendMode:'soft-light',filter:'grayscale(1) brightness(.6) contrast(2)',opacity:.65}}/>
  <Img src={file('source/textures/Paper001_1K-JPG_Color.jpg')} style={{position:'absolute',inset:0,width:'100%',height:'100%',mixBlendMode:'screen',opacity:.035,objectFit:'cover'}}/>
  <Img
      src={file('source/brand/bg-1.jpg')}
      style={{position:'absolute',opacity:0.2,left:-40,top:-50,width:1160,height:2020,objectFit:'cover',mixBlendMode:'lighten'}}
    />
  <AbsoluteFill style={{background:'linear-gradient(125deg, transparent 30%, #020703 100%)',opacity:.55}}/>
  {children}
</AbsoluteFill>;

export const Small=({children,style}:{children:ReactNode;style?:CSSProperties})=><div style={{fontSize:30,letterSpacing:2,lineHeight:1.4,color:D.quiet,...style}}>{children}</div>;
export const Cash=({x,y,width=620,angle=-12,opacity=1,blur=0,style}:{x:number;y:number;width?:number;angle?:number;opacity?:number;blur?:number;style?:CSSProperties})=><div style={{position:'absolute',left:x,top:y,width,height:width*.56,rotate:`${angle}deg`,opacity,filter:`blur(${blur}px) drop-shadow(0 16px 4px #0008) drop-shadow(18px 40px 28px #0009)`,...style}}>
  <Img src={file('source/currency/Rupiah_50000.png')} style={{position:'absolute',left:width*.04,top:width*.09,width:width*.95,rotate:'8deg'}}/>
  <Img src={file('source/currency/Rupiah_100000.png')} style={{position:'absolute',left:0,top:0,width}}/>
</div>;

export const View=({children,x=540,y=960,zoom=1,angle=0}:{children:ReactNode;x?:number;y?:number;zoom?:number;angle?:number})=><div style={{position:'absolute',width:2300,height:1920,transformOrigin:'0 0',transform:`translate(${540-x*zoom}px, ${960-y*zoom}px) scale(${zoom}) rotate(${angle}deg)`}}>{children}</div>;

export const Stroke=({d,progress,color=D.green,width=5, style}:{d:string;progress:number;color?:string;width?:number;style?:CSSProperties | undefined})=><svg width={2300} height={1920} style={{position:'absolute',inset:0,overflow:'visible',pointerEvents:'none', ...style}}><path d={d} fill="none" stroke={color} strokeWidth={width} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1-progress}/></svg>;

export const TradePhoto=({style}:{style:CSSProperties})=><div style={{position:'absolute',overflow:'hidden',...style}}>
  <Img src={file('source/elements/container-loading.jpg')} style={{width:'100%',height:'100%',objectFit:'cover',filter:'saturate(.35) brightness(.6)'}}/>
  <AbsoluteFill style={{background:'linear-gradient(180deg,#101710 0%,transparent 24%)'}}/>
  <AbsoluteFill style={{background:'linear-gradient(0deg,#101710 0%,transparent 70%)'}}/>
</div>;
