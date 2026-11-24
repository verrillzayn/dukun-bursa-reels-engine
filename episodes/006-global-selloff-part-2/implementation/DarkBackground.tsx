import {AbsoluteFill, Img, staticFile} from 'remotion';

// Episode 3's dark olive tone, without its crosses, orbit stacks or ghost lettering.
export const DarkBackground = () => <AbsoluteFill style={{pointerEvents: 'none', backgroundColor: '#0B0D0C'}}>
  <AbsoluteFill style={{background: 'radial-gradient(ellipse at 70% 40%, #293226 0%, #0B0D0C 67%)'}}/>
  <AbsoluteFill style={{opacity: 0.045, backgroundImage: 'linear-gradient(#AFB7AA 1px, transparent 1px), linear-gradient(90deg, #AFB7AA 1px, transparent 1px)', backgroundSize: '100px 100px'}}/>
  <Img src={staticFile('brand/dark-grain.png')} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: 0.13}}/>
</AbsoluteFill>;
