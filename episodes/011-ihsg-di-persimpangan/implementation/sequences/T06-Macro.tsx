import {Easing, Img, Interactive, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {asset, C, mix, Paper, phase, TRAVEL, useTime} from '../shared/Art';

// Only the six supplied daily observations. The x axis preserves calendar spacing.
const observations = [
  {day: 20, value: 18278}, {day: 23, value: 18223},
  {day: 24, value: 18204}, {day: 25, value: 18303},
  {day: 26, value: 18390}, {day: 27, value: 18375},
];
const format = (n: number) => n.toLocaleString('id-ID');
const x = (day: number) => 140 + (day - 20) * 96;
const y = (value: number) => 430 - (value - 18200) * 1.65;

export const T06 = () => {
  const t = useTime();
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const turn = phase(t, 9.65, 10.65, TRAVEL);
  const focus = phase(t, 7.85, 8.6);
  const pce = phase(t, 10.65, 11.6, Easing.bezier(.2, .7, .2, 1));
  const yieldArrival = spring({frame: frame - 13.28 * fps, fps, config: {damping: 22, stiffness: 135, mass: 1.1}});

  return <>
    <Interactive.Div name="JISDOR six observations" style={{position: 'absolute', left: 70, top: 330, width: 940, color: C.paper, opacity: 1 - turn, translate: `${-turn * 650}px ${-turn * 40}px`, rotate: `${-turn * 5}deg`}}>
      <div style={{fontFamily: 'Arial', fontSize: 30, letterSpacing: 4, color: C.green}}>RUPIAH / JISDOR</div>
      <div style={{marginTop: 400, fontFamily: 'Impact', fontSize: mix(138, 150, phase(t, 5.5, 7.88)), lineHeight: 1}}>18.375</div>
      <div style={{fontFamily: 'Arial', fontSize: 31, marginTop: 12}}>IDR per USD <span style={{color: C.green}}>· 27 NOV 2026</span></div>
      <div style={{position: 'relative', marginTop: 32, opacity: phase(t, 1.1, 1.8), translate: `0px ${mix(45, 0, phase(t, 1.1, 1.9))}px`}}>
        <svg width="940" height="600" viewBox="0 0 940 600" style={{overflow: 'visible', fontFamily: 'Arial'}}>
          <text x="0" y="0" fill={C.muted} fontSize="25">IDR/USD · rentang sumbu 18.200–18.400</text>
          {[18200, 18300, 18400].map(value => <g key={value}>
            <line x1="135" x2="850" y1={y(value)} y2={y(value)} stroke={C.paper} strokeOpacity=".18"/>
            <text x="115" y={y(value) + 8} textAnchor="end" fill={C.muted} fontSize="24">{format(value)}</text>
          </g>)}
          {observations.slice(1).map((point, i) => <line key={point.day} x1={x(observations[i].day)} y1={y(observations[i].value)} x2={x(point.day)} y2={y(point.value)} stroke={C.green} strokeWidth="4" opacity={phase(t, 2.1 + i * .52, 2.5 + i * .52) * (1 - focus * .45)}/>)}
          {observations.map((point, i) => <g key={point.day} opacity={phase(t, 1.85 + i * .57, 2.12 + i * .57)}>
            <circle cx={x(point.day)} cy={y(point.value)} r={i === 5 ? 10 + focus * 3 : 7} fill={i === 5 ? C.paper : C.green}/>
            {i === 5 ? <circle cx={x(point.day)} cy={y(point.value)} r={21 + focus * 5} fill="none" stroke={C.green} strokeWidth="2"/> : null}
            <text x={x(point.day)} y={y(point.value) + (i === 2 || i === 4 ? -29 : 43)} textAnchor="middle" fill={C.paper} fontSize="25" fontWeight={i === 5 ? 700 : 400}>{format(point.value)}</text>
            <text x={x(point.day)} y="490" textAnchor="middle" fill={C.paper} fontSize="27">{point.day}</text>
          </g>)}
          <text x="850" y="540" textAnchor="end" fill={C.muted} fontSize="25">NOVEMBER 2026</text>
        </svg>
      </div>
    </Interactive.Div>

    <Interactive.Div name="Rupiah foreground handoff" style={{position: 'absolute', left: 280, top: 420, width: 550, translate: `${mix(0, 1100, turn)}px ${mix(0, -100, turn)}px`, rotate: `${mix(-9, 18, turn)}deg`, scale: mix(1, 2.1, turn)}}>
      <Img
        src={asset('source/currency/Rupiah_100000.png')}
        style={{
          width: '100%',
          filter: 'drop-shadow(8px 22px 18px #0009)',
          translate: '2px 0px'
        }}
      />
    </Interactive.Div>

    <Interactive.Div name="PCE and Fed target comparison" style={{position: 'absolute', left: 95, top: 360, width: 890, opacity: phase(t, 9.95, 10.4), translate: `${mix(1050, 0, turn)}px 0px`, rotate: `${mix(8, -1.3, turn)}deg`}}>
      <Paper style={{left: 0, top: 0, width: 890, height: 735}}>
        <div style={{padding: '50px 48px', fontFamily: 'Arial'}}>
          <div style={{fontSize: 28, letterSpacing: 3}}>INFLASI AMERIKA</div>
          <div style={{fontFamily: 'Impact', fontSize: 78, marginTop: 15}}>PCE OKTOBER</div>
          <div style={{fontSize: 25, marginTop: 8}}>2026 · perubahan tahunan / yoy</div>
          <div style={{marginTop: 54, fontSize: 30, display: 'flex', justifyContent: 'space-between', width: 650}}><span>PCE</span><b>3,8%</b></div>
          <div style={{height: 52, width: 617.5 * pce, background: C.ink, marginTop: 12}}/>
          <div style={{marginTop: 32, fontSize: 30, display: 'flex', justifyContent: 'space-between', width: 650}}><span>Target Fed</span><b>2%</b></div>
          <div style={{height: 52, width: 325 * phase(t, 10.4, 11.15), background: C.olive, marginTop: 12}}/>
          <div style={{width: 650, display: 'flex', justifyContent: 'space-between', borderTop: '2px solid #10171060', marginTop: 25, paddingTop: 10, fontSize: 24}}><span>0%</span><span>1%</span><span>2%</span><span>3%</span><span>4%</span></div>
          <div style={{fontSize: 23, marginTop: 22}}>Skala perbandingan yang sama</div>
        </div>
      </Paper>
      <Img src={asset('derived/fed-readable.png')} style={{position: 'absolute', width: 195, right: -12, top: -32, rotate: '8deg', filter: 'drop-shadow(5px 12px 8px #0008)'}}/>
    </Interactive.Div>

    <Interactive.Div name="US Treasury ten year yield" style={{position: 'absolute', left: 120, top: 1190, width: 850, color: C.paper, opacity: phase(t, 13.05, 13.4), translate: `0px ${mix(150, 0, yieldArrival)}px`}}>
      <div style={{fontFamily: 'Arial', fontSize: 31, letterSpacing: 3, color: C.green}}>YIELD OBLIGASI AMERIKA</div>
      <div style={{display: 'flex', alignItems: 'baseline', gap: 28, marginTop: 10}}>
        <div style={{fontFamily: 'Impact', fontSize: 76}}>UST 10Y</div>
        <div style={{fontFamily: 'Impact', fontSize: 148, lineHeight: 1.2, color: C.green, scale: mix(.94, 1, phase(t, 15.58, 16.65))}}>4,94<span style={{fontSize: 80}}>%</span></div>
      </div>
      <div style={{fontFamily: 'Arial', fontSize: 27, marginTop: 8, color: C.muted}}>Tenor 10 tahun · 27 NOV 2026</div>
    </Interactive.Div>
  </>;
};
