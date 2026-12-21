import React, {useRef,useEffect,useState} from 'react'
import {createRoot} from 'react-dom/client'
import {City,Lace,Stamp} from './Ornaments'
import './style.css'

const stops = [
 ['Freedom Square','Look up to the golden figure of St George above the square, then follow the rooftops into the old town.','48%'],
 ['Gabriadze Clock Tower','A leaning clock, a painted façade and a tiny theatre. Watch the tower rise above the balconies of Shavteli Street.','0%'],
 ['Abanotubani','Beneath the brick domes of the bath district, hot sulphur springs still feed the baths.','52%'],
 ['Metekhi','Across the river, the church and the rider on the cliff stand against the sky. Look for the bend in the Mtkvari below.','72%'],
 ['Chronicle of Georgia','Walk between towering bronze reliefs on the hill above the Tbilisi Sea.','54%'],
 ['Holy Trinity Cathedral','The last stop is Sameba. As evening settles over the city, light spills from the cathedral doors.','50%']
]
const routes = [
 {name:'The grand tour',hours:6,price:240,stops:[0,1,2,3,4,5],features:'Photographer, aerial footage and transfers'},
 {name:'Old Tbilisi',hours:3,price:140,stops:[1,2,3],features:'Sulphur bath visit and wine tasting'},
 {name:'At dusk',hours:4,price:190,stops:[4,5],features:'Sunset at the monument and dinner with a view'}
]
const number=(n:number)=>String(n+1).padStart(2,'0')
function App(){
 const [photo,setPhoto]=useState(1), [tour,select]=useState(routes[0])
 const [index,show]=useState(0),[playing,play]=useState(false)
 const dialog=useRef<HTMLDialogElement>(null)
 const film=useRef<HTMLElement>(null),video=useRef<HTMLVideoElement>(null)
 const controls=useRef({start:()=>{},pause:()=>{},go:(_:number)=>{}})
 useEffect(()=>{
  const area=film.current!,v=video.current!,screen=v.parentElement!
  let running=false,frame=0,progress=0,request=0,url=''
  const distance=()=>area.offsetHeight-screen.offsetHeight
  const position=()=>Math.min(1,Math.max(0,(scrollY-area.offsetTop)/distance()))
  const paint=(t:number)=>{
   progress=t
   show(Math.round(t*5))
   // Follow the subject through each transition when a portrait screen crops the film.
   const a=Math.floor(t*5), b=Math.min(a+1,5), u=t*5-a
   const mix=u*u*(3-2*u)
   const x=parseFloat(stops[a][2])*(1-mix)+parseFloat(stops[b][2])*mix
   v.style.objectPosition=x+'% center'
   screen.style.setProperty('--progress',String(t))
  }
  function pause(){
   running=false;request++;cancelAnimationFrame(frame);v.pause();play(false)
  }
  function scroll(t:number){
   window.scrollTo({top:area.offsetTop+t*distance(),behavior:'instant'})
   paint(t)
  }
  function seek(){
   if(running){
    if(Math.abs(position()-progress)<.003)return
    pause()
   }
   const t=position()
   paint(t)
   if(v.readyState && !v.seeking && Math.abs(v.currentTime-t*(v.duration-.05))>.028)v.currentTime=t*(v.duration-.05)
  }
  function follow(){
   if(!running)return
   scroll(v.ended?1:v.currentTime/v.duration)
   if(v.ended)pause()
   else frame=requestAnimationFrame(follow)
  }
  function run(){
   if(!running||!v.readyState)return
   const token=++request
   v.currentTime=progress*v.duration
   v.playbackRate=1
   v.play().catch(()=>{if(request===token)pause()})
   frame=requestAnimationFrame(follow)
  }
  controls.current={
   start(){running=true;play(true);scroll(progress>.997?0:progress);run()},
   pause,
   go(i){pause();scroll(i/5);seek()}
  }
  const controller=new AbortController(),{signal}=controller
  window.addEventListener('scroll',seek,{signal,passive:true})
  window.addEventListener('resize',seek,{signal})
  for(const name of ['wheel','touchmove'])window.addEventListener(name,()=>{if(running)pause()},{signal,passive:true})
  window.addEventListener('keydown',e=>{if(['PageUp','PageDown','Home','End','Escape','ArrowUp','ArrowDown'].includes(e.key))pause()},{signal})
  v.addEventListener('loadeddata',()=>running?run():seek(),{signal,once:true})
  v.addEventListener('seeked',seek,{signal})
  v.addEventListener('error',pause,{signal})
  // A local blob permits accurate seeking even on static servers without byte range support.
  const file=matchMedia('(max-width:700px)').matches?'./tbilisi-scrub-mobile.mp4':'./tbilisi-scrub.mp4'
  fetch(file,{signal}).then(r=>r.blob()).then(blob=>{
   if(!signal.aborted)v.src=url=URL.createObjectURL(blob)
  }).catch(()=>{if(!signal.aborted)v.src=file})
  seek()
  return ()=>{pause();controller.abort();if(url)URL.revokeObjectURL(url)}
 },[])
 const step=(direction:number)=>setPhoto(n=>(n+direction+6)%6)
 const fromTop=()=>{controls.current.go(0);controls.current.start()}
 return <>
 <main id="top">
  <section className="welcome">
   <City/>
   <header>
    <a className="brand" href="#top"><img width="42" src="./arch.svg" alt=""/>Tbilisi <i>from Above</i></a>
    <nav><a href="#film">The film</a><a href="#routes">City tours</a><a href="#contact">Contact</a></nav>
    <a className="book" href="#routes">Explore tours <span>↗</span></a>
   </header>
   <Lace/>
   <div className="hero">
    <div className="copy">
     <div className="kicker">Georgia &nbsp; / &nbsp; 06 landmarks</div>
     <h1>Tbilisi <i>from Above</i></h1>
     <p>Discover six landmarks, from carved wooden balconies to the hills above the Mtkvari.</p>
     <button className="watch" onClick={fromTop}><span>▶</span> Play the film <small>00:28</small></button>
    </div>
    <div className="gallery">
     <div className="arch">
      <img key={photo} src={'./stop'+photo+'.jpg'} alt={stops[photo][0]} style={{objectPosition:stops[photo][2]}}/>
      <Stamp/>
     </div>
     <div className="pager">
      <button aria-label="Previous landmark" onClick={()=>step(-1)}>←</button>
      <button className="place" aria-live="polite" onClick={()=>controls.current.go(photo)}><small>{number(photo)} / 06</small>{stops[photo][0]}</button>
      <button aria-label="Next landmark" onClick={()=>step(1)}>→</button>
     </div>
    </div>
   </div>
  </section>
  <section className="film" ref={film} id="film">
   <div className="screen">
    <video muted playsInline ref={video} poster="./stop0.jpg" aria-label="A journey across Tbilisi"/>
    <div className="filmbar"><a href="#top" onClick={()=>controls.current.pause()}>↑ Back to top</a>
     <button onClick={()=>playing?controls.current.pause():controls.current.start()}>{playing?'Ⅱ Pause':'▶ Play film'}</button>
     <a href="#routes" onClick={()=>controls.current.pause()}>Tours ↓</a></div>
    <div className="caption" key={index}>
     <div className="kicker">Stop {number(index)} / 06</div>
     <h2>{stops[index][0]}</h2><p>{stops[index][1]}</p>
    </div>
    <div className="track">{stops.map(([name],i)=><button key={name} title={name} aria-label={name} aria-current={i===index?'step':undefined} onClick={()=>controls.current.go(i)}>{number(i)} <span>{name}</span></button>)}</div>
   </div>
  </section>
  <section id="routes">
   <Lace/>
   <div className="kicker">On foot &amp; by car</div><h2>Three ways to see <i>Tbilisi</i></h2>
   <div className="tours">{routes.map((r,i)=><article key={r.name}>
    <img loading="lazy" src={'./stop'+[3,1,5][i]+'.jpg'} alt={stops[[3,1,5][i]][0]}/>
    <small>{r.hours} hours · {r.stops.length} stops</small><h3>{r.name}</h3>
    <p>{r.features}</p><button onClick={()=>{select(r);dialog.current?.showModal()}}>View itinerary <span>{r.price} GEL ↗</span></button>
   </article>)}</div>
  </section>
  <footer id="contact"><h2>Plan your <i>visit</i></h2><a href="mailto:hello@zemodan.ge">hello@zemodan.ge ↗</a>
   <p>Independent travel concept · Sample itineraries and prices for two guests.</p>
   <details><summary>Image credits</summary>Unsplash photographers: Soyoung HAN, Tonia Kraakman, Daniil Zameshaev, Dana Sarsenbekova, mostafa meraji, Parizan Studio and Max.</details>
  </footer>
 </main>
 <dialog ref={dialog} aria-labelledby="itinerary" onClick={e=>{if(e.target===dialog.current)dialog.current.close()}}>
  <section><button className="close" aria-label="Close" onClick={()=>dialog.current.close()}>×</button>
   <small>{tour.hours} hours · {tour.price} GEL for two</small><h3 id="itinerary">{tour.name}</h3>
   <ol>{tour.stops.map(i=><li key={i}><button onClick={()=>{dialog.current.close();controls.current.go(i)}}>{stops[i][0]} ↗</button></li>)}</ol>
   <p>{tour.features}</p><a className="watch" href={'mailto:hello@zemodan.ge?subject='+encodeURIComponent('Tour enquiry – '+tour.name)}>Enquire by email ↗</a>
  </section>
 </dialog>
 </>
}
createRoot(document.getElementById('root')!).render(<App/>)
