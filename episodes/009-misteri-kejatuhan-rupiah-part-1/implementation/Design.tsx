import type {CSSProperties, ReactNode} from 'react';
import {AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';

export const C = {ink:'#0B0D0C', paper:'#F2F0E8', green:'#A5CA58', muted:'#AFB7AA', red:'#DB7769'};
export const base = 'episodes/009-misteri-kejatuhan-rupiah-part-1/';
export const asset = (path:string) => staticFile(`${base}assets/${path}`);
export const ease = {extrapolateLeft:'clamp', extrapolateRight:'clamp', easing:Easing.inOut(Easing.cubic)} as const;
export const move = (t:number, start:number, end:number, a=0, b=1) => interpolate(t,[start,end],[a,b],ease);
export const useTime = () => {const f=useCurrentFrame();const {fps}=useVideoConfig();return f/fps;};

export const Backdrop = () => {
  const t=useTime();
  // Retain the original screen-blended base tone; add fibers instead of stronger digital grain.
  return <AbsoluteFill style={{background:C.ink,overflow:'hidden'}}>
    <Img src={asset('source/textures/Paper003_1K-JPG_Color.jpg')} style={{position:'absolute',left:-40,top:-50,width:1160,height:2020,objectFit:'cover',filter:'grayscale(1)',opacity:0.055,mixBlendMode:'screen',translate:`${move(t,14,64,0,16)}px ${move(t,80,121,0,-22)}px`}}/>
    <Img src={asset('source/textures/Paper001_1K-JPG_Color.jpg')} style={{position:'absolute',inset:0,width:'100%',height:'100%',objectFit:'cover',filter:'grayscale(1) brightness(0.53) contrast(2.2)',opacity:0.45,mixBlendMode:'soft-light'}}/>
    <AbsoluteFill style={{background:'linear-gradient(110deg, transparent 25%, #050806 100%)',opacity:0.35}}/>
    <Img src={asset('source/brand/dark-grain.png')} style={{position:'absolute',width:'100%',height:'100%',objectFit:'cover',opacity:0.025}}/>
  </AbsoluteFill>;
};

export const Label = ({children,style}:{children:ReactNode;style?:CSSProperties}) => <div style={{fontSize:28,letterSpacing:3,lineHeight:1.4,color:C.muted,...style}}>{children}</div>;
export const Note = ({children,style}:{children:ReactNode;style?:CSSProperties}) => <div style={{position:'absolute',left:90,top:1450,width:900,fontSize:24,lineHeight:1.45,color:C.muted,...style}}>{children}</div>;
export const Money = ({style}:{style?:CSSProperties}) => <div style={{position:'absolute',width:490,height:290,filter:'drop-shadow(0 30px 20px #0009)',...style}}>
  <Img src={asset('source/currency/Rupiah_50000.png')} style={{position:'absolute',left:32,top:45,width:445,rotate:'9deg'}}/>
  <Img src={asset('source/currency/Rupiah_100000.png')} style={{position:'absolute',left:0,top:0,width:470,rotate:'-6deg'}}/>
</div>;

// All paths and moving packets share the same 1080x1920 coordinate system.
export const Path = ({d,t,start=0,end=1,color=C.green,dashed=false}:{d:string;t:number;start?:number;end?:number;color?:string;dashed?:boolean}) => <svg width={1080} height={1920} style={{position:'absolute',inset:0,pointerEvents:'none'}}>
  <path d={d} fill="none" stroke={color} strokeWidth={4} opacity={0.65} pathLength={1} strokeDasharray={dashed?'0.014 0.013':1} strokeDashoffset={dashed?0:1-move(t,start,end)} style={{opacity:move(t,start,end)*0.65}}/>
</svg>;

export const Cargo = ({style}:{style?:CSSProperties}) => <div style={{position:'absolute',overflow:'hidden',...style}}>
  <Img src={asset('source/elements/container-loading.jpg')} style={{width:'100%',height:'100%',objectFit:'cover',filter:'saturate(0.5) brightness(0.6)'}}/>
  <AbsoluteFill style={{background:'linear-gradient(0deg, #0B0D0C, transparent 70%)'}}/>
</div>;

export const CargoCredit = () => <Note style={{top:1495,fontSize:19}}>Foto konteks 2012: Dr. Karl-Heinz Hochhaus / Wikimedia Commons · CC BY 3.0 · crop & grade</Note>;
