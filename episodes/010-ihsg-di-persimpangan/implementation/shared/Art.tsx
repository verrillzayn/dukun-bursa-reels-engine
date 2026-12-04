import type {CSSProperties, ReactNode} from 'react';
import {AbsoluteFill, Img, Interactive, staticFile} from 'remotion';

export const C = {ink:'#0B0D0C', paper:'#F2F0E8', green:'#A5CA58', olive:'#83AD39', red:'#CF625C', muted:'#AFB7AA'};
export const asset = (path:string) => staticFile(`episodes/010-ihsg-di-persimpangan/assets/${path}`);
export const Backdrop = () => <AbsoluteFill style={{background:C.ink}}>
  <Img src={asset('source/textures/Paper001_1K-JPG_Color.jpg')} style={{width:'100%',height:'100%',objectFit:'cover',opacity:0.075,mixBlendMode:'screen'}}/>
  <AbsoluteFill style={{background:'radial-gradient(ellipse at 40% 38%, transparent 5%, rgba(0,0,0,.65) 95%)'}}/>
</AbsoluteFill>;
export const Type = ({children,style,name}:{children:ReactNode;style?:CSSProperties;name:string}) => <Interactive.Div name={name} style={{position:'absolute',fontFamily:'Arial',fontWeight:700,lineHeight:1.05,color:C.paper,...style}}>{children}</Interactive.Div>;
export const Paper = ({children,style}:{children?:ReactNode;style?:CSSProperties}) => <div style={{position:'absolute',background:C.paper,color:C.ink,boxShadow:'14px 26px 38px #0009',...style}}>
  <Img src={asset('source/textures/Paper003_1K-JPG_Color.jpg')} style={{position:'absolute',inset:0,width:'100%',height:'100%',objectFit:'cover',opacity:0.21,mixBlendMode:'multiply',pointerEvents:'none'}}/>{children}
</div>;
