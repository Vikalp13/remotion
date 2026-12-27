import React from "react";
import {registerRoot} from "remotion";
import {Composition, AbsoluteFill, Sequence, useCurrentFrame, interpolate, spring, Audio, staticFile} from "remotion";

const scenes = [
 {title:"घर की संसद",line:"पापा बोले — इस घर का CEO मैं हूँ!",bg:"#172554",who:["papa","mummy","dadi"],prop:"🏠"},
 {title:"दावेदार सामने",line:"मम्मी बोलीं — घर मेरे नियमों से चलता है!",bg:"#4c1d95",who:["papa","mummy","golu"],prop:"📋"},
 {title:"वोटिंग का खेल",line:"गोलू बोला — Wi-Fi बंद कर दूँ तो सब मान जाओगे!",bg:"#164e63",who:["papa","mummy","golu","dadi"],prop:"📶"},
 {title:"असली बॉस की एंट्री",line:"दादी ने कहा — पहले मेरी चाय और दवाई लाओ!",bg:"#713f12",who:["mummy","dadi","pihu"],prop:"☕"},
 {title:"फाइनल पंच",line:"पिहू बोली — सब मेरे बुलाते ही दौड़ते हो… बॉस तो मैं हूँ!",bg:"#831843",who:["papa","mummy","dadi","golu","pihu"],prop:"👑"}
];
const people = {
 papa:{name:"पापा",shirt:"#2563eb",hair:"#292524",skin:"#b87950",role:"CEO"},
 mummy:{name:"मम्मी",shirt:"#db2777",hair:"#1c1917",skin:"#d49a72",role:"MANAGER"},
 dadi:{name:"दादी",shirt:"#7c3aed",hair:"#e7e5e4",skin:"#c58b68",role:"CHAIRPERSON"},
 golu:{name:"गोलू",shirt:"#059669",hair:"#292524",skin:"#b87950",role:"WI-FI"},
 pihu:{name:"पिहू",shirt:"#f59e0b",hair:"#292524",skin:"#d49a72",role:"BOSS"}
};
const Person=({id,scale=1})=>{const p=people[id];return <div style={{width:170,height:310,position:"relative",transform:"scale("+scale+")",transformOrigin:"bottom center",filter:"drop-shadow(0 16px 10px #0005)"}}>
 <div style={{position:"absolute",top:0,left:34,width:102,height:110,borderRadius:"48% 48% 45% 45%",background:p.skin,border:"5px solid #2b211b",zIndex:2}}/>
 <div style={{position:"absolute",top:-4,left:32,width:108,height:48,borderRadius:"60% 60% 20% 20%",background:p.hair,zIndex:3}}/>
 <div style={{position:"absolute",top:42,left:60,width:12,height:12,borderRadius:20,background:"#211a18",zIndex:4}}/><div style={{position:"absolute",top:42,left:104,width:12,height:12,borderRadius:20,background:"#211a18",zIndex:4}}/>
 <div style={{position:"absolute",top:73,left:75,width:36,height:13,borderBottom:"5px solid #7f1d1d",borderRadius:"50%",zIndex:4}}/>
 <div style={{position:"absolute",top:100,left:14,width:142,height:180,borderRadius:"40px 40px 15px 15px",background:p.shirt,border:"5px solid #2b211b",zIndex:1}}/>
 <div style={{position:"absolute",bottom:0,left:34,width:38,height:42,background:"#292524",borderRadius:"8px 8px 0 0"}}/><div style={{position:"absolute",bottom:0,right:34,width:38,height:42,background:"#292524",borderRadius:"8px 8px 0 0"}}/>
 <div style={{position:"absolute",top:145,left:0,right:0,textAlign:"center",color:"white",fontWeight:900,fontSize:20,zIndex:5}}>{p.role}</div>
 </div>};
const Scene=({data,index})=>{const f=useCurrentFrame();const enter=spring({frame:f,fps:25,config:{damping:14}});const bob=Math.sin(f/10)*5;
 return <AbsoluteFill style={{background:data.bg,fontFamily:"Noto Sans Devanagari, sans-serif",color:"white",overflow:"hidden"}}>
  <div style={{position:"absolute",inset:0,background:"radial-gradient(ellipse at 50% 35%,#ffffff30,transparent 65%)"}}/>
  <div style={{position:"absolute",top:80,left:0,right:0,textAlign:"center",fontSize:62,fontWeight:1000,textShadow:"0 7px 14px #0008"}}>{data.title}</div>
  <div style={{position:"absolute",top:210,left:"10%",width:"80%",height:540,background:"#f5e6c8",border:"10px solid #6b4226",borderRadius:45,boxShadow:"0 30px 50px #0006",transform:"perspective(900px) rotateX(4deg)"}}>
   <div style={{position:"absolute",top:35,left:0,right:0,textAlign:"center",fontSize:68}}> {data.prop} </div>
   <div style={{position:"absolute",bottom:35,left:0,right:0,textAlign:"center",color:"#633b23",fontSize:30,fontWeight:900}}>FAMILY BOARD MEETING</div>
  </div>
  <div style={{position:"absolute",bottom:245,left:0,right:0,display:"flex",justifyContent:"center",alignItems:"end",gap:10,transform:"translateY("+(1-enter)*120+"px)"}}>
   {data.who.map((id,i)=><div key={id} style={{transform:"translateY("+Math.sin(f/9+i)*bob+"px) scale("+ (data.who.length>3?.72:.88)+")"}}><Person id={id}/></div>)}
  </div>
  <div style={{position:"absolute",bottom:100,left:"7%",width:"86%",padding:"25px 30px",borderRadius:28,background:"#fff",color:"#1e293b",fontSize:39,lineHeight:1.35,fontWeight:950,textAlign:"center",boxShadow:"0 10px 0 #0005"}}>{data.line}</div>
  <div style={{position:"absolute",bottom:28,left:0,right:0,textAlign:"center",fontSize:22,letterSpacing:3,fontWeight:900}}>घर में असली बॉस कौन? • HINDI FAMILY COMEDY</div>
 </AbsoluteFill>};
const Video=()=>{const f=useCurrentFrame();return <AbsoluteFill style={{background:"#111"}}>{scenes.map((s,i)=><Sequence key={i} from={i*240} durationInFrames={240}><Scene data={s} index={i}/></Sequence>)}<Audio src={staticFile("voice.mp3")} volume={1}/><Audio src={staticFile("music.wav")} volume={0.18}/><div style={{position:"absolute",bottom:0,left:0,right:0,height:12,background:"#ffffff40"}}><div style={{height:"100%",width:(f/1200*100)+"%",background:"#facc15"}}/></div></AbsoluteFill>};
const Root=()=> <Composition id="FamilyBoss" component={Video} durationInFrames={1200} fps={25} width={1080} height={1920}/>;
registerRoot(Root);
