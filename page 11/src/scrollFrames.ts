import {videoFrames} from './videoFrames'
// Paused MP4 seeks can leave a stale image on iOS. Decode nearby strips ahead
// of the playhead, and keep a lightweight timeline ready for fast flings.
export function preferLightVideo() {
  const connection = (navigator as Navigator & {connection?:{saveData?:boolean,effectiveType?:string}}).connection
  return !!connection?.saveData || ['slow-2g','2g','3g'].includes(connection?.effectiveType ?? '')
}

interface FramePlayer {
  prepare?(progress:number):void
  show(progress:number):void
  hide():void
  dispose():void
}

export function scrollFrames(canvas: HTMLCanvasElement):FramePlayer | undefined {
  const screen=canvas.parentElement!
  if(screen.clientWidth/screen.clientHeight<=.75 && !preferLightVideo() && typeof VideoDecoder!=='undefined'){
    return videoFrames(canvas,()=>imageFrames(canvas))
  }
  return imageFrames(canvas)
}

export function imageFrames(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext('2d', {alpha:false})
  if (!ctx) return
  const portrait = canvas.parentElement!.clientWidth / canvas.parentElement!.clientHeight <= .75
  const folder = portrait ? './portrait/' : './scroll-frames/'
  const last = portrait ? 1422 : 299
  const size = portrait ? 25 : 15
  const columns = portrait ? 12 : 6
  const lastPreview = portrait ? 142 : 29
  canvas.width = portrait ? 360 : 768
  canvas.height = portrait ? 480 : 432
  const sheets = new Map<number,HTMLImageElement>()
  const ready = new Set<number>()
  let settled = false, settleTimer = 0
  let visible = false, target = 0, previous = -1, direction = 1
  let rendered = -1, pending = 0, prefetch = 0

  function draw() {
    pending = 0
    if (!visible) return
    const id = Math.floor(target / size)
    const full = ready.has(id)
    if (!full && !ready.has(-1)) return
    // At rest use one original frame to keep edges sharp.
    const pos = full ? (settled && ready.has(Math.floor(Math.round(target)/size)) ? Math.round(target) : target)
      : Math.min(lastPreview,target / 10)
    const base = Math.floor(pos)
    const key = full ? pos : last + 1 + pos
    if (rendered === key) return
    function sample(i:number) {
      const n = full ? i % size : i
      const cols = full ? 5 : columns
      const img = sheets.get(full ? Math.floor(i / size) : -1)!
      const w = img.naturalWidth / cols
      const h = img.naturalHeight / (full ? size/5 : portrait ? 12 : 5)
      ctx!.drawImage(img, n%cols*w, Math.floor(n/cols)*h, w,h,0,0,canvas.width,canvas.height)
    }
    sample(base)
    // Blend adjacent frames for slow gestures and fractional display ticks.
    if (pos > base && (!full || ready.has(Math.floor((base+1)/size)))) {
      ctx!.globalAlpha = pos - base
      sample(base+1)
      ctx!.globalAlpha = 1
    }
    rendered = key
    canvas.hidden = false
  }

  function load(id:number) {
    if (sheets.has(id) || id*size > last) return
    const image = new Image()
    sheets.set(id,image)
    image.decoding = 'async'
    image.src = folder + (id === -1 ? 'preview' : id) + '.webp'
    image.decode().then(()=>{
      if (sheets.get(id) !== image) return
      ready.add(id)
      if (visible && !pending) pending = requestAnimationFrame(draw)
    }).catch(()=>{if (sheets.get(id) === image) sheets.delete(id)})
  }

  load(-1)
  return {
    show(progress:number) {
      visible = true
      if (!settled || target !== progress * last) {
        settled = false
        clearTimeout(settleTimer)
        settleTimer = window.setTimeout(()=>{
          settled = true
          if (visible && !pending) pending = requestAnimationFrame(draw)
        },90)
      }
      target = progress * last
      const current = Math.floor(target / size)
      if (current !== previous || !sheets.has(current)) {
        direction = current >= previous ? 1 : -1
        previous = current
        for (const [id,image] of sheets) {
          if (id === -1 || Math.abs(id-current)<=1 || id === current+2*direction) continue
          sheets.delete(id)
          ready.delete(id)
          image.removeAttribute('src')
        }
        load(current)
        // Skip speculative requests for strips crossed in a single flick.
        clearTimeout(prefetch)
        prefetch = window.setTimeout(()=>{
         for (const step of [direction,2*direction,-direction]) {
          if (current+step>=0) load(current+step)
         }
        },45)
      }
      cancelAnimationFrame(pending)
      draw()
    },
    hide() {
      visible = false
      clearTimeout(settleTimer)
      canvas.hidden = true
      rendered = -1
    },
    dispose() {
      visible = false
      cancelAnimationFrame(pending)
      clearTimeout(prefetch)
      clearTimeout(settleTimer)
      sheets.clear()
    }
  }
}
