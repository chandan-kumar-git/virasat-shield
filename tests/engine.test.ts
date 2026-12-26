import 'fake-indexeddb/auto'
import { describe, expect, it } from 'vitest'
import { makeLock, openLock, seal, unseal } from '../src/engine/vault'
import { advise, blockers, privateBits } from '../src/engine/advise'
import { clash, fromBackup, toBackup } from '../src/engine/backup'
import { publicPage } from '../src/engine/page'
import * as store from '../src/engine/store'
import type { Item } from '../src/engine/types'
const item = (o: Partial<Item> = {}): Item => ({ id: 'a', place: 'yard', added: 1, title: 'Harvest song', story: 'Sung at the fair', sharedBy: 'Village choir', community: 'Example village', rule: 'credit', file: null, consent: { state: 'given', by: 'Choir', on: '2026-01-01', uses: ['public'], together: true }, ...o })
const bytes = (s: string) => new TextEncoder().encode(s), text = (b: Uint8Array) => new TextDecoder().decode(b)
describe('locks', () => {
  it('opens with the right words only', async () => { const { row } = await makeLock('chest', 'three quiet river stones', 1000); expect(await openLock(row, 'three quiet river stone')).toBeNull(); expect(await openLock(row, 'three quiet river stones')).not.toBeNull() })
  it('cannot be read when changed or swapped to another item', async () => { const { key } = await makeLock('room', 'x', 1000), s = await seal(key, bytes('song'), 'room:a:card'); expect(text(await unseal(key, s, 'room:a:card'))).toBe('song'); await expect(unseal(key, s, 'room:b:card')).rejects.toThrow(); s[20] ^= 1; await expect(unseal(key, s, 'room:a:card')).rejects.toThrow() })
})
describe('store', () => {
  it('keeps nothing readable on disk for locked places, and moves items', async () => {
    const { key } = await makeLock('chest', 'x', 1000), keys = { chest: key }, it0 = item({ id: 'z', place: 'chest', title: 'Hidden title' })
    await store.save(it0, bytes('the recording'), keys); const [r] = await store.rows()
    expect(text(r.card as Uint8Array)).not.toContain('Hidden'); expect(text(r.file!)).not.toContain('recording')
    await expect(store.readCard(r, {})).rejects.toThrow('locked'); expect((await store.readCard(r, keys)).title).toBe('Hidden title')
    await store.change(r, { ...it0, place: 'yard' }, keys); const [m] = await store.rows(); expect(m.place).toBe('yard'); expect(text((await store.readFile(m, {}))!)).toBe('the recording')
  })
})
describe('backup', () => {
  it('returns exactly what went in, still encrypted', async () => {
    const { row, key } = await makeLock('room', 'x', 1000), rows = [await store.pack(item(), bytes('open'), {}), await store.pack(item({ id: 'b', place: 'room', title: 'Kept' }), bytes('shut'), { room: key })], raw = new Uint8Array(await toBackup(rows, [row]).arrayBuffer())
    expect(text(raw)).not.toContain('Kept'); const b = fromBackup(raw); expect(b.rows.length).toBe(2); const k = (await openLock(b.keys[0], 'x'))!; expect((await store.readCard(b.rows[1], { room: k })).title).toBe('Kept'); expect(text((await store.readFile(b.rows[1], { room: k }))!)).toBe('shut'); expect(clash([row], b.keys)).toEqual([]); expect(clash([(await makeLock('room', 'x', 1000)).row], b.keys)).toEqual(['room'])
  })
  it('refuses other files and cut-off files', () => { expect(() => fromBackup(bytes('hello there friend'))).toThrow('not a Virasat backup'); expect(() => fromBackup(bytes('VIRASAT2'))).toThrow() })
})
describe('advice', () => {
  it.each([['Harvest song', 'Sung openly at the village fair after the paddy harvest.', 'yard'], ['Grove chant', 'Performed only by the pahan at the sacred grove.', 'chest'], ['Fever remedy', 'Boil the bark, dosage for adults.', 'room'], ['School dance', 'Children dancing on sports day', 'room'], ['गीत', 'यह गुप्त गीत केवल पाहन गाते हैं', 'chest'], ['Rice husking', 'How we husk rice with a wooden pestle', 'yard']])('%s', (t, s, p) => expect(advise(t, s)!.place).toBe(p))
  it('waits for enough words', () => expect(advise('So', '')).toBeNull())
  it('finds private details and leaves dates alone', () => { expect(privateBits('Call 98765 43210')).toEqual(['a phone number']); expect(privateBits('2345 6789 0123')).toEqual(['a 12-digit number that looks like an Aadhaar number']); expect(privateBits('at 23.41234, 85.44123')).toEqual(['map coordinates']); expect(privateBits('Recorded 2025-11-02, about 1978')).toEqual([]) })
})
describe('public page', () => {
  it('lets only agreed, credited, clean items out', () => { expect(blockers(item())).toEqual([]); expect(blockers(item({ place: 'chest' })).length).toBe(1); expect(blockers(item({ consent: { ...item().consent, state: 'withdrawn' } }))[0]).toMatch('taken back'); expect(blockers(item({ consent: { ...item().consent, uses: ['members'] } })).length).toBe(1); expect(blockers(item({ story: 'ring 9876543210' }))[0]).toMatch('phone'); expect(blockers(item({ file: { name: 'a.jpg', type: 'image/jpeg', size: 1, cleaned: false } })).length).toBe(1) })
  it('escapes what people type', () => { const h = publicPage('<script>alert(1)</script>', [{ item: item({ title: '"><img onerror=x>' }), src: null }], ''); expect(h).not.toContain('<script'); expect(h).not.toContain('<img onerror') })
})
