import { seal, unseal } from './vault'
import type { Card, Item, KeyRow, Locked, LogRow, Place, Row } from './types'
export type Keys = Partial<Record<Locked, CryptoKey>>
const te = new TextEncoder(), td = new TextDecoder()
let db: Promise<IDBDatabase> | null = null
const open = () => (db ??= new Promise<IDBDatabase>((ok, no) => {
  const r = indexedDB.open('virasat', 1)
  r.onupgradeneeded = () => { r.result.createObjectStore('items', { keyPath: 'id' }); r.result.createObjectStore('keys', { keyPath: 'place' }); r.result.createObjectStore('log', { autoIncrement: true }) }
  r.onsuccess = () => ok(r.result); r.onerror = () => { db = null; no(r.error) }
}))
type Name = 'items' | 'keys' | 'log'
async function run<T>(names: Name[], mode: IDBTransactionMode, fn: (s: (n: Name) => IDBObjectStore) => IDBRequest<T> | void): Promise<T> {
  const d = await open()
  return new Promise((ok, no) => { const t = d.transaction(names, mode), r = fn(n => t.objectStore(n)); t.oncomplete = () => ok((r ? r.result : undefined) as T); t.onerror = t.onabort = () => no(t.error) })
}
export const rows = () => run<Row[]>(['items'], 'readonly', s => s('items').getAll())
export const locks = () => run<KeyRow[]>(['keys'], 'readonly', s => s('keys').getAll())
export const log = () => run<LogRow[]>(['log'], 'readonly', s => s('log').getAll())
export const saveLock = (k: KeyRow) => run<void>(['keys'], 'readwrite', s => { s('keys').add(k) })
export const note = (text: string) => run<void>(['log'], 'readwrite', s => { s('log').add({ at: Date.now(), text }) })
export const remove = (id: string) => run<void>(['items'], 'readwrite', s => { s('items').delete(id) })
export const putAll = (r: Row[], k: KeyRow[]) => run<void>(['items', 'keys'], 'readwrite', s => { r.forEach(x => s('items').put(x)); k.forEach(x => s('keys').put(x)) })

const need = (keys: Keys, p: Locked) => { const k = keys[p]; if (!k) throw new Error('That place is locked.'); return k }
export async function pack(item: Item, file: Uint8Array | null, keys: Keys): Promise<Row> {
  const { id, place, added, ...card } = item
  if (place === 'yard') return { id, place, added, card, file }
  const k = need(keys, place)
  return { id, place, added, card: await seal(k, te.encode(JSON.stringify(card)), `${place}:${id}:card`), file: file && (await seal(k, file, `${place}:${id}:file`)) }
}
export async function readCard(r: Row, keys: Keys): Promise<Item> {
  const card: Card = r.place === 'yard' ? (r.card as Card) : JSON.parse(td.decode(await unseal(need(keys, r.place), r.card as Uint8Array, `${r.place}:${r.id}:card`)))
  return { ...card, id: r.id, place: r.place, added: r.added }
}
export const readFile = async (r: Row, keys: Keys) => (!r.file ? null : r.place === 'yard' ? r.file : unseal(need(keys, r.place), r.file, `${r.place}:${r.id}:file`))
export const save = async (item: Item, file: Uint8Array | null, keys: Keys) => { const r = await pack(item, file, keys); await run<void>(['items'], 'readwrite', s => { s('items').put(r) }) }
/** Changes the card or the place and leaves the file as it was. */
export async function change(r: Row, next: Item, keys: Keys) { await save(next, await readFile(r, keys), keys) }
export const placeName: Record<Place, string> = { yard: 'the yard', room: 'the inner room', chest: 'the chest' }
