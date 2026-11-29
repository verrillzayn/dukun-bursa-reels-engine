import type {CSSProperties} from 'react';
import {Img, staticFile} from 'remotion';
/** No imposed placement, color, size or motion. */
export const BrandLogo = ({src = 'brand/logo-dukun-bursa-white.png', style}: {src?: string; style: CSSProperties}) =>
  <Img src={staticFile(src)} style={style}/>;
