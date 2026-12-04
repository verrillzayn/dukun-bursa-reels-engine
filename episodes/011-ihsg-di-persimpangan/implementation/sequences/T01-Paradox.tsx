import {AbsoluteFill, Easing, Img, Interactive, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {asset, C, mix, Paper, phase, useTime} from '../shared/Art';

// The numbers are editorial emphasis, never a simulated price series.
export const T01 = () => {
  const t = useTime();
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const drop = phase(t, 5.32, 5.83, Easing.bezier(.65, 0, 1, .55));
  const reversal = phase(t, 6.52, 7.72, Easing.bezier(.12, .72, .23, 1));
  const money = phase(t, 10.95, 12.15, Easing.bezier(.18, .8, .26, 1));
  const openingPullback = phase(t, 0, 2.25, Easing.bezier(.18, .72, .26, 1));
  const buyingExit = phase(t, 15.18, 15.72, Easing.bezier(.6, 0, .95, .45));
  const calendar = spring({frame: frame - 16.35 * fps, fps, config: {damping: 19, stiffness: 105, mass: 1.25}});
  const settle = phase(t, 18.1, 19.32);
  return <AbsoluteFill style={{fontFamily: 'Arial', color: C.paper, overflow: 'hidden'}}>
    {t < 16.95 && <>
      <Interactive.Div name="IHSG revealed at narration reversal" style={{position: 'absolute', left: 105, top: mix(390, 420, reversal), width: 880, opacity: reversal * (1 - money), scale: mix(.8, 1, reversal), translate: `0px ${mix(110, 0, reversal)}px`}}>
        <div style={{fontFamily: 'Impact', fontSize: 166, letterSpacing: 2, color: C.green}}>IHSG</div>
        <div style={{height: 8, width: 790, background: C.green, scale: `${phase(t, 7.45, 8.12)} 1`, transformOrigin: 'left'}}/>
        <div style={{fontFamily: 'Impact', fontSize: 230, letterSpacing: -5, color: C.green, opacity: phase(t, 8.115, 8.6), translate: `0px ${mix(60, 0, phase(t, 8.115, 8.8))}px`}}>+1,84<span style={{fontSize: 125}}>%</span></div>
        <div style={{fontSize: 42, letterSpacing: 3, opacity: phase(t, 9.36, 9.78)}}>5.338,46 <span style={{fontSize: 26, color: C.muted}}> / 27 NOV 2026</span></div>
      </Interactive.Div>
      <Interactive.Div name="DSSA red foreground and ARB drop" style={{position: 'absolute', left: 88, top: 660, width: 904, rotate: `${mix(-5, -9, drop)}deg`, translate: `${mix(-105, 0, openingPullback) + mix(0, -70, reversal)}px ${mix(0, 200, drop) + mix(0, 520, money)}px`, scale: mix(1.42, 1, openingPullback) * mix(1, .65, reversal), transform: `perspective(1200px) rotateY(${mix(-17, 0, openingPullback)}deg) rotateX(${mix(7, 0, openingPullback)}deg)`, transformOrigin: '48% 35%', opacity: (1 - phase(t, 8.9, 9.7))}}>
        <div style={{position: 'absolute', top: -120, left: 23, fontSize: 27, letterSpacing: 3, opacity: 1 - phase(t, 4.1, 4.5)}}>DUGAAN PENGGORENGAN SAHAM</div>
        <div style={{fontFamily: 'Impact', fontSize: 245, lineHeight: 1, color: C.red, backgroundImage: 'linear-gradient(145deg,#ef9b8c 6%,#CF625C 42%,#8f3638 100%)', backgroundClip: 'text', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', filter: 'drop-shadow(2px 3px 0 #733b37) drop-shadow(8px 11px 0 #301c1c) drop-shadow(18px 30px 15px #000a)' }}>DSSA</div>
        <div style={{display: 'flex', alignItems: 'center', gap: 28, marginTop: 18, opacity: phase(t, 4.96, 5.44)}}>
          <div style={{fontSize: 130, color: C.red, lineHeight: 1}}>↓</div><div style={{fontFamily: 'Impact', fontSize: 130, color: C.red}}>ARB</div>
        </div>
      </Interactive.Div>
      <Interactive.Div name="Allegation stamp" style={{position: 'absolute', top: 1120, left: 170, border: `7px solid ${C.paper}`, padding: '14px 24px', fontSize: 60, fontWeight: 900, letterSpacing: 3, rotate: '-9deg', scale: mix(1.3, 1, phase(t, 3.12, 3.55)), opacity: phase(t, 3.12, 3.3) * (1 - phase(t, 4.2, 4.5))}}>DITANGKAP</Interactive.Div>
      <Interactive.Div name="Foreign buying paper and rupiah" style={{position: 'absolute', left: 95, top: 430, width: 900, translate: `${mix(1150, 0, money) + mix(0, 1200, buyingExit)}px ${mix(90, 0, money) + mix(0, 240, buyingExit)}px`, rotate: `${mix(14, -3, money) + mix(0, 12, buyingExit)}deg`, opacity: 1 - phase(t, 15.5, 15.72), transform: `perspective(1500px) rotateY(${mix(-10, 0, money)}deg)`}}>
        <div style={{fontSize: 44, letterSpacing: 7, color: C.green}}>INVESTOR ASING</div>
        <div style={{fontFamily: 'Impact', fontSize: 130, marginTop: 10}}>NET BUY</div>
        <div style={{fontFamily: 'Impact', fontSize: 162, letterSpacing: -4, color: C.green, opacity: phase(t, 13.22, 14.14), translate: `0px ${mix(55, 0, phase(t, 13.22, 14.475))}px`}}>Rp1,01 T</div>
        <Img src={asset('source/currency/Rupiah_100000.png')} style={{position: 'absolute', width: 550, height: 'auto', top: 680, left: 30, rotate: '-13deg', translate: `0px ${mix(230, 0, phase(t, 11.64, 12.7))}px`, filter: 'drop-shadow(10px 25px 12px #0009)'}}/>
        <Img src={asset('source/currency/Rupiah_100000.png')} style={{position: 'absolute', width: 550, height: 'auto', top: 535, left: 230, rotate: '8deg', translate: `0px ${mix(300, 0, phase(t, 12.7, 13.8))}px`, filter: 'drop-shadow(10px 25px 12px #0009)'}}/>
      </Interactive.Div>
    </>}
    {t >= 15.74 && <>
      <Interactive.Div name="Do not celebrate warning" style={{position: 'absolute', left: 95, top: 330, width: 890, fontFamily: 'Impact', fontSize: 91, lineHeight: 1.02, color: C.red, opacity: phase(t, 15.74, 16.08) * (1 - phase(t, 18.1, 18.62)), translate: `0px ${mix(-25, 0, phase(t, 15.74, 16.2))}px`}}>JANGAN BURU-BURU<br/>BERPESTA.</Interactive.Div>
      <Interactive.Div name="30 November paper calendar" style={{position: 'absolute', left: 145, top: 650, width: 790, height: 850, translate: `${mix(1170, 0, calendar)}px ${mix(0, -170, settle)}px`, rotate: `${mix(21, -3, calendar) + mix(0, 3, settle)}deg`, scale: mix(1, .94, settle)}}>
        <Paper style={{inset: 0, padding: '0 45px 40px'}}>
          <div style={{height: 115, margin: '0 -45px', background: C.red, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 35, fontWeight: 900, letterSpacing: 8}}>NOVEMBER 2026</div>
          <div style={{fontFamily: 'Impact', fontSize: 360, textAlign: 'center', lineHeight: 1.16, letterSpacing: -10}}>30</div>
          <div style={{fontFamily: 'Impact', fontSize: 88, textAlign: 'center', borderTop: `4px solid ${C.ink}`, paddingTop: 25, opacity: phase(t, 18.62, 19.32)}}>HARI INI</div>
          <div style={{fontSize: 27, fontWeight: 700, textAlign: 'center', paddingTop: 20}}>PASAR MODAL INDONESIA</div>
        </Paper>
      </Interactive.Div>
      <Interactive.Div name="Official MSCI identity and exam" style={{position: 'absolute', left: 180, top: 1360, width: 720, opacity: phase(t, 21.04, 22.22), translate: `0px ${mix(80, 0, phase(t, 21.04, 22.7))}px`}}>
        <div style={{fontSize: 40, letterSpacing: 9, textAlign: 'center', color: C.green, marginBottom: 25}}>UJIAN DARI</div>
        <Img src={asset('source/identity/msci-official-white.svg')} style={{display: 'block', width: 440, height: 130, objectFit: 'contain', margin: '0 auto'}}/>
      </Interactive.Div>
    </>}
  </AbsoluteFill>;
};

