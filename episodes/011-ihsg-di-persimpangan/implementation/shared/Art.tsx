import type {CSSProperties,ReactNode} from 'react';
import {AbsoluteFill,Easing,Img,interpolate,useCurrentFrame,useVideoConfig,staticFile} from 'remotion';
export const C={ink:'#101710',paper:'#F2F0E8',green:'#A5CA58',olive:'#83AD39',muted:'#AFB7AA',red:'#CF625C'};
export const asset=(path:string)=>staticFile(`episodes/011-ihsg-di-persimpangan/assets/${path}`);
export const useTime=()=>{const frame=useCurrentFrame();const {fps}=useVideoConfig();return frame/fps;};
export const OUT=Easing.bezier(.16,1,.3,1);
export const TRAVEL=Easing.bezier(.76,0,.24,1);
export const EXIT=Easing.bezier(.65,0,.95,.45);
export const phase=(t:number,a:number,b:number,ease:(n:number)=>number=OUT)=>interpolate(t,[a,b],[0,1],{easing:ease,extrapolateLeft:'clamp',extrapolateRight:'clamp'});
export const mix=(a:number,b:number,p:number)=>a+(b-a)*p;
export const Backdrop=()=> <AbsoluteFill style={{background:C.ink,overflow:'hidden'}}>
 <Img src={asset('derived/dark-paper.jpg')} style={{position:'absolute',inset:0,width:'100%',height:'100%',objectFit:'cover',opacity:.3}}/>
 <Img src={asset('source/brand/bg-1.jpg')} style={{position:'absolute',inset:-35,width:1150,height:1990,objectFit:'cover',mixBlendMode:'screen',opacity:.2}}/>
 <AbsoluteFill style={{background:'linear-gradient(125deg,transparent 35%,#020703 100%)',opacity:.28}}/>
 </AbsoluteFill>;
export const Paper=({children,style}:{children?:ReactNode;style?:CSSProperties})=><div style={{position:'absolute',background:C.paper,color:C.ink,boxShadow:'1px 2px 0 #d8dacb,3px 5px 0 #929b80,5px 8px 0 #535e45,9px 14px 15px #0006,22px 38px 56px #0008',...style}}>
 <Img src={asset('source/textures/Paper001_1K-JPG_Color.jpg')} style={{position:'absolute',inset:0,width:'100%',height:'100%',objectFit:'cover',mixBlendMode:'multiply',opacity:1,pointerEvents:'none'}}/>
 <div style={{position:'absolute',inset:0,background:'linear-gradient(128deg,#fff8 0%,transparent 32%,#8a90681a 65%,#59603936 100%)',boxShadow:'inset 1px 1px 0 #ffffffe0,inset -2px -2px 0 #58614355',pointerEvents:'none'}}/>
 <div style={{position:'relative'}}>{children}</div></div>;
