import {useCurrentFrame,useVideoConfig} from 'remotion';
import words from '../../analysis/captions.json';
import {C} from './Art';

const pages: (typeof words)[]=[];
let page:typeof words=[];
for(const word of words){
  page.push(word);
  if(page.length>=5 || /[.!?]$/.test(word.text)){pages.push(page);page=[];}
}
if(page.length)pages.push(page);
export const CaptionOverlay=()=>{
  const frame=useCurrentFrame();const {fps}=useVideoConfig();const ms=frame/fps*1000;
  const active=pages.find(p=>ms>=p[0].startMs&&ms<=p[p.length-1].endMs+100);
  if(!active)return null;
  const top=frame<696?1510:frame<1963?1520:frame<2961?1550:frame<3934?1530:frame<4307?1530:1550;
  return <div style={{position:'absolute',left:90,top,width:900,textAlign:'center',fontFamily:'Arial',fontSize:45,fontWeight:700,lineHeight:1.45,color:C.paper}}>
    <span style={{background:'#090C0B',padding:'8px 10px',boxDecorationBreak:'clone'}}>{active.map(w=><span key={w.startMs} style={{padding:'3px 3px',background:ms>=w.startMs&&ms<w.endMs?C.green:'transparent',color:ms>=w.startMs&&ms<w.endMs?C.ink:C.paper}}>{w.text}</span>)}</span>
  </div>;
};
