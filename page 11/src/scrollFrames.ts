// iOS can leave a paused video on the last decoded frame even after seeking.
// Scroll and playback share a timeline, but only explicit playback uses the MP4.
export function scrollFrames(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext('2d', {alpha:false})
  if (!ctx) return
  const sheets = new Map<number, HTMLImageElement>()
  let target = 0, rendered = -1, visible = false
  const preview = new Image()

  function draw() {
    if (!visible) return
    const sheet = sheets.get(Math.floor(target / 15))
    const full = sheet?.complete && sheet.naturalWidth
    const image = full ? sheet! : preview
    if (!image.complete || !image.naturalWidth) return
    const cell = full ? target % 15 : Math.min(29, Math.round(target / 10))
    const key = full ? target : 300 + cell
    if (rendered !== key) {
      const columns = full ? 5 : 6
      const w = image.naturalWidth / columns
      const h = image.naturalHeight / (full ? 3 : 5)
      ctx!.drawImage(image, cell % columns * w, Math.floor(cell / columns) * h,
        w, h, 0, 0, canvas.width, canvas.height)
      rendered = key
    }
    canvas.hidden = false
  }

  function load(id:number) {
    if (id < 0 || id >= 20 || sheets.has(id)) return
    const image = new Image()
    sheets.set(id, image)
    image.onload = draw // Always draw the latest target, even if requests finish out of order.
    image.src = './scroll-frames/' + id + '.webp'
  }

  preview.onload = draw
  preview.src = './scroll-frames/preview.webp'
  return {
    show(progress:number) {
      visible = true
      target = Math.round(progress * 299)
      const current = Math.floor(target / 15)
      for (const [id,image] of sheets) {
        if (Math.abs(id - current) <= 1) continue
        image.onload = null
        image.removeAttribute('src')
        sheets.delete(id)
      }
      load(current)
      load(current + 1)
      load(current - 1)
      draw()
    },
    hide() {
      visible = false
      canvas.hidden = true
    },
    dispose() {
      visible = false
      preview.onload = null
      sheets.clear()
    }
  }
}
