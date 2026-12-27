import React from "react";
import {registerRoot} from "remotion";
import {Composition, AbsoluteFill, Sequence, useCurrentFrame, interpolate, spring, Audio, staticFile} from "remotion";

const scenes = [
 {title:"NO CRANES. NO TRUCKS.",caption:"How did they build it?",type:"hero",sub:"THE GREAT PYRAMID"},
 {title:"A KINGDOM-SIZED PROJECT",caption:"Ancient Egypt · Giza",type:"map",sub:"AROUND 4,500 YEARS AGO"},
 {title:"MEASURE FIRST",caption:"Observation · ropes · levels",type:"survey",sub:"PLANNING THE SITE"},
 {title:"STONE FROM THE EARTH",caption:"Quarries supplied limestone",type:"quarry",sub:"CUT AND SHAPE"},
 {title:"THE NILE WAS THE HIGHWAY",caption:"Boats moved heavy stone",type:"boat",sub:"AN ANCIENT SUPPLY CHAIN"},
 {title:"HUMAN POWER + SLEDGES",caption:"Ropes · wood · teamwork",type:"sledge",sub:"MOVING THE BLOCKS"},
 {title:"A LITTLE WATER HELPS",caption:"Damp sand can reduce friction",type:"friction",sub:"PHYSICS IN ACTION"},
 {title:"HOW DID THEY GO UP?",caption:"Ramps likely played a role",type:"ramp",sub:"THE BIG QUESTION"},
 {title:"THE RAMP MYSTERY",caption:"Exact design remains debated",type:"mystery",sub:"NO SINGLE PROVEN ANSWER"},
 {title:"LAYER BY LAYER",caption:"Teams built and finished the pyramid",type:"build",sub:"A MASSIVE HUMAN EFFORT"},
 {title:"THEN VS NOW",caption:"Cranes · GPS · diamond saws",type:"compare",sub:"SAME ENGINEERING PRINCIPLES"},
 {title:"ANCIENT ENGINEERING",caption:"What impressed you most?",type:"final",sub:"LIKE · COMMENT · SUBSCRIBE"}
];
const C = {sand:"#c5a77a",sand2:"#e6cf9e",stone:"#d8c39b",dark:"#3c342a",water:"#477f91",blue:"#8bc5d4",green:"#55744b",gold:"#f4c76a",ink:"#29251f"};
const Chibi = ({x=540,y=1110,scale=1,face="normal"}) => <g transform={`translate(${x} ${y}) scale(${scale})`}>
 <path d="M-34 12 Q-48 55 -39 88 L39 88 Q48 55 34 12Z" fill="#b56d3e" stroke={C.ink} strokeWidth="7"/>
 <circle cy="-28" r="52" fill="#f0c99a" stroke={C.ink} strokeWidth="7"/>
 <path d="M-48 -45 Q-36 -91 4 -82 Q47 -75 51 -40Z" fill="#344d38" stroke={C.ink} strokeWidth="7"/>
 <circle cx="-17" cy="-28" r="6" fill={C.ink}/><circle cx="17" cy="-28" r="6" fill={C.ink}/>
 {face==="shock"?<ellipse cy="-2" rx="13" ry="17" fill={C.ink}/>:<path d="M-15 0 Q0 13 15 0" fill="none" stroke={C.ink} strokeWidth="6" strokeLinecap="round"/>}
 <path d="M-28 20 L-74 -10 M28 20 L75 -5" stroke={C.ink} strokeWidth="9" strokeLinecap="round"/>
 <path d="M-83 -17 l18 4 -9 16 M84 -13 l-18 3 9 16" stroke="#fff" strokeWidth="11" strokeLinecap="round" fill="none"/>
</g>;
const Block = ({x,y,s=1})=><g transform={`translate(${x} ${y}) scale(${s})`}>
 <path d="M0 0 L65 -30 L130 0 L65 34Z" fill="#f0dfbb" stroke={C.ink} strokeWidth="5"/>
 <path d="M0 0 V48 L65 82 V34Z" fill="#b79b70" stroke={C.ink} strokeWidth="5"/>
 <path d="M65 34 L130 0 V48 L65 82Z" fill="#d1b88c" stroke={C.ink} strokeWidth="5"/>
</g>;
const Pyramid = ({x=540,y=1090,w=700})=><g>
 <path d={`M${x-w/2} ${y} L${x} ${y-w*.82} L${x+w/2} ${y}Z`} fill="#d8c49c" stroke={C.ink} strokeWidth="8"/>
 <path d={`M${x} ${y-w*.82} L${x+w/2} ${y} L${x} ${y}Z`} fill="#b69a70" opacity=".85"/>
 {Array.from({length:8},(_,i)=><path key={i} d={`M${x-w/2+i*w/8} ${y-i*w*.82/8} L${x+w/2-i*w/8} ${y-i*w*.82/8}`} stroke="#9f865e" strokeWidth="4" opacity=".8"/>)}
</g>;
const SceneArt = ({type,frame})=>{
 const drift=interpolate(frame,[0,337],[0,1]);
 return <svg viewBox="0 0 1080 1920" width="100%" height="100%" style={{position:"absolute",inset:0}}>
 <defs>
  <linearGradient id="sky" x2="0" y2="1"><stop stopColor="#6e9eaa"/><stop offset="1" stopColor="#e9cf9f"/></linearGradient>
  <linearGradient id="sand" x2="0" y2="1"><stop stopColor="#d9bd8c"/><stop offset="1" stopColor="#a98458"/></linearGradient>
 </defs>
 <rect width="1080" height="1920" fill="url(#sky)"/>
 <circle cx="850" cy="340" r="125" fill="#f6d58b" opacity=".8"/>
 <path d="M0 1220 Q250 1130 480 1210 T1080 1170 V1920 H0Z" fill="url(#sand)"/>
 <path d="M0 1320 Q280 1250 520 1330 T1080 1280" fill="none" stroke="#ecd4a5" strokeWidth="18" opacity=".55"/>
 {type==="hero"||type==="final"||type==="build" ? <><Pyramid x={540} y={1260} w={type==="hero"?850:760}/><Pyramid x={160} y={1330} w={190}/><Pyramid x={910} y={1320} w={230}/>{type==="hero"&&<g><rect x="70" y="1110" width="190" height="85" rx="12" fill="#46535a"/><path d="M165 1110 V880 M165 900 L270 900" stroke="#35434a" strokeWidth="24"/><rect x="244" y="890" width="55" height="55" fill="#46535a"/><Chibi x={360} y={1220} scale={1.15} face="shock"/></g>}</>:null}
 {type==="map"&&<g><path d="M0 700 Q240 580 450 700 T1080 680" stroke={C.water} strokeWidth="130" fill="none"/><path d="M0 710 Q240 590 450 710 T1080 690" stroke="#8ec5c8" strokeWidth="12" fill="none"/><Pyramid x={650} y={1260} w={450}/><text x="540" y="530" textAnchor="middle" fontSize="55" fontWeight="bold" fill={C.ink}>NILE RIVER → GIZA</text><Chibi x={300} y={1190} scale={.8}/></g>}
 {type==="survey"&&<g><Pyramid x={650} y={1280} w={500}/><path d="M220 1220 L220 700 M150 1220 L290 1220 M220 700 L510 1220" stroke={C.ink} strokeWidth="13" fill="none"/><path d="M160 770 L280 770 M220 700 L220 620" stroke={C.gold} strokeWidth="10"/><Chibi x={340} y={1210} scale={1}/><path d="M330 1050 L820 1050" stroke="#fff" strokeWidth="5" strokeDasharray="12 12"/></g>}
 {type==="quarry"&&<g><path d="M0 850 L250 470 L430 760 L650 400 L1080 850Z" fill="#9c805d" stroke={C.ink} strokeWidth="8"/>{Array.from({length:5},(_,i)=><Block key={i} x={120+i*175} y={1190-i%2*70} s={.8}/>)}<Chibi x={760} y={1130} scale={1.1}/><path d="M770 1040 L900 920" stroke={C.ink} strokeWidth="15"/><path d="M885 905 l45 20 -34 30Z" fill="#8c8c8c"/></g>}
 {type==="boat"&&<g><path d="M0 1150 Q260 1080 520 1150 T1080 1130" stroke={C.water} strokeWidth="230" fill="none"/><path d="M170 1120 L830 1120 L720 1280 L300 1280Z" fill="#76523a" stroke={C.ink} strokeWidth="10"/><path d="M480 1100 V760 L700 1080Z" fill="#f4e2b7" stroke={C.ink} strokeWidth="9"/>{[0,1,2].map(i=><Block key={i} x={330+i*150} y={1050} s={.8}/>)}<Chibi x={200} y={1140} scale={.9}/></g>}
 {type==="sledge"||type==="friction" ? <g><path d="M180 1260 L900 1260" stroke="#6e482d" strokeWidth="32"/><path d="M250 1300 Q540 1380 820 1300" stroke="#e8d0a1" strokeWidth="20" fill="none"/><Block x={430} y={1080} s={1.8}/><path d="M400 1280 L300 1380 M670 1280 L780 1380" stroke="#6e482d" strokeWidth="16"/><path d="M300 1380 Q190 1370 150 1300 M780 1380 Q890 1370 930 1300" stroke="#5b3c29" strokeWidth="12" fill="none"/><Chibi x={240} y={1170} scale={.9}/><Chibi x={850} y={1170} scale={.9}/>{type==="friction"&&<g><path d="M100 1500 Q500 1420 980 1500" fill="none" stroke="#4c9aa6" strokeWidth="22"/><text x="540" y="1610" textAnchor="middle" fontSize="48" fill={C.ink} fontWeight="bold">DAMP SAND = LESS FRICTION</text></g>}</g>:null}
 {type==="ramp"||type==="mystery" ? <g><Pyramid x={670} y={1320} w={590}/><path d="M110 1320 L670 740 L830 740 L370 1320Z" fill="#b48c5d" stroke={C.ink} strokeWidth="8"/><Block x={440} y={1020} s={.85}/><Chibi x={230} y={1190} scale={1} face={type==="mystery"?"shock":"normal"}/>{type==="mystery"&&<g><ellipse cx="840" cy="510" rx="115" ry="85" fill="white" stroke={C.ink} strokeWidth="8"/><text x="840" y="545" textAnchor="middle" fontSize="110" fontWeight="bold" fill={C.ink}>?</text></g>}</g>:null}
 {type==="compare"&&<g><Pyramid x={265} y={1310} w={390}/><g transform="translate(650 770)"><rect x="0" y="0" width="330" height="430" rx="28" fill="#52656b" stroke={C.ink} strokeWidth="8"/><path d="M150 0 V-300 M150 -260 H330 M300 -260 V-200" stroke="#f3c76c" strokeWidth="26" fill="none"/><rect x="265" y="-220" width="75" height="75" fill="#e3bd7c" stroke={C.ink} strokeWidth="7"/><Chibi x={120} y={460} scale={.85}/></g><text x="265" y="1450" textAnchor="middle" fontSize="48" fill={C.ink} fontWeight="bold">THEN</text><text x="800" y="1450" textAnchor="middle" fontSize="48" fill={C.ink} fontWeight="bold">NOW</text></g>}
 </svg>;
};
const Scene=({scene,index})=>{
 const f=useCurrentFrame(); const enter=spring({frame:f,fps:30,config:{damping:18}});
 const bob=Math.sin(f/13)*7;
 return <AbsoluteFill style={{overflow:"hidden",fontFamily:"Arial, sans-serif",color:"#28251f",opacity:interpolate(f,[0,18,336,354],[0,1,1,0],{extrapolateRight:"clamp"})}}>
  <div style={{position:"absolute",inset:0,transform:`scale(${interpolate(f,[0,354],[1.035,1.08],{extrapolateRight:"clamp"})})`,transformOrigin:"center"}}><SceneArt type={scene.type} frame={f}/></div>
  <div style={{position:"absolute",top:76,left:44,right:44,textAlign:"center",fontSize:56,fontWeight:1000,letterSpacing:1,color:"#2d2922",textShadow:"0 2px #fff8",transform:`translateY(${(1-enter)*45}px)`}}>{scene.title}</div>
  <div style={{position:"absolute",top:190,left:90,right:90,textAlign:"center",fontSize:32,fontWeight:800,color:"#fff",background:"#263c43dd",borderRadius:20,padding:"15px 20px",boxShadow:"0 8px 0 #0002"}}>{scene.caption}</div>
  <div style={{position:"absolute",bottom:210,left:65,right:65,textAlign:"center",fontSize:27,fontWeight:900,letterSpacing:3,color:"#fff",background:"#4b3927e8",border:"3px solid #f2d49c",borderRadius:18,padding:"13px 15px",transform:`translateY(${bob}px)`}}>{scene.sub}</div>
  <div style={{position:"absolute",bottom:85,left:45,right:45,display:"flex",justifyContent:"space-between",fontSize:22,fontWeight:900,color:"#3c342a"}}><span>ANCIENT ENGINEERING</span><span>{String(index+1).padStart(2,"0")} / 12</span></div>
  {index===0&&<div style={{position:"absolute",top:600,left:80,right:80,textAlign:"center",fontSize:64,fontWeight:1000,color:"#fff",textShadow:"0 5px 12px #000",opacity:interpolate(f,[0,18,65,90],[0,1,1,0],{extrapolateRight:"clamp"})}}>&lt;&lt;&lt; REWIND</div>}
  {index===11&&<div style={{position:"absolute",bottom:25,left:"28%",right:"28%",textAlign:"center",background:"#c63e2e",color:"white",fontSize:30,fontWeight:1000,borderRadius:50,padding:"12px 0"}}>SUBSCRIBE</div>}
 </AbsoluteFill>;
};
const Video=()=> <AbsoluteFill>
 {scenes.map((scene,i)=><Sequence key={scene.type} from={i*336} durationInFrames={354}><Scene scene={scene} index={i}/></Sequence>)}
 <Audio src={staticFile("voice.mp3")} volume={1}/>
 <Audio src={staticFile("foley.wav")} volume={0.22}/>
</AbsoluteFill>;
const Root=()=> <Composition id="PyramidsAncientModern" component={Video} durationInFrames={4050} fps={30} width={720} height={1280}/>;
registerRoot(Root);
