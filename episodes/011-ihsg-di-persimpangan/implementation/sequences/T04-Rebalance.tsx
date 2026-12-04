import {AbsoluteFill, Easing, Interactive} from 'remotion';
import {C, Paper, mix, phase, useTime, TRAVEL} from '../shared/Art';

export const T04 = () => {
  const t = useTime();
  const turn = phase(t, 6.45, 7.65, Easing.bezier(.6, 0, .2, 1));
  const reveal = phase(t, 7.45, 8.46);
  const brpt = phase(t, 10.08, 11.35, Easing.bezier(.6, -.12, .8, .3));
  const drop = phase(t, 12.92, 14.4, TRAVEL);
  const exitA = phase(t, 16.52, 17.32, Easing.bezier(.5, 0, .85, .4));
  const exitB = phase(t, 17.05, 18.05, Easing.bezier(.5, 0, .85, .4));
  // Follow the arriving slip, hold the destination, then open into T05's world.
  const follow = phase(t, 12.65, 14.15, TRAVEL) * (1-phase(t, 16.7, 18.5, TRAVEL));
  const settle = phase(t, 16.7, 18.5, TRAVEL);
  const relief = (1-settle) * reveal;
  const depth = 1-settle;
  const slip = 1-phase(t, 15.0, 16.25);
  return <AbsoluteFill style={{color:C.paper,fontFamily:'Arial',overflow:'hidden'}}>
    <div style={{position:'absolute',inset:0,opacity:reveal,translate:`${20*follow}px ${-130*follow}px`,scale:1+.13*follow,transformOrigin:'540px 950px',perspective:1800}}>
      <Interactive.Div name="Effective date" style={{position:'absolute',left:100,top:280,fontSize:34,letterSpacing:5,color:C.green,opacity:(1-settle)*(1-follow)}}>1 DES / MSCI</Interactive.Div>
      <Interactive.Div name="Global Standard sorting tray" style={{position:'absolute',left:100,top:385,width:880,height:310,border:`3px solid ${C.muted}`,boxSizing:'border-box',transform:`rotateY(${-5*depth}deg) rotateX(${6*depth}deg)`,transformOrigin:'50% 100%'}}>
        <div style={{position:'absolute',inset:0,opacity:relief,background:'linear-gradient(135deg,#b4bca52b,#182218cc 60%,#090e09)',boxShadow:'inset 0 2px 0 #fff5, inset 0 -18px 26px #000b, 10px 17px 0 #080d08, 24px 35px 30px #0009'}}/>
        <div style={{position:'relative',padding:'30px 34px',fontSize:49,fontWeight:700,letterSpacing:2}}>GLOBAL STANDARD</div>
        <div style={{position:'absolute',left:34,top:150,fontSize:37,color:C.muted,opacity:settle}}>BRPT &amp; BRMS keluar</div>
      </Interactive.Div>
      <Interactive.Div name="Small Cap receiving tray" style={{position:'absolute',left:100,top:930,width:880,height:445,border:`3px solid ${C.green}`,boxSizing:'border-box',transform:`rotateY(${4*depth}deg) rotateX(${6*depth}deg)`,transformOrigin:'50% 0%'}}>
        <div style={{position:'absolute',inset:0,opacity:relief,background:'linear-gradient(145deg,#a5ca5838,#152211d9 55%,#070e07)',boxShadow:'inset 0 2px 0 #e5ffc06b,inset 0 -20px 26px #000a,12px 20px 0 #070d07,25px 40px 35px #0009'}}/>
        <div style={{position:'relative',padding:'30px 34px',fontSize:49,fontWeight:700,color:C.green,letterSpacing:2}}>SMALL CAP</div>
      </Interactive.Div>
      <Interactive.Div name="BRPT leaves Standard" style={{position:'absolute',left:mix(175,-560,brpt),top:540+65*brpt,fontFamily:'Impact',fontSize:96,color:C.ink,rotate:`${-14*brpt-3}deg`,opacity:1-phase(t,10.9,11.45)}}>
        <Paper style={{inset:'-10px -25px',width:275,height:137}}/><span style={{position:'relative'}}>BRPT</span>
        <div style={{height:7,background:C.red,width:`${phase(t,10.08,10.5)*100}%`,position:'absolute',top:'50%'}}/>
      </Interactive.Div>
      <Interactive.Div name="BRMS moves to Small Cap" style={{position:'absolute',left:mix(595,438,drop)+60*Math.sin(Math.PI*drop),top:mix(540,1038,drop),fontFamily:'Impact',fontSize:96,color:C.green,rotate:`${(3-9*Math.sin(Math.PI*drop)) * slip}deg`,scale:1+.08*Math.sin(Math.PI*drop),textShadow:`${4*slip}px ${7*slip}px ${12*slip}px #0009`}}>
        <div style={{position:'absolute',inset:'-9px -25px',opacity:slip,background:'linear-gradient(130deg,#304827,#111e10)',border:`2px solid ${C.green}`,boxShadow:'2px 4px 0 #52613b,7px 11px 0 #050b05,20px 29px 20px #0009'}}/><span style={{position:'relative'}}>BRMS</span>
      </Interactive.Div>
      <Interactive.Div name="BRPT exit annotation" style={{position:'absolute',left:102,top:735,fontSize:31,letterSpacing:2,color:C.red,opacity:phase(t,10.7,11.3)*(1-settle)}}>BRPT KELUAR</Interactive.Div>
      <Interactive.Div name="Membership drop path" style={{position:'absolute',left:744,top:715,width:4,height:170,background:C.green,opacity:phase(t,12.45,12.9)*(1-phase(t,14.4,14.85)),scale:`1 ${1-drop*.7}`,transformOrigin:'top'}}>
        <div style={{position:'absolute',bottom:-1,left:-10,width:20,height:20,borderRight:`4px solid ${C.green}`,borderBottom:`4px solid ${C.green}`,rotate:'45deg'}}/>
      </Interactive.Div>
      <Interactive.Div name="Seven former Small Cap constituents" style={{position:'absolute',left:145,top:1185,width:790,color:C.ink}}>
        <div style={{display:'flex',justifyContent:'space-between',fontFamily:'Impact',fontSize:54,translate:`${-1150*exitA}px ${25*exitA}px`,rotate:`${-2-4*exitA}deg`,opacity:1-exitA*.65}}>
          {['AVIA','CTRA','MTEL','EMTK'].map((ticker,i)=><div key={ticker} style={{position:'relative',padding:'5px 12px',rotate:`${i%2?2:-1}deg`,background:C.paper,boxShadow:'1px 3px 0 #929b80,6px 9px 0 #080d08,12px 15px 15px #0007'}}>{ticker}</div>)}
        </div>
        <div style={{display:'flex',justifyContent:'space-evenly',fontFamily:'Impact',fontSize:54,marginTop:30,translate:`${1150*exitB}px ${25*exitB}px`,rotate:`${2+4*exitB}deg`,opacity:1-exitB*.65}}>
          {['JSMR','RAJA','WIFI'].map((ticker,i)=><div key={ticker} style={{padding:'5px 14px',rotate:`${i%2?-2:1}deg`,background:C.paper,boxShadow:'1px 3px 0 #929b80,6px 9px 0 #080d08,12px 15px 15px #0007'}}>{ticker}</div>)}
        </div>
      </Interactive.Div>
      <Interactive.Div name="Seven stocks leave Small Cap" style={{position:'absolute',left:102,top:1420,fontSize:36,letterSpacing:1,color:C.red,opacity:phase(t,15.18,15.6)*(1-settle)}}><span style={{fontSize:72,fontFamily:'Impact'}}>7</span> SAHAM KELUAR</Interactive.Div>
    </div>
    {t < 8.1 && <Interactive.Div name="Calendar closing page" style={{position:'absolute',inset:0,perspective:1600,opacity:1-phase(t,7.55,8.05)}}>
      <div style={{position:'absolute',left:178,top:453,width:720,height:850,background:C.paper,opacity:1-turn,boxShadow:'5px 7px 0 #9ca28d,10px 14px 0 #576247,25px 38px 50px #000b',rotate:`${mix(-7,-2,phase(t,0,4.6))}deg`,scale:mix(1.17,1.02,phase(t,0,4.8)),transform:`translate(${400*turn}px, ${-1120*turn}px) rotateX(${-112*turn}deg) rotateY(${12*turn}deg)`,transformOrigin:'50% 0%'}}/>
      <Paper style={{left:170,top:435,width:720,height:850,rotate:`${mix(-7,-2,phase(t,0,4.6))}deg`,scale:mix(1.17,1.02,phase(t,0,4.8)),transform:`translate(${400*turn}px, ${-1120*turn}px) rotateX(${-112*turn}deg) rotateY(${12*turn}deg)`,transformOrigin:'50% 0%'}}>
        <div style={{height:125,background:C.green,padding:'30px 40px',boxSizing:'border-box',fontSize:37,fontWeight:800,letterSpacing:5}}>PENUTUPAN</div>
        <div style={{fontFamily:'Impact',fontSize:360,lineHeight:1,textAlign:'center',paddingTop:35}}>30</div>
        <div style={{fontFamily:'Impact',fontSize:126,lineHeight:1,textAlign:'center'}}>NOVEMBER</div>
        <div style={{margin:'36px 44px 0',height:3,background:C.ink}}/>
        <div style={{fontSize:29,textAlign:'center',marginTop:26,letterSpacing:3}}>REBALANCING MSCI</div>
        <div style={{position:'absolute',left:80,top:-14,width:22,height:47,background:'linear-gradient(90deg,#4a5340,#bac4ad,#5c6950)',borderRadius:12,boxShadow:'520px 0 0 #78816B'}}/>
      </Paper>
      <Interactive.Div name="Closing emphasis" style={{position:'absolute',left:110,top:1410,fontFamily:'Impact',fontSize:90,color:C.green,rotate:'-4deg',scale:mix(1.14,1,phase(t,2.14,2.6)),opacity:phase(t,2.14,2.5)*(1-turn)}}>HARI INI.</Interactive.Div>
    </Interactive.Div>}
  </AbsoluteFill>;
};


