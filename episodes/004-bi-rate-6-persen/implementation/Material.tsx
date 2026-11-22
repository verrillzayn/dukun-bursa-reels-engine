import type {CSSProperties, ReactNode} from 'react';
import {Img, staticFile} from 'remotion';

const fibers = 'episodes/004-bi-rate-6-persen/assets/source/textures/Paper001_1K-JPG_Color.jpg';
const creases = 'episodes/004-bi-rate-6-persen/assets/source/textures/Paper003_1K-JPG_Color.jpg';

// Texture coordinates belong to the paper, so the grain travels with its object.
export const PaperGrain = ({creased = false, strength = 0.7, style}: {creased?: boolean; strength?: number; style?: CSSProperties}) => <div aria-hidden style={{position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none', ...style}}>
  <Img src={staticFile(fibers)} style={{position: 'absolute', width: '100%', height: '100%', objectFit: 'cover', mixBlendMode: 'multiply', opacity: strength, filter: 'grayscale(1)'}}/>
  {creased && <Img src={staticFile(creases)} style={{position: 'absolute', width: '100%', height: '100%', objectFit: 'cover', mixBlendMode: 'multiply', opacity: strength * 0.8, filter: 'grayscale(1)'}}/>}
</div>;

// Source luminance median 243 becomes 128 before soft-light contrast is applied.
export const InkGrain = () => <Img src={staticFile(fibers)} aria-hidden style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', pointerEvents: 'none', mixBlendMode: 'soft-light', opacity: 0.55, filter: 'grayscale(1) brightness(0.527) contrast(4)'}}/>;

export const CaptionPlate = ({children}: {children: ReactNode}) => <span style={{display: 'inline-block', maxWidth: '100%', padding: '17px 26px 20px', backgroundColor: '#0B0D0CF0', color: '#F2F0E8', border: '1px solid #F2F0E82E', borderRadius: 7, boxShadow: '0 7px 16px #00000030', boxDecorationBreak: 'clone'}}>{children}</span>;
