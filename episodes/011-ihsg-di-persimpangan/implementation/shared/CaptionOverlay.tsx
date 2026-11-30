import {useCurrentFrame,useVideoConfig} from 'remotion';
import {activeCaptionPage} from '../../../../src/primitives/Captions';
import words from '../../analysis/captions.json';
import {C} from './Art';
export const CaptionOverlay=()=>{const f=useCurrentFrame();const {fps}=useVideoConfig();const page=activeCaptionPage(words,f/fps*1000,5);
 if(!page.length)return null;
 return <div style={{position:'absolute',left:85,top:1650,width:910,textAlign:'center',fontSize:44,fontWeight:700,lineHeight:1.5}}><span style={{background:'#080C08',padding:'10px 8px',boxDecorationBreak:'clone'}}>{page.map(({word,active})=><span key={word.startMs} style={{color:active?C.ink:C.paper,background:active?C.green:'transparent',padding:'3px 5px'}}>{word.text}</span>)}</span></div>;
};
