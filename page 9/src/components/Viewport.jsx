import React,{useEffect,useRef,useState} from 'react';
import * as T from 'three';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';
import {buildModel} from '../models';
import {Play,Pause,RotateCcw,Plus,Minus,Download} from 'lucide-react';

// Share a single WebGL context across the scene cards. Static views only draw on change.
let renderer, environment;
function init(){
  if(renderer)return;
  renderer=new T.WebGLRenderer({alpha:true,antialias:true});
  renderer.toneMapping=T.ACESFilmicToneMapping;
  renderer.toneMappingExposure=.96;
  const pmrem=new T.PMREMGenerator(renderer);
  const room=new RoomEnvironment();
  environment=pmrem.fromScene(room,.035).texture;
  room.dispose();pmrem.dispose();
}
const hues={emerald:0x00ffac,cyan:0x00d5ff,purple:0xb66bff};
const angles={rover:[.96,.37],bike:[.48,.24],helmet:[.48,.12],mech:[.48,.21],lounge:[.46,.38],drone:[.57,.61],chair:[.61,.26],android:[-.42,.19],blaster:[.56,.23]};
export default function Viewport({kind,mini=false,spin=false,detail=2,wire=false,finish='',metal=.65,rough=.29,hue='emerald',power=.6,onStats}){
 const canvas=useRef(), api=useRef({});
 const [moving,setMoving]=useState(()=>spin&&!matchMedia('(prefers-reduced-motion: reduce)').matches);
 const [painted,setPainted]=useState('');
 const viewKey=kind+'-'+detail;
 const loading=painted!==viewKey;
 const [fallback,setFallback]=useState(false);
 const [saving,setSaving]=useState(false);
 const [status,setStatus]=useState('');
 useEffect(()=>{
   const motion=matchMedia('(prefers-reduced-motion: reduce)');
   const stop=()=>{if(motion.matches)setMoving(false)};
   motion.addEventListener('change',stop);
   return ()=>motion.removeEventListener('change',stop);
 },[]);
 async function exportModel(){
   const model=api.current.model;
   if(!model || saving)return;
   setSaving(true);setStatus('Preparing GLB…');
   try{
     const {checkedGLB}=await import('../checkExport');
     setStatus('Checking geometry and materials…');
     const buffer=await checkedGLB(model);
     const link=document.createElement('a');
     link.href=URL.createObjectURL(new Blob([buffer],{type:'model/gltf-binary'}));
     link.download=kind+'.glb';link.click();
     setStatus('GLB ready. Download requested.');
     setTimeout(()=>URL.revokeObjectURL(link.href),60000);
   }catch{setStatus("GLB export failed. Please retry.")}finally{setSaving(false)}
 }
 useEffect(()=>{
   if(!canvas.current)return;
   try{init()}catch{setFallback(true);return}
   const el=canvas.current,ctx=el.getContext('2d');
   const scene=new T.Scene(),camera=new T.OrthographicCamera(-1,1,1,-1,.1,100);
   scene.environment=environment;
   const {group,palette:m,cache}=buildModel(kind,detail);
   scene.add(group);
   const sun=new T.DirectionalLight(0xfff1dc,2.25);
   sun.position.set(3,6,4);
   const rim=new T.DirectionalLight(0x69caff,4);
   rim.position.set(-4,3,-3);
   scene.add(sun,rim,new T.HemisphereLight(0xe1f3ff,0x484c81,.92));
   const box=new T.Box3().setFromObject(group);
   const size=box.getSize(new T.Vector3());
   let [yaw,pitch]=angles[kind],zoom=1,visible=false,playing=false,frame=0,last=0,dirty=true,drag;
   let w=0,h=0,firstDraw=true;
   const start=()=>{if(visible&&!frame)frame=requestAnimationFrame(draw)};
   const refresh=()=>{dirty=true;start()};
   function draw(time){
     frame=0;
     if(!visible||!w||!h)return;
     if(playing&&!dirty&&time-last<32){start();return}
     if(playing&&!drag)yaw+=Math.min(time-last,65)*.00028;
     last=time;dirty=false;
     const radius=Math.hypot(size.x,size.z);
     const height=Math.abs(Math.cos(pitch))*size.y+Math.abs(Math.sin(pitch))*radius;
     const span=Math.max(height*.87,size.y,radius*h/w)*.596/zoom;
     Object.assign(camera,{left:-span*w/h,right:span*w/h,top:span,bottom:-span});
     camera.position.set(10*Math.sin(yaw)*Math.cos(pitch),10*Math.sin(pitch),10*Math.cos(yaw)*Math.cos(pitch));
     camera.lookAt(0,0,0);
     camera.updateProjectionMatrix();
     if(renderer.domElement.width!==w||renderer.domElement.height!==h)renderer.setSize(w,h,false);
     renderer.render(scene,camera);
     // Resizing clears the bitmap. Keep the previous frame until its replacement is ready.
     if(el.width!==w)el.width=w;
     if(el.height!==h)el.height=h;
     ctx.clearRect(0,0,w,h);ctx.drawImage(renderer.domElement,0,0);
     if(firstDraw){firstDraw=false;setPainted(viewKey)}
     if(playing)start();
   }
   const observer=new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;if(visible)refresh()},{rootMargin:'180px 0px'});
   observer.observe(el);
   const resize=new ResizeObserver(()=>{
     const scale=Math.min(devicePixelRatio,mini?1.4:2);
     const width=Math.round(el.clientWidth*scale),height=Math.round(el.clientHeight*scale);
     if(!width||!height||(width===w&&height===h))return;
     w=width;h=height;refresh();
   });
   resize.observe(el);
   function rotate(x,y){yaw+=x;pitch=T.MathUtils.clamp(pitch+y,-1.35,1.35);refresh()}
   api.current={
    model:group,
    play(v){playing=v;refresh()},
    reset(){[yaw,pitch]=angles[kind];zoom=1;refresh()},
    zoom(d){zoom=T.MathUtils.clamp(zoom*d,.65,2.5);refresh()},
    start(e){drag=[e.clientX,e.clientY];el.setPointerCapture(e.pointerId);setMoving(false)},
    move(e){if(drag){rotate((drag[0]-e.clientX)*.012,(e.clientY-drag[1])*.009);drag=[e.clientX,e.clientY]}},
    end(){drag=null},
    rotate,
    update({finish,metal,rough,power,hue,wire}){
      const neon=finish==='Holographic Neon';
      m.shell.color.set({'Carbon Fiber':0x39465a,'Organic Obsidian':0x3c2b55,'Holographic Neon':0x30aaba}[finish]??0xdce6ed);
      m.shell.metalness=metal;m.shell.roughness=Math.max(.055,rough);
      m.shell.emissive.set(neon?hues[hue]:0);m.shell.emissiveIntensity=.24;
      m.light.emissive.set(hues[hue]);m.light.emissiveIntensity=power*3.5;
      rim.color.set(hues[hue]);
      Object.values(m).forEach(mat=>{mat.wireframe=wire});
      refresh();
    }
   };
   setStatus("");
   if(onStats)onStats({parts:group.children.length,triangles:group.children.reduce((total,{geometry:g})=>total+(g.index??g.attributes.position).count/3,0)});
   return ()=>{cancelAnimationFrame(frame);observer.disconnect();resize.disconnect();cache.forEach(g=>g.dispose());Object.values(m).forEach(mat=>mat.dispose())};
 },[kind,detail,onStats]);
 useEffect(()=>api.current.play?.(moving),[moving,kind,detail]);
 useEffect(()=>api.current.update?.({finish,metal,rough,power,hue,wire}),[finish,metal,rough,power,hue,wire,kind,detail]);
 if(fallback)return <div className="relative h-full w-full"><img src={'./models/'+kind+'.webp'} alt={kind+' preview'} className="object-contain w-full h-full"/><small className="absolute bottom-1 left-2 text-slate-400">Static preview · WebGL unavailable</small></div>;
 function keys(e){
   if(['+','=','-','0'].includes(e.key)){
     e.preventDefault();
     if(e.key==='0')api.current.reset();
     else api.current.zoom(e.key==='-'?1/1.2:1.2);
     return;
   }
   const step={ArrowLeft:[.2,0],ArrowRight:[-.2,0],ArrowUp:[0,.14],ArrowDown:[0,-.14]}[e.key];
   if(step){e.preventDefault();setMoving(false);api.current.rotate(...step)}
 }
 return <div className={'model-window '+(mini?'mini':'')}>
   {loading&&<div className="model-loading" role="status">
     <img src={'./models/'+kind+'.webp'} alt="" loading={kind==='rover'?'eager':'lazy'}/>
     <span>Loading 3D model…</span>
   </div>}
   <canvas aria-busy={loading} ref={canvas} tabIndex={0} aria-label={kind+' 3D model. Drag or use arrow keys to rotate. Use plus and minus to zoom and zero to reset.'}
    onPointerDown={e=>api.current.start(e)} onPointerMove={e=>api.current.move(e)} onLostPointerCapture={()=>api.current.end()} onKeyDown={keys}/>
   <span className="export-notice" role="status" aria-live="polite">{status}</span>
   <div className="model-tools" role="group" aria-label={kind+" view controls"} aria-busy={saving}>
     <button title={moving?'Pause rotation':'Start rotation'} aria-label={moving?'Pause rotation':'Start rotation'} onClick={()=>setMoving(!moving)}>{moving?<Pause/>:<Play/>}</button>
     {!mini&&<><button title="Zoom out" aria-label="Zoom out" onClick={()=>api.current.zoom(1/1.2)}><Minus/></button><button title="Zoom in" aria-label="Zoom in" onClick={()=>api.current.zoom(1.2)}><Plus/></button></>}
     <button title="Download GLB" aria-label={'Download '+kind+' GLB'} disabled={saving} onClick={exportModel}>{saving?<span aria-hidden="true">…</span>:<Download/>}</button>
     <button title="Reset view" aria-label="Reset view" onClick={()=>api.current.reset()}><RotateCcw/></button>
   </div>
 </div>
}
