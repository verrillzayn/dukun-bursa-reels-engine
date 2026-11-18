import type {CSSProperties, ReactNode} from 'react';
import {AbsoluteFill, Easing, Img, Interactive, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import captions from '../analysis/captions.json';

const ink = '#0B0D0C';
const paper = '#DDE0D1';
const green = '#A5CA58';
const olive = '#4E6530';
const muted = '#AFB7AA';
const ease = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.bezier(0.22, 1, 0.36, 1)} as const;
const asset = (path: string) => staticFile(`episodes/003-kasta-uang-likuiditas/assets/${path}`);
const note = (value: number) => asset(`source/8_Ilustrasi_Uang_Rupiah_PNG/Rupiah_${value}.png`);
const coin = asset('source/coin-1000.png');
const text: CSSProperties = {fontFamily: 'Arial', fontSize: 32, lineHeight: 1.35};
const display: CSSProperties = {fontFamily: 'Georgia', fontWeight: 400, letterSpacing: -4, lineHeight: 1.02};

// Generated particles and caption words are data-driven; scene editing units have named JSX nodes.
const World = ({light = false, duration, start, reveal = 'focus', camera, source, exitAt, children}: {light?: boolean; duration: number; start: number; reveal?: 'focus' | 'rise' | 'iris'; camera?: CSSProperties; source?: ReactNode; exitAt?: number; children: ReactNode}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const exitEase = {...ease, easing: Easing.bezier(0.35, 0, 0.65, 1)};
  return <AbsoluteFill style={{backgroundColor: light ? paper : ink, color: light ? ink : paper, overflow: 'hidden', ...text,
    opacity: reveal === 'focus' ? interpolate(frame, [0, 0.45 * fps], [0, 1], ease) : 1,
    clipPath: reveal === 'iris' ? `circle(${interpolate(frame, [0, 0.85 * fps], [0, 2400], {...ease, easing: Easing.bezier(0.65, 0, 0.2, 1)})}px at 540px 1050px)` : reveal === 'rise' ? `inset(${interpolate(frame, [0, 0.75 * fps], [100, 0], {...ease, easing: Easing.bezier(0.65, 0, 0.2, 1)})}% 0 0 0)` : undefined}}>
    <AbsoluteFill style={{background: light ? 'radial-gradient(ellipse at 30% 35%, #EBECDFA0 0%, transparent 65%), radial-gradient(ellipse at 90% 85%, #8E9D7A55 0%, transparent 65%)' : 'radial-gradient(ellipse at 65% 50%, #263022, transparent 75%)'}} />
    <Img src={staticFile('brand/dark-grain.png')} style={{boxSizing: 'border-box', position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: light ? 0.075 : 0.12}} />
    <AbsoluteFill style={{backgroundImage: light ? 'repeating-linear-gradient(0deg, transparent 0px 5px, #56634806 5px 6px), repeating-linear-gradient(90deg, transparent 0px 89px, #56634809 89px 90px)' : undefined}} />
    <div style={{boxSizing: 'border-box', position: 'absolute', inset: 52, border: `1px solid ${light ? '#0B0D0C22' : '#A5CA5826'}`, borderRadius: '48% / 2%'}} />
    <Interactive.Div name="Curved background framing" style={{boxSizing: 'border-box', position: 'absolute', left: -440, top: 310, width: 1800, height: 1100, border: `2px solid ${light ? '#667F3830' : '#A5CA5830'}`, borderRadius: '50%', rotate: '-28deg', translate: interpolate(frame, [0, 12 * fps], ['0px 60px', '50px -50px'], ease)}} />
    <div style={{boxSizing: 'border-box', position: 'absolute', right: 65, top: 260, fontSize: 20, letterSpacing: 5, writingMode: 'vertical-rl', opacity: 0.4}}>DUKUN BURSA · LIKUIDITAS</div>
    <Img src={staticFile(`brand/logo-dukun-bursa${light ? '' : '-white'}.png`)} style={{boxSizing: 'border-box', position: 'absolute', left: 82, top: 75, width: 190, height: 95, objectFit: 'contain'}} />
    <Interactive.Div name="Incoming focus and outgoing camera travel" style={{boxSizing: 'border-box', position: 'absolute', inset: 0, transformOrigin: '540px 950px',
      opacity: reveal === 'iris' ? interpolate(frame, [.35 * fps, .85 * fps], [0, 1], ease) : 1,
      scale: interpolate(frame, [0, 0.9 * fps, (duration - 0.15) * fps, (duration + 0.55) * fps], [1.12, 1, 1, 0.88], ease),
      translate: interpolate(frame, [0, 0.9 * fps, (duration - 0.15) * fps, (duration + 0.55) * fps], ['70px 100px', '0px 0px', '0px 0px', '-125px -150px'], ease),
      filter: `blur(${interpolate(frame, [0, 0.65 * fps, (duration - 0.1) * fps, (duration + 0.55) * fps], [9, 0, 0, 12], ease)}px)`}}>
      <Interactive.Div name="Narrative camera with reading holds" style={{boxSizing: 'border-box', position: 'absolute', inset: 0, transformOrigin: '540px 950px', ...camera}}>{children}</Interactive.Div>
    </Interactive.Div>
    {source ? <div style={{opacity: interpolate(frame, [.35 * fps, .75 * fps, (duration - .2) * fps, duration * fps], [0, 1, 1, 0], ease)}}><Source>{source}</Source></div> : null}
    <Captions start={start} light={light}/>
    {exitAt === undefined ? null : <>
      <AbsoluteFill style={{zIndex: 30, backgroundColor: ink, opacity: interpolate(frame, [exitAt * fps, (exitAt + .7) * fps], [0, 1], ease)}} />
      <Img name="Dukun Bursa logo centers and grows for the exit" src={staticFile('brand/logo-dukun-bursa-white.png')} style={{boxSizing: 'border-box', position: 'absolute', zIndex: 31, left: 310, top: 845, width: 460, height: 230, objectFit: 'contain', opacity: interpolate(frame, [(exitAt + .2) * fps, (exitAt + .75) * fps], [0, 1], ease), transformOrigin: 'center', transform: `translate(${interpolate(frame, [exitAt * fps, (exitAt + 2) * fps], [-363, 0], exitEase)}px, ${interpolate(frame, [exitAt * fps, (exitAt + 2) * fps], [-838, 0], exitEase)}px) scale(${interpolate(frame, [exitAt * fps, (exitAt + 2) * fps], [0.41, 1.04], exitEase)})`}} />
    </>}
  </AbsoluteFill>;
};

const Fan = ({width = 420, values = [20000, 50000, 100000]}: {width?: number; values?: number[]}) => <div style={{position: 'relative', width, height: width * 0.66}}>
  {values.map((v, i) => <Img key={v} src={note(v)} style={{boxSizing: 'border-box', position: 'absolute', width, left: i * 12, top: i * 30, rotate: `${(i - (values.length - 1) / 2) * 9}deg`, filter: 'drop-shadow(0 13px 12px #0004)'}} />)}
</div>;

const Bank = ({label = 'BANK', width = 340}: {label?: string; width?: number}) => <svg width={width} height={width * 0.8} viewBox="0 0 400 320">
  <path d="M25 105L200 22 375 105Z" fill={green} stroke={olive} strokeWidth="4" />
  <path d="M42 112H358V270H42Z" fill={paper} stroke={olive} strokeWidth="4" />
  {[70, 145, 220, 295].map(x => <g key={x}><rect x={x} y="135" width="32" height="130" fill="#BEC9AE"/><path d={`M${x} 135v130`} stroke={olive} strokeWidth="4"/></g>)}
  <path d="M20 270H380V293H20Z" fill={olive}/><text x="200" y="95" textAnchor="middle" fill={ink} fontSize="26" fontFamily="Arial" fontWeight="700">{label}</text>
</svg>;

const Factory = ({width = 400}: {width?: number}) => <svg width={width} height={width * 0.75} viewBox="0 0 400 300">
  <path d="M35 260V130L130 80V130L225 80V150H350V260Z" fill={green} stroke={olive} strokeWidth="5"/><path d="M280 150V35H318V150" fill="#BAC5AE" stroke={olive} strokeWidth="5"/>
  {[65, 150, 235].map(x => <rect key={x} x={x} y="180" width="45" height="45" fill={paper} stroke={olive} strokeWidth="3"/>)}<path d="M20 265H380" stroke={ink} strokeWidth="6"/>
</svg>;

const Goods = ({x = 0, y = 0, size = 100}: {x?: number; y?: number; size?: number}) => <svg style={{boxSizing: 'border-box', position: 'absolute', left: x, top: y}} width={size} height={size} viewBox="0 0 100 100"><path d="M10 28L50 8 90 28V75L50 95 10 75Z" fill="#B8A176" stroke="#5A4D37" strokeWidth="3"/><path d="M10 28L50 48 90 28M50 48V95M30 18L70 38V57" fill="none" stroke="#F2F0E8" strokeWidth="4"/></svg>;

const Source = ({children}: {children: ReactNode}) => <div style={{boxSizing: 'border-box', position: 'absolute', left: 85, right: 95, top: 1530, fontSize: 23, lineHeight: 1.4, opacity: 0.7}}>{children}</div>;

const Captions = ({start, light = false}: {start: number; light?: boolean}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const ms = (frame / fps + start) * 1000;
  const i = captions.findIndex(w => ms >= w.startMs && ms < w.endMs);
  if (i < 0) return null;
  let first = i;
  while (first > 0 && !/[.!?]$/.test(captions[first - 1].text)) first--;
  const pageStart = first + Math.floor((i - first) / 4) * 4;
  const page = [];
  for (const w of captions.slice(pageStart, pageStart + 4)) {page.push(w); if (/[.!?]$/.test(w.text)) break;}
  return <div style={{boxSizing: 'border-box', position: 'absolute', left: 80, right: 80, bottom: 180, textAlign: 'center', fontFamily: 'Arial', fontSize: 45, lineHeight: 1.45, color: paper}}>
    <span style={{backgroundColor: light ? '#172012' : ink, padding: '12px 18px', boxDecorationBreak: 'clone'}}>{page.map(w => <span key={w.startMs} style={{color: ms >= w.startMs && ms < w.endMs ? green : paper, fontWeight: ms >= w.startMs && ms < w.endMs ? 700 : 400}}>{w.text}</span>)}</span>
  </div>;
};

const Water = () => {
  const frame = useCurrentFrame(); const {fps} = useVideoConfig();
  return <World start={18} duration={2.2} light reveal="focus" camera={{scale: interpolate(frame, [0 * fps, 0.9 * fps, 1.6 * fps, 2.2 * fps], [1, 1, 1, 1.04], ease), translate: interpolate(frame, [0 * fps, 0.9 * fps, 1.6 * fps, 2.2 * fps], ['0px 0px', '0px 0px', '0px 0px', '0px 0px'], ease)}}>
    <Interactive.Div name="Water analogy headline" style={{boxSizing: 'border-box', position: 'absolute', left: 95, top: 390, ...display, fontSize: 116, translate: interpolate(frame, [0, 0.6 * fps], ['0px 45px', '0px 0px'], ease)}}>Bayangin<br/>uang itu <i style={{color: olive}}>air.</i></Interactive.Div>
    <div style={{boxSizing: 'border-box', position: 'absolute', left: 100, top: 690, letterSpacing: 5, fontSize: 25, color: olive}}>ANALOGI ALIRAN</div>
    <svg style={{boxSizing: 'border-box', position: 'absolute', top: 800, left: 0}} width="1080" height="720" viewBox="0 0 1080 720">
      <path d="M-100 330 Q100 240 300 330T700 330T1100 330V720H-100Z" fill={green}/>
      <path d="M-100 370 Q100 280 300 370T700 370T1100 370V720H-100Z" fill={olive} opacity="0.3" style={{translate: interpolate(frame, [0, 2.2 * fps], ['-100px 50px', '80px 0px'], ease)}}/>
      <ellipse cx="540" cy="330" rx={interpolate(frame, [0.45 * fps, 1.4 * fps], [0, 220], ease)} ry="30" fill="none" stroke={paper} strokeWidth="4" opacity={interpolate(frame, [0.45 * fps, 1.4 * fps, 2.2 * fps], [0, 1, 0.2], ease)}/>
      <path d="M540 35C540 35 475 135 475 170A65 65 0 00605 170C605 135 540 35 540 35Z" fill={olive} style={{translate: interpolate(frame, [0, 0.6 * fps], ['0px -160px', '0px 130px'], ease), opacity: interpolate(frame, [0.5 * fps, 0.8 * fps], [1, 0], ease)}}/>
      <path d="M90 500C400 440 660 580 1100 460" fill="none" stroke={paper} strokeWidth="6" strokeDasharray="70 35" strokeDashoffset={-frame * 4}/>
    </svg>
    
  </World>;
};

const BaseMoney = () => {
  const frame = useCurrentFrame(); const {fps} = useVideoConfig();
  return <World start={20.2} duration={7.1} light reveal="focus" source={<>Konsep M0: tunai dan cadangan bank. Pemilik serta tempat pencatatan dibedakan.</>} camera={{scale: interpolate(frame, [0 * fps, 2.5 * fps, 4.7 * fps, 5.7 * fps], [1.1, 1.1, 1, 1], ease), translate: interpolate(frame, [0 * fps, 2.5 * fps, 4.7 * fps, 5.7 * fps], ['60px 20px', '60px 20px', '0px 0px', '0px 0px'], ease)}}>
    <div style={{boxSizing: 'border-box', position: 'absolute', left: 85, top: 245, ...display, fontSize: 174}}>M<span style={{color: olive}}>0</span></div>
    <div style={{boxSizing: 'border-box', position: 'absolute', left: 440, top: 310, fontSize: 30, letterSpacing: 4}}>UANG PRIMER<br/><span style={{fontSize: 24}}>DUA KOMPONEN BERBEDA</span></div>
    <svg style={{boxSizing: 'border-box', position: 'absolute', inset: 0}} width="1080" height="1920"><path d="M540 490V580M540 580Q540 630 280 665M540 580Q540 630 790 665" fill="none" stroke={olive} strokeWidth="5" pathLength="1" strokeDasharray="1" strokeDashoffset={interpolate(frame, [1.6 * fps, 2.7 * fps], [1, 0], ease)}/></svg>
    <Interactive.Div name="Public cash ownership" style={{boxSizing: 'border-box', position: 'absolute', left: 95, top: 700, width: 380, opacity: interpolate(frame, [2.7 * fps, 3.2 * fps], [0, 1], ease), translate: interpolate(frame, [2.7 * fps, 3.4 * fps], ['-60px 40px', '0px 0px'], ease)}}>
      <div style={{fontSize: 26, letterSpacing: 4, color: olive}}>TUNAI</div><div style={{marginTop: 65}}><Fan width={300}/></div><Img src={coin} style={{boxSizing: 'border-box', position: 'absolute', left: 250, top: 200, width: 130, filter: 'drop-shadow(0 15px 10px #0003)'}}/>
      <div style={{...display, fontSize: 54, marginTop: 90}}>Masyarakat</div><div style={{fontSize: 27, marginTop: 15}}>Uang yang dipegang<br/>dan dibelanjakan</div>
    </Interactive.Div>
    <Interactive.Div name="Reserves recorded in central bank domain" style={{boxSizing: 'border-box', position: 'absolute', left: 560, top: 700, width: 410, height: 690, border: `2px solid ${olive}`, borderRadius: '180px 180px 24px 24px', background: '#B9C5A62A', opacity: interpolate(frame, [4.7 * fps, 5.2 * fps], [0, 1], ease), translate: interpolate(frame, [4.7 * fps, 5.4 * fps], ['65px 35px', '0px 0px'], ease)}}>
      <div style={{boxSizing: 'border-box', position: 'absolute', left: 40, top: 35}}><Bank label="BANK INDONESIA" width={325}/></div>
      <div style={{boxSizing: 'border-box', position: 'absolute', left: 35, right: 35, top: 340, borderTop: `3px solid ${olive}`, paddingTop: 25}}><div style={{fontSize: 36}}>Cadangan bank</div><div style={{fontSize: 27, marginTop: 20}}>Dicatat pada rekening<br/>bank di BI</div><div style={{fontSize: 27, marginTop: 35, color: olive}}>Bukan saldo belanja<br/>masyarakat</div></div>
    </Interactive.Div>
  </World>;
};

const Spendable = () => {
  const frame = useCurrentFrame(); const {fps} = useVideoConfig();
  return <World start={27.3} duration={10} light reveal="focus" source={<>BI · Komponen M1 Indonesia. Ilustrasi uang dari aset pengguna.</>} camera={{scale: interpolate(frame, [0 * fps, 3.5 * fps, 5.4 * fps, 8 * fps], [1.1, 1.1, 1, 1], ease), translate: interpolate(frame, [0 * fps, 3.5 * fps, 5.4 * fps, 8 * fps], ['65px 0px', '65px 0px', '0px 0px', '0px 0px'], ease)}}>
    <div style={{boxSizing: 'border-box', position: 'absolute', left: 90, top: 250, ...display, fontSize: 180}}>M<span style={{color: olive}}>1</span></div><div style={{boxSizing: 'border-box', position: 'absolute', left: 440, top: 310, ...display, fontSize: 66}}>Siap<br/><i>dibelanjakan.</i></div>
    <Interactive.Div name="Cash available for spending" style={{boxSizing: 'border-box', position: 'absolute', left: 105, top: 680, translate: interpolate(frame, [0, 1.1 * fps], ['-60px 65px', '0px 0px'], ease)}}><Fan width={300} values={[1000, 2000, 5000, 10000]}/><Img src={coin} style={{boxSizing: 'border-box', position: 'absolute', left: 235, top: 190, width: 110}}/><div style={{...display, fontSize: 58, marginTop: 85}}>Tunai</div></Interactive.Div>
    <Interactive.Div name="Giro payment balance" style={{boxSizing: 'border-box', position: 'absolute', left: 590, top: 650, width: 350, borderTop: `4px solid ${olive}`, paddingTop: 24, opacity: interpolate(frame, [5.7 * fps, 6.3 * fps], [0, 1], ease)}}><div style={{...display, fontSize: 65}}>Giro</div><div style={{fontSize: 26, marginTop: 15}}>Saldo rupiah untuk bayar</div></Interactive.Div>
    <Interactive.Div name="Withdrawable rupiah savings" style={{boxSizing: 'border-box', position: 'absolute', left: 590, top: 920, width: 350, borderTop: `4px solid ${olive}`, paddingTop: 24, opacity: interpolate(frame, [7 * fps, 7.6 * fps], [0, 1], ease)}}><div style={{...display, fontSize: 57}}>Tabungan</div><div style={{fontSize: 26, marginTop: 15}}>Rupiah, mudah ditarik</div></Interactive.Div>
    <svg style={{boxSizing: 'border-box', position: 'absolute', inset: 0}} width="1080" height="1920"><path d="M295 1090V1200Q295 1270 490 1270" stroke={olive} strokeWidth="4" fill="none" strokeDasharray="10 12" strokeDashoffset={-frame * 1.6}/><path d="M590 780H520Q480 780 480 825V1160Q480 1220 540 1220" stroke={olive} strokeWidth="4" fill="none" strokeDasharray="10 12" strokeDashoffset={-frame * 1.6} opacity={interpolate(frame, [5.7 * fps, 6.3 * fps], [0, 1], ease)}/><path d="M760 1080V1200Q760 1270 655 1270" stroke={olive} strokeWidth="4" fill="none" strokeDasharray="10 12" strokeDashoffset={-frame * 1.6} opacity={interpolate(frame, [7 * fps, 7.6 * fps], [0, 1], ease)}/><circle r="11" fill={olive} cx={interpolate(frame, [3.5 * fps, 4.3 * fps, 5.2 * fps], [295, 295, 490], ease)} cy={interpolate(frame, [3.5 * fps, 4.3 * fps, 5.2 * fps], [1090, 1270, 1270], ease)} opacity={interpolate(frame, [3.4 * fps, 3.6 * fps, 5.3 * fps, 5.6 * fps], [0, 1, 1, 0], ease)}/><circle r="11" fill={olive} cx={interpolate(frame, [6.4 * fps, 6.8 * fps, 7.6 * fps, 8.1 * fps], [590, 480, 480, 540], ease)} cy={interpolate(frame, [6.4 * fps, 6.8 * fps, 7.6 * fps, 8.1 * fps], [780, 780, 1160, 1220], ease)} opacity={interpolate(frame, [6.3 * fps, 6.5 * fps, 8.1 * fps, 8.4 * fps], [0, 1, 1, 0], ease)}/><path d="M472 1255L495 1270 472 1285M674 1255L651 1270 674 1285" fill="none" stroke={olive} strokeWidth="4"/></svg>
    <div style={{boxSizing: 'border-box', position: 'absolute', left: 505, top: 1180}}><Goods size={135}/></div><div style={{boxSizing: 'border-box', position: 'absolute', left: 390, top: 1360, fontSize: 31}}>Pembayaran kebutuhan</div>
    <div style={{boxSizing: 'border-box', position: 'absolute', left: 100, top: 1440, fontSize: 25, color: olive}}>Cadangan bank di BI tidak masuk jalur belanja publik.</div>
  </World>;
};

const BroadMoney = () => {
  const frame = useCurrentFrame(); const {fps} = useVideoConfig();
  return <World start={37.3} duration={8.1} light reveal="focus" source={<>BI · M1 + uang kuasi + surat berharga tertentu.<br/>Luas bidang bukan proporsi data; deposito/valas tidak dihitung dua kali.</>} camera={{scale: interpolate(frame, [0 * fps, 2.5 * fps, 3.6 * fps, 7 * fps], [1.08, 1.08, 1, 1], ease), translate: interpolate(frame, [0 * fps, 2.5 * fps, 3.6 * fps, 7 * fps], ['50px 20px', '50px 20px', '0px 0px', '0px 0px'], ease)}}>
    <div style={{boxSizing: 'border-box', position: 'absolute', left: 90, top: 240, ...display, fontSize: 180}}>M<span style={{color: olive}}>2</span></div><div style={{boxSizing: 'border-box', position: 'absolute', left: 450, top: 310, fontSize: 29, letterSpacing: 4}}>INDONESIA<br/>UANG BEREDAR LUAS</div>
    <Interactive.Div name="M2 encloses three component groups" style={{boxSizing: 'border-box', position: 'absolute', left: 80, top: 555, width: 920, height: 865, border: `3px solid ${olive}`, borderRadius: '180px 60px 60px 60px', background: '#BFCAB31A'}}>
      <div style={{boxSizing: 'border-box', position: 'absolute', left: 40, top: 200, width: 300, height: 440, background: '#C4D0B4', borderRadius: '150px 150px 35px 35px', padding: 30}}><div style={{...display, fontSize: 94}}>M1</div><div style={{marginTop: 45}}><Fan width={210}/></div><div style={{fontSize: 25, marginTop: 45}}>Uang siap dipakai</div></div>
      <div style={{boxSizing: 'border-box', position: 'absolute', left: 390, top: 390, fontSize: 64, color: olive}}>+</div>
      <Interactive.Div name="Quasi money contains deposits and foreign currency" style={{boxSizing: 'border-box', position: 'absolute', left: 465, top: 95, width: 380, height: 470, border: `2px solid ${olive}`, borderRadius: 22, padding: 25, opacity: interpolate(frame, [2.7 * fps, 3.3 * fps], [0, 1], ease), translate: interpolate(frame, [2.7 * fps, 3.3 * fps], ['60px 15px', '0px 0px'], ease)}}><div style={{fontSize: 27, letterSpacing: 4, color: olive}}>UANG KUASI</div><div style={{marginTop: 40, ...display, fontSize: 57}}>Deposito</div><div style={{fontSize: 25, marginTop: 12}}>Simpanan berjangka</div><div style={{marginTop: 40, borderTop: `1px solid ${olive}`, paddingTop: 30, opacity: interpolate(frame, [4.3 * fps, 4.9 * fps], [0, 1], ease)}}><div style={{...display, fontSize: 52}}>Simpanan valas</div><div style={{fontSize: 39, marginTop: 16, color: olive}}>$ · € · ¥</div></div></Interactive.Div>
      <Interactive.Div name="Eligible securities added once" style={{boxSizing: 'border-box', position: 'absolute', left: 465, top: 625, width: 380, borderTop: `3px solid ${olive}`, paddingTop: 20, opacity: interpolate(frame, [6.3 * fps, 6.8 * fps], [0, 1], ease)}}><div style={{...display, fontSize: 47}}>+ Surat berharga</div><div style={{fontSize: 25, marginTop: 16}}>Tertentu, selain saham</div></Interactive.Div>
    </Interactive.Div>
  </World>;
};

const Evidence = () => {
  const frame = useCurrentFrame(); const {fps} = useVideoConfig();
  return <World start={45.4} duration={4.2} light reveal="focus" source={<>BI · Uang Beredar (M2) dan Faktor yang Memengaruhi.<br/>Tabel 1, halaman 1. Crop dari PDF yang diberikan pengguna.</>} camera={{scale: interpolate(frame, [0 * fps, 1 * fps, 2.4 * fps, 3.3 * fps], [0.98, 1, 1.025, 1.025], ease), translate: interpolate(frame, [0 * fps, 1 * fps, 2.4 * fps, 3.3 * fps], ['0px 0px', '0px 0px', '0px -15px', '0px -15px'], ease)}}>
    <div style={{boxSizing: 'border-box', position: 'absolute', left: 90, top: 240, ...display, fontSize: 88}}>Yang dipantau<br/><i style={{color: olive}}>Bank Indonesia.</i></div>
    <Interactive.Div name="Authentic BI table crop" style={{boxSizing: 'border-box', position: 'absolute', left: 85, top: 570, width: 900, height: 730, overflow: 'hidden', background: 'white', boxShadow: '0 35px 55px #0008', rotate: interpolate(frame, [0, 0.7 * fps, 1.3 * fps], ['-4deg', '0deg', '0deg'], ease), scale: interpolate(frame, [0, 1.2 * fps], [0.92, 1], ease)}}>
      <Img src={asset('derived/bi-m2-table-1.png')} style={{width: 900, height: 730}}/>
      <div style={{boxSizing: 'border-box', position: 'absolute', top: 150, left: 15, width: 865, height: 26, background: '#A5CA5855', border: '2px solid #667F38', opacity: interpolate(frame, [0.7 * fps, 1 * fps], [0, 1], ease)}}/>
      <div style={{boxSizing: 'border-box', position: 'absolute', top: 190, left: 15, width: 865, height: 330, borderLeft: `5px solid ${olive}`, opacity: interpolate(frame, [1.7 * fps, 2.1 * fps], [0, 1], ease)}}/>
    </Interactive.Div>
    <div style={{boxSizing: 'border-box', position: 'absolute', left: 95, top: 1360, fontSize: 29, color: olive}}>September 2026 · angka sementara</div>
    
  </World>;
};

const Euro = () => {
  const frame = useCurrentFrame(); const {fps} = useVideoConfig();
  return <World start={49.6} duration={8.4} light reveal="focus" source={<>ECB · What are monetary aggregates? Definisi kawasan euro.<br/>M2 Indonesia tidak disambung sebagai subset M3 euro.</>} camera={{scale: interpolate(frame, [0 * fps, 2.5 * fps, 4.6 * fps, 7 * fps], [1.04, 1.04, 1, 1], ease), translate: interpolate(frame, [0 * fps, 2.5 * fps, 4.6 * fps, 7 * fps], ['0px 0px', '0px 0px', '0px 0px', '0px 0px'], ease)}}>
    <div style={{boxSizing: 'border-box', position: 'absolute', left: 100, top: 260, fontSize: 30, letterSpacing: 5, color: olive}}>DEFINISI KAWASAN EURO</div><div style={{boxSizing: 'border-box', position: 'absolute', left: 85, top: 340, ...display, fontSize: 180}}>M3</div>
    <div style={{boxSizing: 'border-box', position: 'absolute', left: 95, top: 580, ...display, fontSize: 62}}>M2 euro<br/><i>ditambah instrumen tertentu.</i></div>
    <div style={{boxSizing: 'border-box', position: 'absolute', left: 80, top: 825, width: 920, height: 610, border: `3px solid ${olive}`, borderRadius: '170px 45px 45px 45px'}}>
      <div style={{boxSizing: 'border-box', position: 'absolute', left: 45, top: 180, width: 285, height: 270, borderRadius: '50%', background: '#C4D0B4', textAlign: 'center', paddingTop: 60}}><div style={{...display, fontSize: 100}}>M2</div><div style={{fontSize: 28, color: olive}}>KAWASAN EURO</div></div>
      <div style={{boxSizing: 'border-box', position: 'absolute', left: 360, top: 280, fontSize: 65, color: olive}}>+</div>
      <Interactive.Div name="Additional euro instruments linked to M2" style={{boxSizing: 'border-box', position: 'absolute', left: 460, top: 65, width: 380, opacity: interpolate(frame, [4.5 * fps, 5.2 * fps], [0, 1], ease), translate: interpolate(frame, [4.5 * fps, 5.4 * fps], ['70px 0px', '0px 0px'], ease)}}><div style={{borderBottom: `2px solid ${olive}`, paddingBottom: 25}}><div style={{...display, fontSize: 56}}>Repo</div></div><div style={{borderBottom: `2px solid ${olive}`, padding: '28px 0', fontSize: 32}}>Unit reksa dana<br/>pasar uang</div><div style={{paddingTop: 28, fontSize: 32}}>Surat utang MFI<br/><span style={{fontSize: 27}}>Tenor sampai 2 tahun</span></div></Interactive.Div>
    </div>
  </World>;
};

const Boundaries = () => {
  const frame = useCurrentFrame(); const {fps} = useVideoConfig();
  return <World start={58} duration={7.4} light reveal="focus" source={<>M0 tidak seluruhnya berada di dalam M1.<br/>Cadangan bank bukan saldo belanja masyarakat.</>} camera={{scale: interpolate(frame, [0 * fps, 2.6 * fps, 4 * fps, 6.7 * fps], [1, 1, 1.04, 1.04], ease), translate: interpolate(frame, [0 * fps, 2.6 * fps, 4 * fps, 6.7 * fps], ['0px 0px', '0px 0px', '0px -20px', '0px -20px'], ease)}}>
    <div style={{boxSizing: 'border-box', position: 'absolute', left: 90, top: 270, ...display, fontSize: 91}}>M0 tidak<br/><i style={{color: olive}}>seluruhnya di M1.</i></div><div style={{boxSizing: 'border-box', position: 'absolute', left: 100, top: 535, fontSize: 26, letterSpacing: 4, color: olive}}>INDONESIA · PEMILIK UANG DIBEDAKAN</div>
    <svg style={{boxSizing: 'border-box', position: 'absolute', inset: 0}} width="1080" height="1920"><ellipse cx="365" cy="1030" rx="285" ry="365" fill="#BFCBB13A" stroke={olive} strokeWidth="3"/><ellipse cx="715" cy="1030" rx="285" ry="365" fill="#A5CA5820" stroke={olive} strokeWidth="3"/></svg>
    <div style={{boxSizing: 'border-box', position: 'absolute', left: 180, top: 725, ...display, fontSize: 102}}>M0</div><div style={{boxSizing: 'border-box', position: 'absolute', left: 755, top: 725, ...display, fontSize: 102}}>M1</div>
    <Interactive.Div name="Shared cash in intersection only" style={{boxSizing: 'border-box', position: 'absolute', left: 445, top: 925, width: 190, translate: interpolate(frame, [2.8 * fps, 3.6 * fps], ['0px 35px', '0px 0px'], ease)}}><Fan width={165}/><div style={{fontSize: 29, marginTop: 65, textAlign: 'center'}}>Tunai<br/>publik</div></Interactive.Div>
    <div style={{boxSizing: 'border-box', position: 'absolute', left: 120, top: 1030, width: 270, borderTop: `3px solid ${olive}`, paddingTop: 25}}><div style={{fontSize: 31}}>Cadangan bank</div><div style={{fontSize: 26, marginTop: 15}}>Di rekening BI,<br/>di luar M1</div></div>
    <div style={{boxSizing: 'border-box', position: 'absolute', left: 725, top: 1030, width: 220, borderTop: `3px solid ${olive}`, paddingTop: 25}}><div style={{fontSize: 31}}>Giro &<br/>tabungan likuid</div><div style={{fontSize: 26, marginTop: 15}}>Uang publik</div></div>
    <div style={{boxSizing: 'border-box', position: 'absolute', left: 205, top: 1440, fontSize: 27}}>Irisan hanya menjelaskan tunai, bukan proporsi data.</div>
  </World>;
};

const Question = () => {
  const frame = useCurrentFrame(); const {fps} = useVideoConfig();
  return <World start={65.4} duration={6.3} reveal="iris" camera={{scale: interpolate(frame, [0 * fps, 2 * fps, 4.7 * fps, 5.7 * fps], [0.98, 1, 1, 1.09], ease), translate: interpolate(frame, [0 * fps, 2 * fps, 4.7 * fps, 5.7 * fps], ['0px 0px', '0px 0px', '0px 0px', '0px -70px'], ease)}}>
    <div style={{boxSizing: 'border-box', position: 'absolute', left: 100, top: 330, letterSpacing: 5, color: muted, fontSize: 27}}>PERTANYAAN BERIKUTNYA</div>
    <Interactive.Div name="Origin of new money" style={{boxSizing: 'border-box', position: 'absolute', left: 90, top: 570, right: 85, ...display, fontSize: 124, translate: interpolate(frame, [0, 1 * fps, 3.8 * fps, 5.8 * fps], ['0px 70px', '0px 0px', '0px 0px', '0px -30px'], ease)}}>Dari mana<br/>uang <i style={{color: green}}>baru</i><br/>berasal?</Interactive.Div>
    <div style={{boxSizing: 'border-box', position: 'absolute', left: 95, top: 1120, ...display, fontSize: 260, color: green, opacity: 0.14}}>?</div>
    <svg style={{boxSizing: 'border-box', position: 'absolute', inset: 0}} width="1080" height="1920"><path d="M180 1400H900M540 1400V1490" fill="none" stroke={green} strokeWidth="4" pathLength="1" strokeDasharray="1" strokeDashoffset={interpolate(frame, [4.8 * fps, 6.3 * fps], [1, 0], ease)}/></svg>
    
  </World>;
};

const Credit = () => {
  const frame = useCurrentFrame(); const {fps} = useVideoConfig();
  return <World start={71.7} duration={11.7} reveal="focus" source={<>Bank of England · Money creation in the modern economy, 2014.<br/>Contoh konseptual, bukan kekayaan bersih gratis.</>} camera={{scale: interpolate(frame, [0 * fps, 4.7 * fps, 6.7 * fps, 8 * fps], [1.03, 1.03, 1.03, 1], ease), translate: interpolate(frame, [0 * fps, 4.7 * fps, 6.7 * fps, 8 * fps], ['0px 20px', '0px 20px', '0px 20px', '0px 0px'], ease)}}>
    <div style={{boxSizing: 'border-box', position: 'absolute', left: 90, top: 260, fontSize: 29, letterSpacing: 4, color: green}}>CONTOH PENCATATAN</div><div style={{boxSizing: 'border-box', position: 'absolute', left: 80, top: 345, ...display, fontSize: 112}}>Kredit Rp100 juta.</div>
    <Interactive.Div name="Bank records credit and matching deposit" style={{boxSizing: 'border-box', position: 'absolute', left: 90, top: 615, width: 900, height: 430}}>
      <div style={{textAlign: 'center', fontSize: 31, letterSpacing: 5, color: muted}}>NERACA BANK</div><svg width="900" height="420"><path d="M0 90H900M450 90V410" stroke={muted} strokeWidth="3"/></svg>
      <div style={{boxSizing: 'border-box', position: 'absolute', left: 25, top: 155, fontSize: 27, color: green}}>ASET BANK</div><div style={{boxSizing: 'border-box', position: 'absolute', left: 485, top: 155, fontSize: 27, color: green}}>KEWAJIBAN BANK</div>
      <div style={{boxSizing: 'border-box', position: 'absolute', left: 25, top: 200, fontSize: 33}}>Tagihan kredit</div><div style={{boxSizing: 'border-box', position: 'absolute', left: 485, top: 200, fontSize: 33}}>Simpanan nasabah</div>
      <Interactive.Div name="Simultaneous bank entries at sekaligus" style={{boxSizing: 'border-box', position: 'absolute', inset: 0, opacity: interpolate(frame, [4.45 * fps, 4.8 * fps], [0, 1], ease), translate: interpolate(frame, [4.45 * fps, 5 * fps], ['0px 30px', '0px 0px'], ease)}}><div style={{boxSizing: 'border-box', position: 'absolute', left: 25, top: 265, ...display, fontSize: 70}}>+Rp100 jt</div><div style={{boxSizing: 'border-box', position: 'absolute', left: 485, top: 265, ...display, fontSize: 70}}>+Rp100 jt</div></Interactive.Div>
    </Interactive.Div>
    <Interactive.Div name="Simultaneous accounting connects to borrower debt and balance" style={{boxSizing: 'border-box', position: 'absolute', inset: 0, opacity: interpolate(frame, [6.6 * fps, 7.2 * fps], [0, 1], ease)}}>
      <svg width="1080" height="1920"><path d="M310 1035V1150M775 1035V1150" fill="none" stroke={green} strokeWidth="3" strokeDasharray="8 10"/></svg>
      <div style={{boxSizing: 'border-box', position: 'absolute', left: 90, top: 1165, width: 900, padding: 30, background: '#A5CA5810', border: '1px solid #A5CA5855'}}><div style={{fontSize: 25, color: muted, letterSpacing: 5}}>DI SISI PEMINJAM</div><div style={{display: 'flex', justifyContent: 'space-between', marginTop: 30, fontSize: 34}}><span>Utang +Rp100 juta</span><span>Saldo +Rp100 juta</span></div><div style={{fontSize: 27, marginTop: 30, color: green}}>Saldo baru dan kewajiban membayar tercipta bersama.</div></div>
    </Interactive.Div>
  </World>;
};

const Limits = () => {
  const frame = useCurrentFrame(); const {fps} = useVideoConfig();
  return <World start={83.4} duration={6.5} reveal="focus" source={<>BoE · Kredit dibatasi modal, likuiditas, permintaan dan risiko.<br/>Tidak menampilkan rasio regulator rekaan.</>} camera={{scale: interpolate(frame, [0 * fps, 2.6 * fps, 4 * fps, 5.4 * fps], [1.04, 1.04, 1, 1], ease), translate: interpolate(frame, [0 * fps, 2.6 * fps, 4 * fps, 5.4 * fps], ['0px 0px', '0px 0px', '0px 0px', '0px 0px'], ease)}}>
    <div style={{boxSizing: 'border-box', position: 'absolute', left: 90, top: 260, ...display, fontSize: 100}}>Kredit punya<br/><i style={{color: green}}>pengendali.</i></div>
    <div style={{boxSizing: 'border-box', position: 'absolute', left: 100, top: 650, fontSize: 26, color: muted, letterSpacing: 3}}>PERMOHONAN KREDIT</div>
    <Interactive.Div name="Risk review gates credit request" style={{boxSizing: 'border-box', position: 'absolute', left: 100, top: 730, width: 270, height: 320, padding: 25, background: paper, color: ink, rotate: '-6deg', opacity: interpolate(frame, [0, .7 * fps], [0, 1], ease)}}><div style={{borderBottom: `2px solid ${olive}`, fontSize: 28, paddingBottom: 20}}>Peminjam</div><div style={{...display, fontSize: 55, marginTop: 30}}>Risiko</div><div style={{fontSize: 26, marginTop: 20}}>Layak dan mampu<br/>membayar?</div><div style={{fontSize: 27, color: olive, marginTop: 24, opacity: interpolate(frame, [5 * fps, 5.5 * fps], [0, 1], ease)}}>→ Dinilai bank</div></Interactive.Div>
    <div style={{boxSizing: 'border-box', position: 'absolute', left: 440, top: 700}}><Bank width={310}/></div>
    <svg style={{boxSizing: 'border-box', position: 'absolute', inset: 0}} width="1080" height="1920"><path d="M370 900H470M690 900H810M595 1000V1220" fill="none" stroke={green} strokeWidth="4"/><path d="M450 885L470 900 450 915M580 1200L595 1220 610 1200" fill="none" stroke={green} strokeWidth="4"/></svg>
    <Interactive.Div name="Capital absorbs loss under the bank" style={{boxSizing: 'border-box', position: 'absolute', left: 415, top: 1015, width: 365, height: 130, borderRadius: 60, background: '#4E6530', border: `2px solid ${green}`, padding: '18px 32px', opacity: interpolate(frame, [2.9 * fps, 3.5 * fps], [0, 1], ease)}}><div style={{...display, fontSize: 45}}>Modal</div><div style={{fontSize: 24, marginTop: 8}}>Menyerap kerugian</div></Interactive.Div>
    <Interactive.Div name="Liquid resources support payments" style={{boxSizing: 'border-box', position: 'absolute', left: 810, top: 650, width: 170, opacity: interpolate(frame, [4.1 * fps, 4.7 * fps], [0, 1], ease)}}><div style={{height: 250, border: `2px solid ${green}`, borderRadius: '15px 15px 45px 45px', position: 'relative', overflow: 'hidden'}}><div style={{boxSizing: 'border-box', position: 'absolute', bottom: 0, left: 0, right: 0, height: 155, background: '#A5CA5860'}}/></div><div style={{fontSize: 29, marginTop: 20}}>Likuiditas</div><div style={{fontSize: 24, color: muted, marginTop: 10}}>Aset untuk<br/>pembayaran</div></Interactive.Div>
    <div style={{boxSizing: 'border-box', position: 'absolute', left: 395, top: 1260, width: 400, borderTop: `4px solid ${green}`, paddingTop: 25}}><div style={{...display, fontSize: 51}}>Kredit yang<br/>sanggup diberikan</div></div>
  </World>;
};

const Withdrawals = () => {
  const frame = useCurrentFrame(); const {fps} = useVideoConfig();
  return <World start={89.9} duration={5.9} reveal="focus" source={<>Ilustrasi konseptual. Kekurangan likuiditas berbeda dari total aset<br/>atau kepastian bank bangkrut. Tidak menggambarkan bank tertentu.</>} camera={{scale: interpolate(frame, [0 * fps, 1.8 * fps, 3 * fps, 4.8 * fps], [1.08, 1.08, 1, 1], ease), translate: interpolate(frame, [0 * fps, 1.8 * fps, 3 * fps, 4.8 * fps], ['0px -20px', '0px -20px', '0px 0px', '0px 0px'], ease)}}>
    <div style={{boxSizing: 'border-box', position: 'absolute', left: 90, top: 260, ...display, fontSize: 94}}>Penarikan ramai.<br/><i style={{color: green}}>Kas bisa menipis.</i></div>
    <div style={{boxSizing: 'border-box', position: 'absolute', left: 110, top: 650, width: 470, height: 560, border: '2px solid #AFB7AA44', borderRadius: '160px 160px 30px 30px'}}><div style={{boxSizing: 'border-box', position: 'absolute', top: 20, left: 80}}><Bank width={300}/></div><div style={{boxSizing: 'border-box', position: 'absolute', left: 55, top: 290, width: 350, height: 210, border: `2px solid ${green}`, overflow: 'hidden', borderRadius: 22}}><div style={{boxSizing: 'border-box', position: 'absolute', bottom: 0, left: 0, right: 0, background: '#A5CA5860', height: interpolate(frame, [.7 * fps, 4.7 * fps], [135, 28], {...ease, easing: Easing.linear})}}/><div style={{boxSizing: 'border-box', position: 'absolute', left: 23, top: 23, fontSize: 28}}>Kas / aset likuid<br/>tersedia</div></div></div>
    <svg style={{boxSizing: 'border-box', position: 'absolute', inset: 0}} width="1080" height="1920"><path d="M570 1040H770V1240" fill="none" stroke={green} strokeWidth="6" strokeDasharray="22 16" strokeDashoffset={-frame * 2.6}/><path d="M752 1220L770 1245 788 1220" stroke={green} strokeWidth="4" fill="none"/></svg>
    <Interactive.Div name="Cash passes from bank to withdrawing public" style={{boxSizing: 'border-box', position: 'absolute', left: 590, top: 1020, translate: interpolate(frame, [0.7 * fps, 4.7 * fps], ['-40px -80px', '80px 100px'], {...ease, easing: Easing.linear})}}><Fan width={175} values={[2000, 5000, 10000]}/></Interactive.Div>
    <div style={{boxSizing: 'border-box', position: 'absolute', left: 680, top: 680, width: 265, padding: 25, borderLeft: '3px solid #AFB7AA', color: muted}}><div style={{fontSize: 32}}>Tagihan kredit</div><div style={{fontSize: 26, marginTop: 20}}>Masih ada,<br/>belum tentu segera<br/>menjadi kas.</div></div>
    <svg style={{boxSizing: 'border-box', position: 'absolute', left: 130, top: 1300}} width="800" height="145" viewBox="0 0 800 145">{[55,190,325,460,595,730].map(x=><g key={x}><circle cx={x} cy="26" r="22" fill={green}/><path d={`M${x-30} 140V75Q${x} 40 ${x+30} 75V140Z`} fill={muted}/></g>)}</svg>
  </World>;
};

const Rates = () => {
  const frame = useCurrentFrame(); const {fps} = useVideoConfig();
  return <World start={95.8} duration={13.6} light reveal="rise" source={<>Ilustrasi transmisi bunga. Respons kredit, bisnis dan investasi<br/>bersyarat, bukan jaminan harga saham naik.</>} camera={{scale: interpolate(frame, [0 * fps, 3.8 * fps, 5.2 * fps, 8.6 * fps, 10.2 * fps, 12.5 * fps], [1.07, 1.07, 1, 1, 1.035, 1.035], ease), translate: interpolate(frame, [0 * fps, 3.8 * fps, 5.2 * fps, 8.6 * fps, 10.2 * fps, 12.5 * fps], ['50px 15px', '50px 15px', '0px 0px', '0px 0px', '20px 0px', '20px 0px'], ease)}}>
    <div style={{boxSizing: 'border-box', position: 'absolute', left: 90, top: 255, ...display, fontSize: 96}}>Bunga mengubah<br/><i style={{color: olive}}>biaya kredit.</i></div>
    <Interactive.Div name="Interest rate affects credit cost" style={{boxSizing: 'border-box', position: 'absolute', left: 100, top: 610, width: 260, height: 275, border: `3px solid ${olive}`, borderRadius: '50%', textAlign: 'center', paddingTop: 22}}><div style={{...display, fontSize: 100}}>%</div><div style={{fontSize: 29, marginTop: 18}}>{frame < 9.4 * fps ? 'Bunga murah' : 'Bunga mahal'}</div></Interactive.Div>
    <svg style={{boxSizing: 'border-box', position: 'absolute', inset: 0}} width="1080" height="1920"><path d="M370 750H620M785 820V1030Q785 1060 360 1060V1115M785 1030Q785 1060 820 1060V1150" fill="none" stroke="#4E653025" strokeWidth="28"/><path d="M370 750H620M785 820V1030Q785 1060 360 1060V1115M785 1030Q785 1060 820 1060V1150" fill="none" stroke={olive} strokeWidth="5" strokeDasharray="18 18" strokeDashoffset={-interpolate(frame, [0, 9.4 * fps, 13.6 * fps], [0, 950, 1040], {...ease, easing: Easing.linear})}/><path d="M598 735L620 750 598 765" stroke={olive} strokeWidth="4" fill="none"/></svg>
    <div style={{boxSizing: 'border-box', position: 'absolute', left: 650, top: 650, width: 300}}><div style={{...display, fontSize: 69}}>Kredit</div><div style={{fontSize: 31, marginTop: 20, color: olive}}>{frame < 9.4 * fps ? 'Bisa tumbuh' : 'Bisa melambat'}</div></div>
    <Interactive.Div name="Business uses credit for production" style={{boxSizing: 'border-box', position: 'absolute', left: 180, top: 1120, opacity: interpolate(frame, [4.4 * fps, 5.1 * fps], [0, 1], ease), translate: interpolate(frame, [4.4 * fps, 5.3 * fps], ['0px 50px', '0px 0px'], ease)}}><Factory width={310}/><div style={{fontSize: 31, marginTop: 5}}>Bisnis berekspansi</div><Goods x={255} y={140} size={72}/></Interactive.Div>
    <Interactive.Div name="Investment interest is conditional" style={{boxSizing: 'border-box', position: 'absolute', left: 680, top: 1160, width: 275, opacity: interpolate(frame, [6.9 * fps, 7.6 * fps], [0, 1], ease), translate: interpolate(frame, [6.9 * fps, 7.8 * fps], ['0px 45px', '0px 0px'], ease)}}><div style={{...display, fontSize: 100, color: olive}}>↗</div><div style={{fontSize: 32}}>Minat investasi</div><div style={{fontSize: 26, marginTop: 15}}>Berpotensi meningkat</div></Interactive.Div>
  </World>;
};

const Market = () => {
  const frame = useCurrentFrame(); const {fps} = useVideoConfig();
  return <World start={109.4} duration={9.4} light reveal="focus" source={<>Pembayaran saham berpindah dari pembeli ke penjual.<br/>Uang tidak otomatis hilang atau tercipta di bursa sekunder.</>} camera={{scale: interpolate(frame, [0 * fps, 3.9 * fps, 5.4 * fps, 8.4 * fps], [1.07, 1.07, 1, 1], ease), translate: interpolate(frame, [0 * fps, 3.9 * fps, 5.4 * fps, 8.4 * fps], ['0px 35px', '0px 35px', '0px 0px', '0px 0px'], ease)}}>
    <div style={{boxSizing: 'border-box', position: 'absolute', left: 90, top: 260, fontSize: 28, letterSpacing: 4, color: olive}}>JUMLAH UANG ≠ KEPASTIAN BURSA</div>
    <div style={{boxSizing: 'border-box', position: 'absolute', left: 90, top: 440, ...display, fontSize: 122}}>M2 ↑</div><div style={{boxSizing: 'border-box', position: 'absolute', left: 675, top: 455, ...display, fontSize: 93}}>IHSG</div><Interactive.Div name="No guaranteed M2 to stock price relationship" style={{boxSizing: 'border-box', position: 'absolute', left: 465, top: 405, ...display, fontSize: 174, color: olive, scale: interpolate(frame, [3.9 * fps, 4.35 * fps], [.92, 1], ease)}}>{frame < 4 * fps ? '?' : '≠'}</Interactive.Div>
    <Interactive.Div name="Balances can have three destinations" style={{boxSizing: 'border-box', position: 'absolute', inset: 0, opacity: interpolate(frame, [5 * fps, 5.6 * fps], [0, 1], ease)}}>
      <svg width="1080" height="1920"><path d="M540 725V810M540 810Q540 870 230 930M540 810V930M540 810Q540 870 840 930" fill="none" stroke={olive} strokeWidth="4"/></svg>
      <div style={{boxSizing: 'border-box', position: 'absolute', left: 125, top: 965, width: 200, textAlign: 'center'}}><div style={{width: 165, height: 90, border: `3px solid ${olive}`, borderRadius: 20, margin: '0 auto', paddingTop: 22, fontSize: 31}}>Saldo</div><div style={{fontSize: 31, marginTop: 30}}>Disimpan</div></div>
      <div style={{boxSizing: 'border-box', position: 'absolute', left: 465, top: 955}}><Goods size={135}/><div style={{fontSize: 31, marginTop: 165}}>Belanja</div></div>
      <div style={{boxSizing: 'border-box', position: 'absolute', left: 730, top: 965, width: 220, textAlign: 'center'}}><div style={{fontSize: 76, color: olive}}>⇄</div><div style={{fontSize: 31, marginTop: 18}}>Pindah pemilik</div></div>
      <div style={{boxSizing: 'border-box', position: 'absolute', left: 125, top: 1290, fontSize: 25, color: olive}}>CONTOH PEMBAYARAN SAHAM SEKUNDER</div><div style={{boxSizing: 'border-box', position: 'absolute', left: 125, top: 1370, fontSize: 32}}>Pembeli</div><div style={{boxSizing: 'border-box', position: 'absolute', left: 795, top: 1370, fontSize: 32}}>Penjual</div><div style={{boxSizing: 'border-box', position: 'absolute', left: 330, top: 1390, width: 425, borderTop: `3px solid ${olive}`}}/><div style={{boxSizing: 'border-box', position: 'absolute', left: interpolate(frame, [7 * fps, 8.8 * fps], [330, 715], ease), top: 1367, width: 46, height: 46, border: `2px solid ${olive}`, background: green, borderRadius: '50%'}}/>
    </Interactive.Div>
  </World>;
};

const Inflation = () => {
  const frame = useCurrentFrame(); const {fps} = useVideoConfig();
  return <World start={118.8} duration={8.4} light reveal="focus" source={<>BIS Bulletin 67, 2023 · Hubungan uang dan inflasi bergantung konteks.<br/>Kecepatan gerak dan ukuran objek bukan data atau formula universal.</>} camera={{scale: interpolate(frame, [0 * fps, 3 * fps, 4.8 * fps, 6.3 * fps], [1.08, 1.08, 1, 1], ease), translate: interpolate(frame, [0 * fps, 3 * fps, 4.8 * fps, 6.3 * fps], ['50px 0px', '50px 0px', '0px 0px', '0px 0px'], ease)}}>
    <div style={{boxSizing: 'border-box', position: 'absolute', left: 90, top: 255, ...display, fontSize: 97}}>Inflasi juga lihat<br/><i style={{color: olive}}>putaran & produksi.</i></div>
    <Interactive.Div name="Money circulation stays separate from goods" style={{boxSizing: 'border-box', position: 'absolute', left: 65, top: 690, width: 540, height: 600}}>
      <svg width="540" height="600" viewBox="0 0 540 600"><ellipse cx="265" cy="300" rx="210" ry="230" fill="none" stroke="#4E653025" strokeWidth="42"/><ellipse cx="265" cy="300" rx="210" ry="230" fill="none" stroke={olive} strokeWidth="4" strokeDasharray="25 15" strokeDashoffset={-frame * 2}/>{[0,1,2].map(i=>{const a=frame/fps*.65+i*Math.PI*2/3;return <g key={i}><circle cx={265+Math.cos(a)*210} cy={300+Math.sin(a)*230} r="32" fill={green} stroke={olive} strokeWidth="2"/><text x={265+Math.cos(a)*210} y={311+Math.sin(a)*230} textAnchor="middle" fontSize="27" fontFamily="Arial" fill={ink}>Rp</text></g>;})}</svg>
      <div style={{boxSizing: 'border-box', position: 'absolute', left: 130, top: 220, width: 275, textAlign: 'center', ...display, fontSize: 53}}>Uang<br/>berputar</div><div style={{boxSizing: 'border-box', position: 'absolute', left: 80, top: 580, width: 380, fontSize: 28, color: olive}}>Seberapa cepat dipakai lagi?</div>
    </Interactive.Div>
    <Interactive.Div name="Production lane has independent goods flow" style={{boxSizing: 'border-box', position: 'absolute', left: 665, top: 760, width: 310, opacity: interpolate(frame, [4.8 * fps, 5.5 * fps], [0, 1], ease), translate: interpolate(frame, [4.8 * fps, 5.7 * fps], ['65px 0px', '0px 0px'], ease)}}><Factory width={300}/><div style={{fontSize: 31, marginTop: 35}}>Barang diproduksi</div><div style={{position: 'relative', marginTop: 70, height: 120, borderBottom: `4px solid ${olive}`}}><Goods x={interpolate(frame, [5 * fps, 8.4 * fps], [0, 190], {...ease, easing: Easing.linear})} size={100}/></div></Interactive.Div>
    <div style={{boxSizing: 'border-box', position: 'absolute', left: 100, top: 1430, fontSize: 28, color: olive}}>Jumlah uang, laju perputaran dan pasokan barang ikut berperan.</div>
  </World>;
};

const Closing = () => {
  const frame = useCurrentFrame(); const {fps} = useVideoConfig();
  return <World start={127.2} duration={13.68} reveal="iris" exitAt={11.4} camera={{scale: interpolate(frame, [0 * fps, 5 * fps, 6.5 * fps, 8.4 * fps, 10.5 * fps, 11.4 * fps], [1, 1, 1.03, 1.03, 1, 1], ease), translate: interpolate(frame, [0 * fps, 5 * fps, 6.5 * fps, 8.4 * fps, 10.5 * fps, 11.4 * fps], ['0px 0px', '0px 0px', '15px 0px', '-15px -10px', '0px 0px', '0px 0px'], ease)}}>
    <div style={{boxSizing: 'border-box', position: 'absolute', left: 90, top: 270, letterSpacing: 5, color: green, fontSize: 30}}>WANGSIT DUKUN BURSA</div>
    <div style={{boxSizing: 'border-box', position: 'absolute', left: 90, top: 430, ...display, fontSize: 103}}>Baca<br/><i>aliran uangnya.</i></div>
    <svg style={{boxSizing: 'border-box', position: 'absolute', inset: 0}} width="1080" height="1920">
      <path d="M-100 930C160 690 180 1250 520 1150S720 880 1170 1010" fill="none" stroke="#334627" strokeWidth="150"/>
      <path d="M-100 930C160 690 180 1250 520 1150S720 880 1170 1010" fill="none" stroke={green} strokeWidth="65"/>
      <path d="M-100 930C160 690 180 1250 520 1150S720 880 1170 1010" fill="none" stroke={paper} strokeWidth="3" strokeDasharray="25 28" strokeDashoffset={-Math.min(frame, 11.4 * fps) * 2}/>
    </svg>
    <Interactive.Div name="Origin focus" style={{boxSizing: 'border-box', position: 'absolute', left: 90, top: 770, opacity: interpolate(frame, [5.4 * fps, 6.2 * fps], [0.3, 1], ease)}}><div style={{fontSize: 27, color: muted}}>DARI MANA</div><div style={{...display, fontSize: 60}}>Tercipta</div></Interactive.Div>
    <Interactive.Div name="Flow focus" style={{boxSizing: 'border-box', position: 'absolute', left: 310, top: 1280, opacity: interpolate(frame, [7.2 * fps, 8.1 * fps], [0.3, 1], ease)}}><div style={{fontSize: 27, color: muted}}>SEBERAPA DERAS</div><div style={{...display, fontSize: 60}}>Mengalir</div></Interactive.Div>
    <Interactive.Div name="Destination focus" style={{boxSizing: 'border-box', position: 'absolute', left: 680, top: 800, opacity: interpolate(frame, [9.6 * fps, 10.5 * fps], [0.3, 1], ease)}}><div style={{fontSize: 27, color: muted}}>KE MANA</div><div style={{...display, fontSize: 60}}>Bermuara</div></Interactive.Div>
    <Img name="Closing original mascot" src={staticFile('brand/mascot-open.png')} style={{boxSizing: 'border-box', position: 'absolute', left: 590, top: 1110, width: 440, height: 480, objectFit: 'contain', filter: 'drop-shadow(0 25px 25px #0007)', translate: interpolate(frame, [0, 1.2 * fps], ['90px 50px', '0px 0px'], ease)}}/>
    
  </World>;
};

const WaterSurfaceHandoff = () => {
  const frame = useCurrentFrame(); const {fps} = useVideoConfig();
  return <Interactive.Div name="Water surface carries focus into M0" style={{boxSizing: 'border-box', position: 'absolute', inset: '0px 0px 380px 0px', overflow: 'hidden', pointerEvents: 'none'}}><svg width="1080" height="1920" style={{translate: interpolate(frame, [0, .35 * fps, .95 * fps], ['0px 700px', '0px -350px', '0px -1920px'], {...ease, easing: Easing.bezier(.65, 0, .2, 1)})}}><path d="M-100 900Q170 640 460 900T1180 900V1920H-100Z" fill={green}/><path d="M-100 950Q170 690 460 950T1180 950" stroke={paper} strokeWidth="4" fill="none"/></svg></Interactive.Div>;
};

const CoinLensHandoff = () => {
  const frame = useCurrentFrame(); const {fps} = useVideoConfig();
  return <Interactive.Div name="Public coin passes close to lens into M1" style={{boxSizing: 'border-box', position: 'absolute', inset: '0px 0px 380px 0px', overflow: 'hidden', pointerEvents: 'none'}}><Img src={coin} style={{boxSizing: 'border-box', position: 'absolute', left: 350, top: 900, width: 130, transformOrigin: 'center', translate: interpolate(frame, [0, .25 * fps, .85 * fps], ['0px 0px', '120px -30px', '1300px -100px'], {...ease, easing: Easing.bezier(.65, 0, .2, 1)}), scale: interpolate(frame, [0, .25 * fps, .85 * fps], [1, 2, 13], {...ease, easing: Easing.bezier(.65, 0, .2, 1)}), rotate: interpolate(frame, [0, .85 * fps], ['-10deg', '75deg'], ease), filter: `blur(${interpolate(frame, [0, .35 * fps, .85 * fps], [0, 3, 22], ease)}px)`, opacity: interpolate(frame, [0, .12 * fps, .65 * fps, .85 * fps], [0, 1, 1, 0], ease)}}/></Interactive.Div>;
};

const LedgerHandoff = () => {
  const frame = useCurrentFrame(); const {fps} = useVideoConfig();
  return <Interactive.Svg name="Account line resolves into balance sheet" width={1080} height={1920} style={{boxSizing: 'border-box', position: 'absolute', inset: 0, pointerEvents: 'none', opacity: interpolate(frame, [0, 0.25 * fps, 0.9 * fps], [0, 0.9, 0], ease)}}>
    <path d="M180 1400H900M540 1400V1490" fill="none" stroke={green} strokeWidth="5" style={{translate: interpolate(frame, [0, 0.9 * fps], ['0px 0px', '0px -695px'], ease)}}/>
  </Interactive.Svg>;
};

const PaymentHandoff = () => {
  const frame = useCurrentFrame(); const {fps} = useVideoConfig();
  return <Interactive.Div name="Seller payment joins the circulation loop" style={{boxSizing: 'border-box', position: 'absolute', width: 46, height: 46, borderRadius: '50%', backgroundColor: green, border: `2px solid ${olive}`, pointerEvents: 'none', left: interpolate(frame, [0, .8 * fps], [715, 529], ease), top: interpolate(frame, [0, .8 * fps], [1367, 1063], ease), scale: interpolate(frame, [0, .8 * fps], [1, 1.4], ease), opacity: interpolate(frame, [0, .15 * fps, .65 * fps, .8 * fps], [0, 1, 1, 0], ease)}}/>;
};

export const RemainingScenes = () => {
  const {fps} = useVideoConfig();
  return <>
    <Sequence name="02 Money as water" from={18 * fps} durationInFrames={Math.round((2.2 + 0.55) * fps)}><Water/></Sequence>
    <Sequence name="03 M0 cash and bank reserves" from={Math.round(20.2 * fps)} durationInFrames={Math.round((7.1 + 0.55) * fps)}><BaseMoney/></Sequence>
    <Sequence name="04 M1 public spendable money" from={Math.round(27.3 * fps)} durationInFrames={Math.round(10.55 * fps)}><Spendable/></Sequence>
    <Sequence name="05 M2 Indonesia" from={Math.round(37.3 * fps)} durationInFrames={Math.round((8.1 + 0.55) * fps)}><BroadMoney/></Sequence>
    <Sequence name="06 Authentic BI evidence" from={Math.round(45.4 * fps)} durationInFrames={Math.round((4.2 + 0.55) * fps)}><Evidence/></Sequence>
    <Sequence name="07 M3 euro area" from={Math.round(49.6 * fps)} durationInFrames={Math.round((8.4 + 0.55) * fps)}><Euro/></Sequence>
    <Sequence name="08 Jurisdictions and reserves" from={58 * fps} durationInFrames={Math.round((7.4 + 0.55) * fps)}><Boundaries/></Sequence>
    <Sequence name="09 Origin of new money" from={Math.round(65.4 * fps)} durationInFrames={Math.round((6.3 + 0.55) * fps)}><Question/></Sequence>
    <Sequence name="10 Credit creates a deposit and liability" from={Math.round(71.7 * fps)} durationInFrames={Math.round((11.7 + 0.55) * fps)}><Credit/></Sequence>
    <Sequence name="11 Capital liquidity and risk" from={Math.round(83.4 * fps)} durationInFrames={Math.round((6.5 + 0.55) * fps)}><Limits/></Sequence>
    <Sequence name="12 Cash withdrawals" from={Math.round(89.9 * fps)} durationInFrames={Math.round((5.9 + 0.55) * fps)}><Withdrawals/></Sequence>
    <Sequence name="13 Rates business and investment" from={Math.round(95.8 * fps)} durationInFrames={Math.round((13.6 + 0.55) * fps)}><Rates/></Sequence>
    <Sequence name="14 M2 is no stock market guarantee" from={Math.round(109.4 * fps)} durationInFrames={Math.round((9.4 + 0.55) * fps)}><Market/></Sequence>
    <Sequence name="15 Circulation and production" from={Math.round(118.8 * fps)} durationInFrames={Math.round((8.4 + 0.55) * fps)}><Inflation/></Sequence>
    <Sequence name="16 Wangsit closing and final hold" from={Math.round(127.2 * fps)} durationInFrames={Math.ceil(140.88 * fps) - Math.round(127.2 * fps)}><Closing/></Sequence>
    <Sequence name="Water surface to M0 transition" from={Math.round(19.9 * fps)} durationInFrames={Math.round(.95 * fps)}><WaterSurfaceHandoff/></Sequence>
    <Sequence name="Cash coin to M1 transition" from={Math.round(26.95 * fps)} durationInFrames={Math.round(.85 * fps)}><CoinLensHandoff/></Sequence>
    <Sequence name="Question to balance sheet handoff" from={Math.round(71.35 * fps)} durationInFrames={Math.round(.9 * fps)}><LedgerHandoff/></Sequence>
    <Sequence name="Payment to circulation handoff" from={Math.round(118.5 * fps)} durationInFrames={Math.round(.8 * fps)}><PaymentHandoff/></Sequence>
  </>;
};
