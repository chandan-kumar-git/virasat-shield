export interface Found { count: number; lat?: number; lon?: number; device?: string; taken?: string; name?: string }
export interface Spot { x: number; y: number; r: number }
/** Reads the hidden data a camera leaves in a photo. */
export async function look(file: Blob): Promise<Found> {
  const exifr = (await import('exifr')).default
  try {
    const m = await exifr.parse(file, { tiff: true, exif: true, gps: true, xmp: true, iptc: true, mergeOutput: true } as object); if (!m) return { count: 0 }
    const d = m.DateTimeOriginal
    return { count: Object.values(m).filter(v => v != null && !(v instanceof Uint8Array)).length, lat: m.latitude, lon: m.longitude, device: [m.Make, m.Model].filter(Boolean).join(' ') || undefined, taken: d instanceof Date ? d.toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' }) : undefined, name: m.Artist || m.creator || undefined }
  } catch { return { count: 0 } }
}
const encode = (c: HTMLCanvasElement, type: string) => new Promise<Blob>((ok, no) => c.toBlob(b => (b ? ok(b) : no(new Error('encode'))), type, 0.92))
async function draw(file: Blob) { const b = await createImageBitmap(file), c = document.createElement('canvas'), k = Math.min(1, 4096 / Math.max(b.width, b.height)); c.width = Math.round(b.width * k); c.height = Math.round(b.height * k); const g = c.getContext('2d', { willReadFrequently: true })!; g.drawImage(b, 0, 0, c.width, c.height); b.close(); return { c, g } }
/** Redraws the picture from its pixels alone, covers the marked faces with one flat colour (blurred or blocky faces can sometimes be recovered), then reads the copy again to prove it is clean. */
export async function clean(file: Blob, spots: Spot[]): Promise<Blob> {
  const { c, g } = await draw(file), S = Math.min(c.width, c.height)
  for (const s of spots) {
    const r = s.r * S, x = s.x * c.width, y = s.y * c.height, n = 1, t = document.createElement('canvas'); t.width = t.height = n
    t.getContext('2d')!.drawImage(c, x - r, y - r, r * 2, r * 2, 0, 0, n, n)
    g.save(); g.beginPath(); g.arc(x, y, r, 0, 7); g.fillStyle = '#8b7d76'; g.fill(); g.clip(); g.imageSmoothingEnabled = false; g.drawImage(t, x - r, y - r, r * 2, r * 2); g.restore()
  }
  const out = await encode(c, file.type === 'image/png' ? 'image/png' : 'image/jpeg')
  if ((await look(out)).lat !== undefined) throw new Error('location still present')
  return out
}
export async function watermark(file: Blob, words: string): Promise<Blob> {
  const { c, g } = await draw(file), k = Math.min(1, 1600 / Math.max(c.width, c.height)), o = document.createElement('canvas'); o.width = c.width * k; o.height = c.height * k
  const h = o.getContext('2d')!; h.drawImage(c, 0, 0, o.width, o.height); const s = Math.max(14, o.width / 32); h.font = `600 ${s}px "Anek Devanagari Variable",sans-serif`; h.textAlign = 'right'; h.lineWidth = s / 6; h.strokeStyle = '#0009'; h.fillStyle = '#fffd'; h.strokeText(words, o.width - s, o.height - s, o.width * 0.9); h.fillText(words, o.width - s, o.height - s, o.width * 0.9); void g
  return encode(o, 'image/jpeg')
}
export const dataUrl = (b: Blob) => new Promise<string>((ok, no) => { const r = new FileReader(); r.onload = () => ok(String(r.result)); r.onerror = () => no(r.error); r.readAsDataURL(b) })
