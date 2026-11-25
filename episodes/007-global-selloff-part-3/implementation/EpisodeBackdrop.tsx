import {AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';

export const EpisodeBackdrop = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  return <AbsoluteFill style={{overflow:'hidden', pointerEvents:'none', backgroundColor:'#1C201B'}}>
    {/* Center the white texture maps around mid-gray before soft-light blending. */}
    <Img src={staticFile('episodes/007-global-selloff-part-3/assets/reuse/textures/Paper003_1K-JPG_Color.jpg')} style={{position:'absolute',left:-80,top:-100,width:1240,height:2120,objectFit:'cover',filter:'grayscale(1) brightness(0.58) contrast(2.3)',mixBlendMode:'soft-light',opacity:0.72}}/>
    <Img src={staticFile('episodes/007-global-selloff-part-3/assets/reuse/textures/Paper001_1K-JPG_Color.jpg')} style={{position:'absolute',inset:0,width:'100%',height:'100%',objectFit:'cover',filter:'grayscale(1) brightness(0.527) contrast(2.6)',mixBlendMode:'soft-light',opacity:0.65}}/>
    <div style={{position:'absolute',left:1030,top:-100,width:260,height:2200,rotate:'2deg',backgroundColor:'#20231D',boxShadow:'-3px 0 3px #0008, -22px 0 32px #0006',translate:interpolate(t,[0,15.6,17,37.8,39.1,58.1,59.1,81.8,83.3,94.7,96,112.7,113.6,127.6],['0px 0px','0px 0px','22px 0px','22px 0px','22px -22px','22px -22px','0px -22px','0px -22px','22px -22px','22px -22px','0px -22px','0px -22px','22px 0px','22px 0px'],{easing:Easing.inOut(Easing.cubic),extrapolateLeft:'clamp',extrapolateRight:'clamp'})}}>
      <Img src={staticFile('episodes/007-global-selloff-part-3/assets/reuse/textures/Paper001_1K-JPG_Color.jpg')} style={{position:'absolute',inset:0,width:'100%',height:'100%',objectFit:'cover',filter:'grayscale(1) brightness(0.527) contrast(2)',mixBlendMode:'soft-light',opacity:0.6}}/>
      <div style={{position:'absolute',inset:0,borderLeft:'2px solid #8C968040'}}/>
    </div>
    <Img src={staticFile('brand/dark-grain.png')} style={{position:'absolute',inset:0,width:'100%',height:'100%',opacity:0.025}}/>
  </AbsoluteFill>;
};
