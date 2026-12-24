// A one-second part contains a size table followed by Annex B access units.
// No B frames. Each fifth frame is independent, so reverse seeks cost <=5 decodes.
export function videoFrames(canvas:HTMLCanvasElement, fallback:()=>ReturnType<typeof import('./scrollFrames').imageFrames>) {
  const ctx=canvas.getContext('2d',{alpha:false})!
  const parts=new Map<number,Uint8Array[]>()
  const requests=new Map<number,AbortController>()
  const preview=new Image()
  let backup:ReturnType<typeof fallback>
  let active=true, visible=false, busy=false, target=0, drawn=-1, last=-1
  let raf=0, timer=0, direction=1, pending=-1, timeout=0
  let decoder:VideoDecoder
  const config={codec:'avc1.640028',codedWidth:720,codedHeight:720,optimizeForLatency:true}
  canvas.width=canvas.height=720

  function dispose(){
    active=false
    cancelAnimationFrame(raf)
    clearTimeout(timer)
    clearTimeout(timeout)
    preview.onload=null
    requests.forEach(controller=>controller.abort())
    requests.clear()
    parts.clear()
    if(decoder && decoder.state!=='closed') decoder.close()
    backup?.dispose()
  }
  function fail(){
    if(!active)return
    dispose()
    canvas.hidden=true
    backup=fallback()
    if(visible)backup?.show(target/1422)
  }
  function schedule(){
    if(active && visible && !raf) raf=requestAnimationFrame(render)
  }
  function display(frame:VideoFrame){
    const index=Math.round(frame.timestamp/20000)
    try{
      if(!active || index!==pending)return
      clearTimeout(timeout)
      busy=false
      last=index
      if(visible && (Math.abs(index-target)<10 || Math.abs(index-target)<Math.abs(drawn-target))){
        ctx.drawImage(frame,0,0)
        canvas.hidden=false
        drawn=index
      }
      if(drawn!==target)schedule()
    }finally{frame.close()}
  }
  try{
    decoder=new VideoDecoder({output:display,error:fail})
    decoder.configure(config)
  }catch{fail()}
  function load(id:number){
    if(id<0 || id>28 || parts.has(id) || requests.has(id))return
    const controller=new AbortController()
    requests.set(id,controller)
    fetch('./scrub/'+id+'.bin',{signal:controller.signal}).then(r=>{
      if(!r.ok)throw Error('Film part unavailable')
      return r.arrayBuffer()
    }).then(data=>{
      if(!active || controller.signal.aborted)return
      const view=new DataView(data)
      const count=view.getUint8(0)
      if(count!==(id===28?23:50))throw Error('Invalid film part')
      let offset=1+4*count
      const units=[]
      for(let i=0;i<count;i++){
        const size=view.getUint32(1+4*i,true)
        units.push(new Uint8Array(data,offset,size))
        offset+=size
      }
      parts.set(id,units)
      schedule()
    }).catch(()=>{if(!controller.signal.aborted)fail()})
      .finally(()=>{if(requests.get(id)===controller)requests.delete(id)})
  }
  function render(){
    raf=0
    if(!active || !visible || drawn===target)return
    const id=Math.floor(target/50)
    const part=parts.get(id)
    if(!part){
      if(preview.naturalWidth){
        // During a cold fetch keep motion continuous, even between preview cells.
        if(drawn===-2-target)return
        const pos=Math.min(142,target/10)
        const base=Math.floor(pos)
        const sample=(i:number)=>ctx.drawImage(preview,i%12*240,Math.floor(i/12)*240,240,240,0,0,720,720)
        sample(base)
        if(pos>base){
          ctx.globalAlpha=pos-base
          sample(base+1)
          ctx.globalAlpha=1
        }
        canvas.hidden=false
        drawn=-2-target
      }
      return
    }
    if(busy)return
    const key=target-target%5
    const from=last>=key && last<target ? last+1 : key
    busy=true
    pending=target
    timeout=window.setTimeout(fail,1000)
    try{
      for(let i=from;i<=target;i++){
        decoder.decode(new EncodedVideoChunk({type:i%5?'delta':'key',timestamp:i*20000,data:part[i%50]}))
      }
    }catch{fail()}
  }
  if(active){
    preview.onload=schedule
    preview.src='./scrub/preview.webp'
  }
  let previous=-1, destination=-1
  return {
    prepare(progress:number){
      if(!active)return
      destination=Math.floor(Math.round(progress*1422)/50)
      load(destination)
    },
    show(progress:number){
      if(!active){backup?.show(progress);return}
      visible=true
      target=Math.round(progress*1422)
      const current=Math.floor(target/50)
      if(current!==previous){
        direction=current>=previous?1:-1
        previous=current
        for(const [id,controller] of requests){
          if(id!==destination && Math.abs(id-current)>2){controller.abort();requests.delete(id)}
        }
        load(current)
        clearTimeout(timer)
        timer=window.setTimeout(()=>{
          load(current+direction)
          load(current+2*direction)
          load(current-direction)
        },55)
      }
      if(!raf)render()
    },
    hide(){
      visible=false
      canvas.hidden=true
      drawn=-1
      backup?.hide()
    },
    dispose
  }
}
