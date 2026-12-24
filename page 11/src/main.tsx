import React, {useRef,useEffect,useState} from 'react'
import {createRoot} from 'react-dom/client'
import {City,Lace,Stamp} from './Ornaments'
import {scrollFrames,preferLightVideo} from './scrollFrames'
import './style.css'

const stops = [
 ['Freedom Square','Look up to the golden figure of St George above the square, then follow the rooftops into the old town.','48%'],
 ['Gabriadze Clock Tower','A leaning clock, a painted façade and a tiny theatre. Watch the tower rise above the balconies of Shavteli Street.','0%'],
 ['Abanotubani','Beneath the brick domes of the bath district, hot sulphur springs still feed the baths.','52%'],
 ['Metekhi','Across the river, the church and the rider on the cliff stand against the sky. Look for the bend in the Mtkvari below.','72%'],
 ['Chronicle of Georgia','Walk between towering bronze reliefs on the hill above the Tbilisi Sea.','54%'],
 ['Holy Trinity Cathedral','The last stop is Sameba. As evening settles over the city, light spills from the cathedral doors.','50%']
]
const labels=['Freedom','Clock Tower','Baths','Metekhi','Chronicle','Sameba']
const routes = [
 {name:'The grand tour',hours:6,price:240,stops:[0,1,2,3,4,5],features:'Photographer, aerial footage and transfers'},
 {name:'Old Tbilisi',hours:3,price:140,stops:[1,2,3],features:'Sulphur bath visit and wine tasting'},
 {name:'At dusk',hours:4,price:190,stops:[4,5],features:'Sunset at the monument and dinner with a view'}
]
const number=(n:number)=>String(n+1).padStart(2,'0')
function App(){
 const [photo,setPhoto]=useState(1), [tour,select]=useState(routes[0])
 const [index,show]=useState(0),[playing,play]=useState(false)
 const requested=useRef(1)
 const images=useRef<(HTMLImageElement|null)[]>([])
 const dialog=useRef<HTMLDialogElement>(null)
 const film=useRef<HTMLElement>(null),video=useRef<HTMLVideoElement>(null)
 const canvas=useRef<HTMLCanvasElement>(null)
 const controls=useRef({start:()=>{},pause:()=>{},go:(_:number)=>{}})
 useEffect(()=>{
  const area=film.current!,v=video.current!,screen=v.parentElement!
  const mobile=matchMedia('(max-width:700px), (any-pointer:coarse)').matches || navigator.maxTouchPoints>0
  const layer=canvas.current!
  let frames=mobile?scrollFrames(layer):undefined
  const reduced=matchMedia('(prefers-reduced-motion: reduce)')
  let previousTick=0, activeStop=-1
  let running=false,frame=0,progress=0,request=0,seekFrame=0
  const distance=()=>Math.max(1,area.offsetHeight-screen.offsetHeight)
  const position=()=>Math.min(1,Math.max(0,(scrollY-area.offsetTop)/distance()))
  let held=false
  // Record the section before the browser reflows. Scroll events can arrive
  // before resize, so ignore samples with the new viewport dimensions.
  let width=screen.clientWidth, height=screen.clientHeight
  const landmarks=Array.from(document.querySelectorAll<HTMLElement>('.welcome,#film,#routes,.tours article,#contact,.demo-end'))
  let anchor=landmarks[0], fraction=0
  function remember(){
   if(screen.clientWidth!==width||screen.clientHeight!==height)return
   const y=scrollY
   // The film is by far the longest section. Avoid measuring every tour card
   // on every frame while it is pinned.
   if(y>=area.offsetTop && y<area.offsetTop+area.offsetHeight){
    anchor=area
    fraction=(y-area.offsetTop)/distance()
    return
   }
   anchor=landmarks[0]
   for(const node of landmarks){
    if(node.getBoundingClientRect().top<=1)anchor=node
   }
   const rect=anchor.getBoundingClientRect()
   fraction=-rect.top/Math.max(1,rect.height)
  }
  remember()
  const paint=(t:number)=>{
   progress=t
   const nextStop=Math.round(t*5)
   if(nextStop!==activeStop){activeStop=nextStop;show(nextStop)}
   // Follow the subject through each transition when a portrait screen crops the film.
   const a=Math.floor(t*5), b=Math.min(a+1,5), u=t*5-a
   const mix=u*u*(3-2*u)
   const x=parseFloat(stops[a][2])*(1-mix)+parseFloat(stops[b][2])*mix
   v.style.objectPosition=layer.style.objectPosition=x+'% center'
   screen.style.setProperty('--progress',String(t))
  }
  let idle=0, settling=0, touching=false, expectedY=NaN
  function interrupt(){
   clearTimeout(idle)
   if(settling && Math.abs(position()-progress)>.001)align(progress)
   cancelAnimationFrame(settling)
   settling=0
   previousTick=0
  }
  function pause(){
   held=false
   running=false;request++;cancelAnimationFrame(frame);v.pause();play(false)
   frames?.show(progress)
  }
  function freeze(){
   if(!running)return
   interrupt()
   running=false
   request++
   cancelAnimationFrame(frame)
   v.pause()
   play(false)
   held=true
   if(Number.isFinite(v.duration)&&v.readyState>=2){
    frames?.hide()
    scroll(Math.min(1,v.currentTime/v.duration))
   }
  }
  function align(t:number){
   expectedY=area.offsetTop+t*distance()
   window.scrollTo({top:expectedY,behavior:'instant'})
   anchor=area
   fraction=t
  }
  function scroll(t:number){
   align(t)
   paint(t)
  }
  function render(t:number){
   paint(t)
   if(frames){frames.show(t);return}
   if(!Number.isFinite(v.duration)||v.seeking)return
   const target=Math.min(t*v.duration,Math.max(0,v.duration-.04))
   if(Math.abs(v.currentTime-target)>.018)v.currentTime=target
  }
  // Six clear landmark shots bound the five moving transitions. Keep the
  // sticky page still while easing the film, then sync its scroll offset once.
  function settle(){
   const goal=position()
   if(held||running||touching||goal<=0||goal>=1||settling)return
   const end=Math.round(goal*5)/5
   cancelAnimationFrame(seekFrame)
   seekFrame=0
   const from=progress, delta=end-from
   const duration=reduced.matches||Math.abs(delta)<.0008?0:Math.min(700,160+Math.abs(delta)*5100)
   const start=performance.now()
   function tick(now:number){
    const u=duration?Math.min(1,Math.max(0,(now-start)/duration)):1
    if(u<1){
     render(from+delta*u*u*(3-2*u))
     settling=requestAnimationFrame(tick)
    }else{
     settling=0
     align(end)
     render(end)
    }
   }
   tick(start)
  }
  function queueStop(){
   clearTimeout(idle)
   if(held||running||touching||settling)return
   const t=position()
   if(t<=0||t>=1)return
   frames?.prepare?.(Math.round(t*5)/5)
   idle=window.setTimeout(settle,115)
  }
  // Keep only the latest scroll target while the decoder is busy.
  function seek(now=0){
   cancelAnimationFrame(seekFrame)
   seekFrame=0
   if(running||held)return
   const goal=position()
   let t=goal
   if(frames && now && !reduced.matches && goal>0 && goal<1 && Math.abs(goal-progress)>.0001){
    // Time-based easing keeps the same response at different refresh rates.
    const dt=previousTick?Math.min(40,now-previousTick):16
    t=goal+(progress-goal)*Math.exp(-dt/58)
    previousTick=now
    scheduleSeek()
   }else previousTick=0
   render(t)
  }
  function scheduleSeek(){
   if(!held&&!running&&!settling&&!seekFrame)seekFrame=requestAnimationFrame(seek)
  }
  function follow(){
   if(!running)return
   if(v.ended){scroll(1);pause();return}
   if(!v.seeking&&v.readyState>=2&&Number.isFinite(v.duration)){
    if(!layer.hidden)frames?.hide()
    scroll(Math.min(1,v.currentTime/v.duration))
   }
   frame=requestAnimationFrame(follow)
  }
  function start(){
   if(running)return
   interrupt()
   const resume=held && !v.ended
   held=false
   running=true
   play(true)
   const token=++request
   if(!resume){
    scroll(progress>.997?0:progress)
    frames?.show(progress)
   }
   if(v.error)v.load()
   // Start in the tap handler, even if metadata has not arrived yet.
   v.muted=true
   if(!resume&&Number.isFinite(v.duration))v.currentTime=progress*v.duration
   v.play().catch(()=>{if(request===token)pause()})
   frame=requestAnimationFrame(follow)
  }
  controls.current={start,pause:freeze,go(i){interrupt();pause();scroll(i/5);seek()}}
  const controller=new AbortController(),{signal}=controller
  // Scrolling the page during playback also generates scroll events.
  // Hand control back only on user input or a real change of position.
  window.addEventListener('scroll',()=>{
   if(width!==screen.clientWidth||height!==screen.clientHeight)return
   if(Math.abs(scrollY-expectedY)<(running?4:1.1))return
   remember()
   held=false
   expectedY=NaN
   if(settling){cancelAnimationFrame(settling);settling=0}
   if(running)pause()
   scheduleSeek()
   queueStop()
  },{signal,passive:true})
  window.addEventListener('touchstart',()=>{
   touching=true
   interrupt()
  },{signal,passive:true})
  function release(e:TouchEvent){
   touching=e.touches.length>0
   if(!touching)queueStop()
  }
  window.addEventListener('touchend',release,{signal,passive:true})
  window.addEventListener('touchcancel',release,{signal,passive:true})
  window.addEventListener('resize',()=>{
   // Safari toolbar movement doesn't change the stable film viewport.
   if(width===screen.clientWidth && height===screen.clientHeight)return
   width=screen.clientWidth
   height=screen.clientHeight
   // Rotation changes both the sticky section height and its starting offset.
   if(frames){
    const portrait=screen.clientWidth/screen.clientHeight<=.75
    if(portrait!==(layer.width<=layer.height)){
     frames.dispose()
     frames=scrollFrames(layer)
     if(!running&&!held)frames?.show(progress)
    }
   }
   clearTimeout(idle)
   cancelAnimationFrame(settling)
   settling=0
   if(anchor===area && fraction>=0 && fraction<=1){
    scroll(running||held?progress:fraction)
    if(!held&&!running){seek();queueStop()}
   }else{
    const rect=anchor.getBoundingClientRect()
    const offset=anchor===area?fraction*distance():fraction*rect.height
    expectedY=scrollY+rect.top+offset
    window.scrollTo({top:expectedY,behavior:'instant'})
    scheduleSeek()
   }
  },{signal})
  window.addEventListener('wheel',e=>{if(e.deltaY){interrupt();if(running)pause();queueStop()}},{signal,passive:true})
  window.addEventListener('keydown',e=>{if(['PageUp','PageDown','Home','End','Escape','ArrowUp','ArrowDown'].includes(e.key))pause()},{signal})
  v.addEventListener('loadedmetadata',()=>{
   if(running)v.currentTime=progress*v.duration
   else scheduleSeek()
  },{signal})
  for(const name of ['loadeddata','seeked','canplay'])v.addEventListener(name,scheduleSeek,{signal})
  v.addEventListener('error',pause,{signal})
  v.addEventListener('pause',()=>{if(running&&v.paused&&!v.ended)freeze()},{signal})
  if(frames)v.preload='metadata'
  v.src=mobile && preferLightVideo()?'./tbilisi-scrub-mobile.mp4':'./tbilisi-scrub.mp4'
  seek()
  return ()=>{controller.abort();interrupt();pause();frames?.dispose();cancelAnimationFrame(seekFrame)}
 },[])
 const step=async(direction:number)=>{
  const next=(requested.current+direction+stops.length)%stops.length
  requested.current=next
  const img=images.current[next]
  if(!img)return
  try{await img.decode()}catch{
   if(requested.current===next)requested.current=photo
   return
  }
  if(requested.current===next)setPhoto(next)
 }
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
      {stops.map(([name,,position],i)=><img key={name} ref={node=>{images.current[i]=node}}
       src={'./stop'+i+'.jpg'} alt={name} aria-hidden={i!==photo} fetchPriority={i===1?'high':'low'}
       style={{objectPosition:position}}/>)}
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
    <video muted playsInline preload="auto" ref={video} poster="./stop0.jpg" aria-label="A journey across Tbilisi"/>
    <canvas className="scroll-frames" hidden ref={canvas} width="768" height="432" aria-hidden="true"/>
    <div className="filmbar"><a href="#top" onClick={()=>controls.current.pause()}>↑ Back to top</a>
     <button onClick={()=>playing?controls.current.pause():controls.current.start()}>{playing?'Ⅱ Pause':'▶ Play film'}</button>
     <a href="#routes" onClick={()=>controls.current.pause()}>Tours ↓</a></div>
    <div className="caption" key={index}>
     <div className="kicker">Stop {number(index)} / 06</div>
     <h2>{stops[index][0]}</h2><p>{stops[index][1]}</p>
    </div>
    <div className="track">{stops.map(([name],i)=><button key={name} title={name} aria-label={name} aria-current={i===index?'step':undefined} onClick={()=>controls.current.go(i)}>{number(i)} <span>{name}</span><small>{labels[i]}</small></button>)}</div>
   </div>
  </section>
  <section id="routes">
   <Lace/>
   <div className="kicker">On foot &amp; by car</div><h2>Three ways to see <i>Tbilisi</i></h2>
   <div className="tours">{routes.map((r,i)=><article key={r.name}>
    <img loading="lazy" src={'./stop'+[3,1,5][i]+'.jpg'} alt={stops[[3,1,5][i]][0]}/>
    <small>{r.hours} hours · {r.stops.length} stops</small><h3>{r.name}</h3>
    <p>{r.features}</p><button onClick={()=>{select(r);dialog.current?.showModal();dialog.current?.querySelector("section")?.scrollTo(0,0)}}>View itinerary <span>{r.price} GEL ↗</span></button>
   </article>)}</div>
  </section>
  <footer id="contact"><h2>Plan your <i>visit</i></h2><a href="mailto:hello@zemodan.ge">hello@zemodan.ge ↗</a>
   <p>Independent travel concept · Sample itineraries and prices for two guests.</p>
   <details><summary>Image credits</summary>Unsplash photographers: Soyoung HAN, Tonia Kraakman, Daniil Zameshaev, Dana Sarsenbekova, mostafa meraji, Parizan Studio and Max.</details>
  </footer>
 </main>
 <dialog ref={dialog} aria-labelledby="itinerary" onClick={e=>{if(e.target===dialog.current)dialog.current.close()}}>
  <button className="close" aria-label="Close" onClick={()=>dialog.current.close()}>×</button>
  <section>
   <small>{tour.hours} hours · {tour.price} GEL for two</small><h3 id="itinerary">{tour.name}</h3>
   <ol>{tour.stops.map(i=><li key={i}><button onClick={()=>{dialog.current.close();controls.current.go(i)}}>{stops[i][0]} ↗</button></li>)}</ol>
   <p>{tour.features}</p><a className="watch" href={'mailto:hello@zemodan.ge?subject='+encodeURIComponent('Tour enquiry – '+tour.name)}>Enquire by email ↗</a>
  </section>
 </dialog>
 </>
}
createRoot(document.getElementById('root')!).render(<App/>)
