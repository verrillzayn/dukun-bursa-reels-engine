import {Easing, Interactive, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {MarketObject} from './MarketObject';

const ease = {easing: Easing.bezier(0.65, 0, 0.25, 1), extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const MUTED = '#AFB7AA';
const LOSS = '#F05248';

// Audio anchors: shares 0–1.8, gold 2.54–3.5, Bitcoin 4.1–5.9, debt 12.16.
export const OpeningAssets = () => {
  const t = useCurrentFrame() / useVideoConfig().fps;
  const link = interpolate(t, [10.3, 11.65], [0, 1], ease);
  const debt = interpolate(t, [11.65, 12.2], [0, 1], ease);
  const exit = interpolate(t, [13.65, 14.35], [0, 1], ease);
  return <Interactive.Div name="01–02 Prior episode custom assets fall and converge on debt" style={{position: 'absolute', inset: 0, opacity: 1 - exit, transformOrigin: '540px 850px', scale: interpolate(t, [0, 0.7, 2.05, 2.65, 3.8, 4.4, 6.05, 7.05, 11.65, 12.2], [1.1, 1, 1, 1.02, 1.02, 1, 1, 0.96, 0.96, 1], ease)}}>
    <svg width="1080" height="1500" style={{position: 'absolute', inset: 0, opacity: link}}>
      <path d="M235 840 V1050 H865 V840 M550 840 V1050" stroke={MUTED} strokeWidth="3" fill="none" pathLength="1" strokeDasharray="1" strokeDashoffset={1 - link}/>
      <path d="M550 1050 V1150 M532 1132 L550 1150 L568 1132" stroke={MUTED} strokeWidth="5" fill="none" opacity={interpolate(t, [11.5, 11.8], [0, 1], ease)}/>
    </svg>
    <Interactive.Div name="Custom shares, weight and downward fall" style={{position: 'absolute', left: interpolate(t, [0, 0.65, 2.15, 2.85, 6.05, 7.05], [100, 135, 135, 40, 40, 65], ease), top: interpolate(t, [0, 0.65, 2.15, 2.85, 6.05, 7.05], [330, 390, 390, 350, 350, 500], ease), width: 620, transformOrigin: '0 0', scale: interpolate(t, [0, 0.65, 2.15, 2.85, 6.05, 7.05], [1.08, 1, 1, 0.58, 0.58, 0.55], ease), opacity: interpolate(t, [0, 0.35], [0.25, 1], ease)}}>
      <div style={{fontSize: interpolate(t, [2.15, 2.85, 6.05, 7.05], [49, 78, 78, 85], ease), letterSpacing: 7, color: MUTED}}>SAHAM AI</div>
      <div style={{translate: `0px ${interpolate(t, [1.05, 1.75, 6.05, 7.05], [0, 125, 125, 0], ease)}px`, rotate: `${interpolate(t, [1.05, 1.75, 6.05, 7.05], [0, 8, 8, 0], ease)}deg`}}><MarketObject kind="shares" size={620}/></div>
    </Interactive.Div>
    <Interactive.Div name="User supplied gold bars, arrival and fall" style={{position: 'absolute', left: interpolate(t, [2.05, 2.6, 3.8, 4.4, 6.05, 7.05], [1100, 260, 260, 145, 145, 375], ease), top: interpolate(t, [2.05, 2.6, 3.8, 4.4, 6.05, 7.05], [590, 610, 610, 895, 895, 500], ease), width: 620, transformOrigin: '0 0', scale: interpolate(t, [2.05, 2.6, 3.8, 4.4, 6.05, 7.05], [1.15, 1, 1, 0.65, 0.65, 0.56], ease), opacity: interpolate(t, [2.05, 2.5], [0, 1], ease)}}>
      <div style={{width: 620, textAlign: 'center', fontSize: interpolate(t, [3.8, 4.4, 6.05, 7.05], [49, 72, 72, 85], ease), letterSpacing: 7, color: MUTED}}>EMAS</div>
      <div style={{translate: `0px ${interpolate(t, [2.75, 3.45, 6.05, 7.05], [0, 95, 95, 0], ease)}px`, rotate: `${interpolate(t, [2.75, 3.45, 6.05, 7.05], [0, -9, -9, 0], ease)}deg`}}><MarketObject kind="gold" size={620}/></div>
    </Interactive.Div>
    <Interactive.Div name="Prior episode Bitcoin coin, weighted fall" style={{position: 'absolute', left: interpolate(t, [3.75, 4.25, 6.05, 7.05], [-600, 450, 450, 710], ease), top: interpolate(t, [3.75, 4.25, 6.05, 7.05], [430, 430, 430, 500], ease), width: 560, transformOrigin: '0 0', scale: interpolate(t, [3.75, 4.25, 6.05, 7.05], [1.15, 1, 1, 0.55], ease), opacity: interpolate(t, [3.75, 4.2], [0, 1], ease)}}>
      <div style={{fontSize: interpolate(t, [6.05, 7.05], [47, 85], ease), letterSpacing: 6, color: MUTED}}>BITCOIN</div>
      <div style={{translate: `0px ${interpolate(t, [4.55, 5.5, 6.05, 7.05], [0, 140, 140, 0], ease)}px`, rotate: `${interpolate(t, [4.55, 5.5, 6.05, 7.05], [0, 16, 16, 0], ease)}deg`}}><MarketObject kind="bitcoin" size={560}/></div>
    </Interactive.Div>
    <Interactive.Div name="Debt is the shared suspect" style={{position: 'absolute', left: 130, top: 1195, width: 820, textAlign: 'center', fontFamily: 'Georgia', fontSize: 170, color: LOSS, opacity: debt, translate: `0px ${(1 - debt) * 55}px`, clipPath: `inset(${(1 - debt) * 100}% 0 0 0)`}}>UTANG</Interactive.Div>
  </Interactive.Div>;
};
