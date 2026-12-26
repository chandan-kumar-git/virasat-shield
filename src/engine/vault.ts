import type { KeyRow, Locked } from './types'
const ROUNDS = 600_000, te = new TextEncoder()
const rand = (n: number) => crypto.getRandomValues(new Uint8Array(n))
type Bytes = Uint8Array<ArrayBuffer>

async function fromPhrase(phrase: string, salt: Uint8Array, rounds: number) {
  const base = await crypto.subtle.importKey('raw', te.encode(phrase.normalize('NFKC')), 'PBKDF2', false, ['deriveKey'])
  return crypto.subtle.deriveKey({ name: 'PBKDF2', hash: 'SHA-256', salt: salt as Bytes, iterations: rounds }, base, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt'])
}
/** Output is a fresh 12-byte nonce followed by the ciphertext. `bind` ties it to one place, item and part, so stored pieces cannot be swapped. */
export async function seal(key: CryptoKey, data: Uint8Array, bind: string): Promise<Bytes> {
  const iv = rand(12), ct = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv, additionalData: te.encode(bind) }, key, data as Bytes)), out = new Uint8Array(12 + ct.length)
  out.set(iv); out.set(ct, 12); return out
}
export async function unseal(key: CryptoKey, data: Uint8Array, bind: string): Promise<Bytes> {
  return new Uint8Array(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: data.slice(0, 12) as Bytes, additionalData: te.encode(bind) }, key, data.slice(12) as Bytes))
}
const asKey = (raw: Bytes) => crypto.subtle.importKey('raw', raw, 'AES-GCM', false, ['encrypt', 'decrypt'])

export async function makeLock(place: Locked, phrase: string, rounds = ROUNDS): Promise<{ row: KeyRow; key: CryptoKey }> {
  const raw = rand(32), salt = rand(16), wrapped = await seal(await fromPhrase(phrase, salt, rounds), raw, `key:${place}`)
  return { row: { place, salt, rounds, wrapped }, key: await asKey(raw) }
}
/** Returns null when the passphrase is wrong. */
export async function openLock(row: KeyRow, phrase: string): Promise<CryptoKey | null> {
  const kek = await fromPhrase(phrase, row.salt, row.rounds)
  try { return await asKey(await unseal(kek, row.wrapped, `key:${row.place}`)) } catch { return null }
}
