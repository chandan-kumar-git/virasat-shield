import type { KeyRow, Row } from './types'
/* File layout: "VIRASAT2", header length, header JSON, then the raw bytes the header points to. Locked items stay encrypted. */
const MAGIC = 'VIRASAT2', te = new TextEncoder(), td = new TextDecoder()
type Ref = { $: [number, number] }
export function toBackup(rows: Row[], keys: KeyRow[], at = Date.now()): Blob {
  const parts: Uint8Array[] = []; let pos = 0
  const put = (b: Uint8Array): Ref => { parts.push(b); const r: Ref = { $: [pos, b.length] }; pos += b.length; return r }
  const head = te.encode(JSON.stringify({ at, keys: keys.map(k => ({ ...k, salt: put(k.salt), wrapped: put(k.wrapped) })), rows: rows.map(r => ({ ...r, card: r.card instanceof Uint8Array ? put(r.card) : r.card, file: r.file && put(r.file) })) }))
  const len = new Uint8Array(4); new DataView(len.buffer).setUint32(0, head.length)
  return new Blob([te.encode(MAGIC), len, head, ...parts] as BlobPart[], { type: 'application/octet-stream' })
}
export function fromBackup(buf: Uint8Array): { at: number; rows: Row[]; keys: KeyRow[] } {
  const bad = () => new Error('This is not a Virasat backup, or it is damaged.')
  if (buf.length < 12 || td.decode(buf.slice(0, 8)) !== MAGIC) throw bad()
  const n = new DataView(buf.buffer, buf.byteOffset + 8, 4).getUint32(0), base = 12 + n
  const get = (r: Ref) => { const [o, l] = r.$; if (!(o >= 0 && l >= 0 && base + o + l <= buf.length)) throw bad(); return buf.slice(base + o, base + o + l) }
  try {
    const h = JSON.parse(td.decode(buf.slice(12, base)))
    const ok = (p: unknown) => p === 'yard' || p === 'room' || p === 'chest'
    return { at: h.at, keys: h.keys.map((k: any) => { if (!ok(k.place) || k.place === 'yard') throw bad(); return { place: k.place, rounds: Number(k.rounds), salt: get(k.salt), wrapped: get(k.wrapped) } }), rows: h.rows.map((r: any) => { if (!ok(r.place) || typeof r.id !== 'string') throw bad(); return { id: r.id, place: r.place, added: Number(r.added), card: r.card.$ ? get(r.card) : r.card, file: r.file ? get(r.file) : null } }) }
  } catch { throw bad() }
}
/** A backup made with a different passphrase cannot be mixed into a place that is already in use here. */
export function clash(mine: KeyRow[], theirs: KeyRow[]) { return theirs.filter(t => mine.some(m => m.place === t.place && (m.wrapped.length !== t.wrapped.length || m.wrapped.some((b, i) => b !== t.wrapped[i])))).map(t => t.place) }
