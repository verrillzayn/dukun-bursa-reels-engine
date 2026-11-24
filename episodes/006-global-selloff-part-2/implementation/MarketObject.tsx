import {useId} from 'react';
import {Img, staticFile} from 'remotion';

// Copied from episode 5; preserve the existing custom object artwork.
// These are conceptual objects, not securities, bullion products or historical charts.
export const MarketObject = ({kind, size=500}: {kind:'shares'|'gold'|'bitcoin'; size?:number}) => {
  const id=useId().replace(/:/g,'');
  if(kind==='gold') return <div style={{width:size,height:size,display:'flex',alignItems:'center',justifyContent:'center'}}><Img src={staticFile('episodes/006-global-selloff-part-2/assets/derived/gold-3-fit.svg')} style={{width:'82%',height:'65%',objectFit:'contain'}}/></div>;
  return <svg width={size} height={size} viewBox="0 0 600 600" style={{overflow:'visible'}}>
  <defs>
    <linearGradient id={`metal-${id}`} x1="0" y1="0" x2="1" y2="1"><stop stopColor={'#ADB78F'}/><stop offset="0.5" stopColor={'#626F48'}/><stop offset="1" stopColor={'#303A27'}/></linearGradient>
    <filter id={`contact-${id}`} x="-50%" y="-50%" width="200%" height="220%"><feDropShadow dx="10" dy="30" stdDeviation="18" floodColor="#000" floodOpacity="0.45"/></filter>
  </defs>
  {kind==='shares' ? <g transform="translate(50 95) rotate(-12 250 220)" filter={`url(#contact-${id})`}>
    {Array.from({length:9},(_,i)=><g key={i} transform={`translate(${i%3*150} ${Math.floor(i/3)*135})`}><path d="M0 28 L115 0 L140 22 L25 51 Z" fill="#8DA16B"/><path d="M0 28 L25 51 V134 L0 111Z" fill="#303D26"/><path d="M25 51 L140 22 V106 L25 134Z" fill="#596E40"/><path d="M45 70 L116 51 M45 89 L92 77" stroke="#A9BC86" strokeWidth="3" opacity="0.5"/></g>)}
  </g> : <g filter={`url(#contact-${id})`} transform="translate(300 290) rotate(-18) scale(1 .86)">
    <circle cy="24" r="217" fill="#313C27"/>
    <circle r="217" fill={`url(#metal-${id})`} stroke="#A7B67F" strokeWidth="6"/>
    <circle r="187" fill="none" stroke="#C4CEA9" strokeWidth="3" opacity="0.5"/>
    {Array.from({length:40},(_,i)=><path key={i} d="M0 -198 V-210" stroke="#D5DBBC" strokeWidth="3" transform={`rotate(${i*9})`} opacity="0.5"/>)}
    <text y="86" textAnchor="middle" fill="#E8EDD8" fontFamily="Arial" fontSize="280">₿</text>
  </g>}
</svg>;
};

