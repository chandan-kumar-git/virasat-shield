import { useCallback, useEffect, useMemo, useRef, useState, type FormEvent } from 'react'
import { blockers } from './engine/advise'
import { clash, fromBackup, toBackup } from './engine/backup'
import { publicPage, RULES } from './engine/page'
import * as store from './engine/store'
import type { Item, KeyRow, Locked, LogRow, Place, Row } from './engine/types'
import { makeLock, openLock } from './engine/vault'
import { allItemIds, pillars } from './data/guidelines'
import { incidentIntro, incidentSteps } from './data/incident'
import { references } from './data/references'
import { AddForm, PLACES } from './ui/AddForm'
import { downloadBlob } from './ui/export'
import { dataUrl, watermark } from './ui/photo'
import { CheckSheet, ConsentSheet, USES } from './ui/Sheets'
const IDLE = 5 * 60_000, dateText = (t: number | string) => new Date(t).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })
const kind = (t?: string) => (!t ? 'Words only' : t.startsWith('image/') ? 'Photo' : t.startsWith('audio/') ? 'Sound' : t.startsWith('video/') ? 'Video' : 'Paper'), named = (p: Place) => PLACES.find(x => x[0] === p)![1]
type Sheet = { is: 'add' } | { is: 'item'; id: string } | { is: 'edit'; id: string } | null

export function App() {
  const [rows, setRows] = useState<Row[]>([]), [locks, setLocks] = useState<KeyRow[]>([]), [keys, setKeys] = useState<store.Keys>({}), [items, setItems] = useState<Item[]>([]), [log, setLog] = useState<LogRow[]>([]), [place, setPlace] = useState<Place>('yard'), [sheet, setSheet] = useState<Sheet>(null), [fail, setFail] = useState(''), [ready, setReady] = useState(false)
  const dlg = useRef<HTMLDialogElement>(null), shelf = useRef<HTMLElement>(null)
  const load = useCallback(async () => { try { const [r, k, l] = await Promise.all([store.rows(), store.locks(), store.log()]); setRows(r.sort((a, b) => b.added - a.added)); setLocks(k); setLog(l.reverse()); setReady(true) } catch { setFail('This browser is not letting the archive save. A private window or blocked site data can cause this.') } }, [])
  useEffect(() => { load() }, [load])
  useEffect(() => { let off = false; Promise.all(rows.filter(r => r.place === 'yard' || keys[r.place]).map(r => store.readCard(r, keys).catch(() => null))).then(a => { if (!off) setItems(a.filter((x): x is Item => !!x)) }); return () => { off = true } }, [rows, keys])
  const open = useCallback((p: Place) => p === 'yard' || !!keys[p], [keys]), lock = useCallback((p?: Locked) => { setKeys(k => (p ? { ...k, [p]: undefined } : {})); setSheet(null) }, [])
  // Locked places close by themselves when nobody touches the page.
  useEffect(() => { if (!keys.room && !keys.chest) return; let t = setTimeout(() => lock(), IDLE); const f = () => { clearTimeout(t); t = setTimeout(() => lock(), IDLE) }, ev = ['pointerdown', 'keydown', 'scroll'] as const; ev.forEach(e => addEventListener(e, f, { passive: true })); return () => { clearTimeout(t); ev.forEach(e => removeEventListener(e, f)) } }, [keys, lock])
  useEffect(() => { const d = dlg.current!; if (sheet && !d.open) d.showModal(); if (!sheet && d.open) d.close(); if (sheet) d.scrollTop = 0 }, [sheet])
  const go = useCallback((p: Place) => setPlace(p), []), count = (p: Place) => rows.filter(r => r.place === p).length
  const gate = (p: Place) => <Lock key={p} place={p as Locked} row={locks.find(l => l.place === p)} onOpen={async (k, made) => { if (made) { await store.saveLock(made); await store.note(`A passphrase was set for ${store.placeName[p]}.`) } setKeys(o => ({ ...o, [p]: k })); await load() }} />
  const save = async (i: Item, file: Blob | null, isNew: boolean) => { const r = rows.find(x => x.id === i.id); if (isNew || !r) await store.save(i, file && new Uint8Array(await file.arrayBuffer()), keys); else await store.change(r, i, keys); navigator.storage?.persist?.().catch(() => {}); await store.note(isNew ? `Something was added to ${store.placeName[i.place]}.` : r && r.place !== i.place ? `Something was moved from ${store.placeName[r.place]} to ${store.placeName[i.place]}.` : `Details were changed in ${store.placeName[i.place]}.`); await load(); setPlace(i.place) }
  const cur = sheet && sheet.is !== 'add' ? items.find(i => i.id === sheet.id) : undefined, here = items.filter(i => i.place === place), yard = items.filter(i => i.place === 'yard')
  return <>
    <section className="hero" data-place={place}>
      <House place={place} open={{ room: !!keys.room, chest: !!keys.chest }} yard={count('yard')} room={count('room')} onPlace={go} />
      <header><a className="brand" href="/"><img src="/favicon.svg" width="34" height="34" alt="" />Virasat Shield</a><nav aria-label="Main"><a href="#share">Share</a><a href="#backup">Backup</a><a href="#checks">Safety checks</a></nav></header>
      <div className="say"><h1>Keep your village’s memory the way your village wants.</h1><p>Songs, stories and photos stay on this device. The yard is open, the inner room is locked, and the chest has its own passphrase.</p><button className="gold big" onClick={() => setSheet({ is: 'add' })}>Add something</button></div>
      <div className="rooms" role="group" aria-label="Places in the house">{PLACES.map(([p, n]) => <button key={p} aria-pressed={place === p} onClick={() => { go(p); if (place === p) shelf.current?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }) }}><b>{n}</b><span>{count(p) === 1 ? '1 item' : `${count(p)} items`}{p !== 'yard' && (open(p) ? ', open' : locks.some(l => l.place === p) ? ', locked' : ', no lock yet')}</span></button>)}</div>
    </section>
    {fail && <p className="fail" role="alert">{fail}</p>}
    <main>
      <section className="shelf" ref={shelf} id="house"><div className="head"><div><h2>{place === 'yard' ? 'In the yard' : place === 'room' ? 'In the inner room' : 'In the chest'}</h2><p>{place === 'yard' ? 'For things anyone may see. They are not encrypted, so anyone using this device can open them.' : place === 'room' ? 'For the community: families, homes, medicine, faces. Encrypted on this device.' : 'For what only a few may know. Encrypted separately, and only the number of items shows while it is shut.'}</p></div>{place !== 'yard' && open(place) && <button className="line" onClick={() => lock(place as Locked)}>Lock it now</button>}</div>
        {!open(place) ? gate(place) : here.length ? <ul className="items">{here.map(i => <Tile key={i.id} item={i} row={rows.find(r => r.id === i.id)!} keys={keys} onOpen={() => setSheet({ is: 'item', id: i.id })} />)}</ul> : ready && <div className="empty"><p>Nothing here yet.</p><button className="solid" onClick={() => setSheet({ is: 'add' })}>Add the first one</button></div>}</section>
      <Share yard={yard} rows={rows} keys={keys} onOpen={id => setSheet({ is: 'item', id })} />
      <Backup rows={rows} locks={locks} log={log} onDone={async t => { await store.note(t); await load() }} />
      <Checks /><Drill />
      <section className="src"><h2>What this is built on</h2><ul>{references.map(r => <li key={r.id}><a href={r.url}>{r.name}</a><p>{r.body}</p></li>)}</ul></section>
    </main>
    <footer>Nothing you add is sent anywhere. There is no account, and nobody can recover a forgotten passphrase. The first version’s Android app is <a href="https://github.com/chandan-kumar-git/virasat-shield/releases">still available</a>. <a href="https://github.com/chandan-kumar-git/virasat-shield">Source code</a></footer>
    <dialog ref={dlg} onClose={() => setSheet(null)} aria-label={sheet?.is === 'item' ? 'Item' : 'Item form'}>{sheet?.is === 'add' && <AddForm start={place} open={open} gate={gate} onClose={() => setSheet(null)} onSave={async (i, f) => { await save(i, f, true); setSheet(null) }} />}{sheet?.is === 'edit' && cur && <AddForm key={cur.id} old={cur} start={cur.place} open={open} gate={gate} onClose={() => setSheet({ is: 'item', id: cur.id })} onSave={async i => { await save(i, null, false); setSheet({ is: 'item', id: i.id }) }} />}{sheet?.is === 'item' && cur && <Full key={cur.id} item={cur} row={rows.find(r => r.id === cur.id)!} keys={keys} onClose={() => setSheet(null)} onEdit={() => setSheet({ is: 'edit', id: cur.id })} onSave={i => save(i, null, false)} onRemove={async () => { await store.remove(cur.id); await store.note(`Something was removed from ${store.placeName[cur.place]}.`); setSheet(null); await load() }} />}</dialog>
  </>
}

function House(p: { place: Place; open: { room: boolean; chest: boolean }; yard: number; room: number; onPlace: (p: Place) => void }) {
  const box = useRef<HTMLDivElement>(null), api = useRef<ReturnType<typeof import('./ui/house').makeHouse> | null>(null), last = useRef(p); last.current = p
  const push = () => { const l = last.current; api.current?.set(l.place, l.open, l.yard, l.room) }
  useEffect(() => { let off = false; import('./ui/house').then(m => { if (off || !box.current) return; api.current = m.makeHouse(box.current, x => last.current.onPlace(x)); push() }).catch(() => {}); return () => { off = true; api.current?.stop(); api.current = null } }, [])
  useEffect(push, [p.place, p.open.room, p.open.chest, p.yard, p.room])
  return <div className="house" ref={box} />
}
function Lock({ place, row, onOpen }: { place: Locked; row?: KeyRow; onOpen: (k: CryptoKey, made?: KeyRow) => Promise<void> }) {
  const [a, setA] = useState(''), [b, setB] = useState(''), [show, setShow] = useState(false), [err, setErr] = useState(''), [busy, setBusy] = useState(false), [sure, setSure] = useState(false), n = store.placeName[place]
  // Not a form element, because it also appears inside the add form.
  const act = async () => {
    setErr(''); if (!a) return setErr('Type the passphrase.'); setBusy(true)
    try {
      if (row) { const k = await openLock(row, a); if (!k) { setErr('That is not the passphrase.'); return } await onOpen(k); return }
      if (a.length < 12) return setErr('Use at least 12 letters. Four unrelated words work well.'); const weak = await strength(a); if (weak) return setErr(weak); if (a !== b) return setErr('The two do not match.'); if (!sure) return setErr('Tick the box to say you have written it down.')
      const m = await makeLock(place, a); await onOpen(m.key, m.row)
    } catch { setErr('The lock could not be saved. Nothing was changed.') } finally { setBusy(false) }
  }
  const key = (e: React.KeyboardEvent) => { if (e.key === 'Enter') { e.preventDefault(); act() } }
  return <div className="lock"><h3>{row ? `Open ${n}` : `Set a passphrase for ${n}`}</h3>{!row && <p>Choose several words together that nobody would guess. It cannot be reset: if it is lost, what is inside is lost.</p>}
    <label>Passphrase<input type={show ? 'text' : 'password'} value={a} autoComplete={row ? 'current-password' : 'new-password'} onChange={e => setA(e.target.value)} onKeyDown={key} /></label>{!row && <label>The same again<input type={show ? 'text' : 'password'} value={b} autoComplete="new-password" onChange={e => setB(e.target.value)} onKeyDown={key} /></label>}
    <label className="tick"><input type="checkbox" checked={show} onChange={e => setShow(e.target.checked)} /><span>Show the words</span></label>{!row && <label className="tick"><input type="checkbox" checked={sure} onChange={e => setSure(e.target.checked)} /><span>I have written it down and put it somewhere safe</span></label>}
    <p className="bad" role="alert">{err}</p><button type="button" className="solid" onClick={act} disabled={busy}>{busy ? (row ? 'Opening' : 'Making the lock') : row ? 'Open' : 'Set the passphrase'}</button></div>
}
async function strength(p: string): Promise<string> { const [{ ZxcvbnFactory }, c, e] = await Promise.all([import('@zxcvbn-ts/core'), import('@zxcvbn-ts/language-common'), import('@zxcvbn-ts/language-en')]); const r = new ZxcvbnFactory({ dictionary: { ...c.dictionary, ...e.dictionary }, graphs: c.adjacencyGraphs, translations: e.translations }).check(p); return r.score >= 3 ? '' : 'That one is easy to guess. Add another unrelated word or two.' }

/** Decrypts a file into memory for as long as it is on screen. */
function useFile(row: Row, item: Item, keys: store.Keys, want: boolean) {
  const [u, set] = useState<{ url: string; blob: Blob } | null>(null), [bad, setBad] = useState(false)
  useEffect(() => { if (!want || !item.file) return; let off = false, url = ''; store.readFile(row, keys).then(b => { if (off || !b) return; const blob = new Blob([b as BlobPart], { type: item.file!.type }); url = URL.createObjectURL(blob); set({ url, blob }) }).catch(() => { if (!off) setBad(true) }); return () => { off = true; if (url) URL.revokeObjectURL(url); set(null) } }, [row, keys, want]) // eslint-disable-line react-hooks/exhaustive-deps
  return { u, bad }
}
function Tile({ item, row, keys, onOpen }: { item: Item; row: Row; keys: store.Keys; onOpen: () => void }) {
  const pic = !!item.file?.type.startsWith('image/'), { u } = useFile(row, item, keys, pic)
  return <li><button onClick={onOpen}>{pic ? <span className="pic">{u && <img src={u.url} alt="" />}</span> : <span className="pic no"><b>{kind(item.file?.type)}</b></span>}<span className="tx"><b>{item.title}</b><span>{[item.sharedBy, item.community].filter(Boolean).join(', ') || 'Nobody credited yet'}</span><span data-c={item.consent.state}>{item.consent.state === 'given' ? 'Agreed' : item.consent.state === 'waiting' ? 'Agreement still needed' : 'Agreement taken back'}</span></span></button></li>
}
function Full({ item, row, keys, onClose, onEdit, onSave, onRemove }: { item: Item; row: Row; keys: store.Keys; onClose: () => void; onEdit: () => void; onSave: (i: Item) => Promise<void>; onRemove: () => Promise<void> }) {
  const { u, bad } = useFile(row, item, keys, true), t = item.file?.type ?? '', [ask, setAsk] = useState(false), [err, setErr] = useState(''), stop = blockers(item), c = item.consent, run = (f: () => Promise<void>) => f().catch(() => setErr('That did not work. Nothing was changed.'))
  return <article className="full"><div className="bar"><h2>{item.title}</h2><button className="line" onClick={onClose}>Close</button></div>
    {item.file && (bad ? <p className="bad" role="alert">This file is damaged and can’t be opened.</p> : !u ? <p className="picked">Opening the file</p> : t.startsWith('image/') ? <img src={u.url} alt={item.title} /> : t.startsWith('audio/') ? <audio controls src={u.url} /> : t.startsWith('video/') ? <video controls src={u.url} /> : <p className="picked">{item.file.name}</p>)}
    {item.story && <p className="story">{item.story}</p>}
    <dl><div><dt>Kept in</dt><dd>{named(item.place)}</dd></div><div><dt>Shared by</dt><dd>{[item.sharedBy, item.community].filter(Boolean).join(', ') || 'Not written yet'}</dd></div><div><dt>Agreement</dt><dd>{c.state === 'given' ? `${c.by}, ${c.on ? dateText(c.on) : 'no date'}${c.together ? ', agreed together' : ''}` : c.state === 'waiting' ? 'Still needed' : 'Taken back'}</dd></div>{c.state === 'given' && <div><dt>For</dt><dd>{USES.filter(x => c.uses.includes(x[0])).map(x => x[1]).join('. ') || 'Keeping only'}</dd></div>}<div><dt>Rule for others</dt><dd>{RULES[item.rule]}</dd></div><div><dt>Added</dt><dd>{dateText(item.added)}</dd></div></dl>
    <div className={stop.length ? 'found' : 'tip'}><p><b>{stop.length ? 'Not ready to be public' : 'Ready for the public page'}</b></p>{stop.length > 0 && <ul>{stop.map(s => <li key={s}>{s}</li>)}</ul>}</div>
    <div className="btns"><button className="solid" onClick={onEdit}>Change details or place</button>{u && <button className="line" onClick={() => downloadBlob(u.blob, item.file!.name)}>Save a copy</button>}<ConsentSheet item={item} hi={false} /><ConsentSheet item={item} hi />{c.state === 'given' && <button className="line" onClick={() => run(() => onSave({ ...item, consent: { ...c, state: 'withdrawn' } }))}>Agreement was taken back</button>}</div>
    <div className="gone">{ask ? <><p>Delete “{item.title}” for good? This can’t be undone.</p><button className="red" onClick={() => run(onRemove)}>Delete for good</button><button className="line" onClick={() => setAsk(false)}>Keep it</button></> : <button className="line" onClick={() => setAsk(true)}>Delete</button>}</div><p className="bad" role="alert">{err}</p></article>
}
function Share({ yard, rows, keys, onOpen }: { yard: Item[]; rows: Row[]; keys: store.Keys; onOpen: (id: string) => void }) {
  const [name, setName] = useState(''), [contact, setContact] = useState(''), [msg, setMsg] = useState(''), [busy, setBusy] = useState(false), ok = yard.filter(i => !blockers(i).length), no = yard.filter(i => blockers(i).length)
  const make = async (e: FormEvent) => { e.preventDefault(); if (!name.trim()) return setMsg('Give the page a name.'); setBusy(true); setMsg(''); try { const list = []; let size = 0; for (const item of ok) { const b = await store.readFile(rows.find(r => r.id === item.id)!, keys); let src: string | null = null; if (b) { let blob = new Blob([b as BlobPart], { type: item.file!.type }); if (blob.type.startsWith('image/')) blob = await watermark(blob, item.community || item.sharedBy); size += blob.size; if (size > 60e6) throw new Error('big'); src = await dataUrl(blob) } list.push({ item, src }) } await downloadBlob(new Blob([publicPage(name.trim(), list, contact.trim())], { type: 'text/html' }), 'public-page.html'); await store.note(`A public page was made with ${ok.length} ${ok.length === 1 ? 'item' : 'items'}.`); setMsg('The page is in your downloads. Open it, check it with the community, then put it online.') } catch (x) { setMsg(x instanceof Error && x.message === 'big' ? 'Together these are over 60 MB, too large for one page. Move some videos out of the yard first.' : 'The page could not be made.') } setBusy(false) }
  return <section className="two tint" id="share"><div><h2>Make a page for the public</h2><p>One file you can put on any website. Only things that pass every check go in, with credit, the rule of use and a watermark on photos.</p><form onSubmit={make} noValidate><label>Name of the page<input value={name} onChange={e => setName(e.target.value)} maxLength={120} /></label><label>Who to ask about removal<input value={contact} onChange={e => setContact(e.target.value)} maxLength={160} placeholder="Shown on the page" /></label><button className="solid" disabled={busy || !ok.length}>{busy ? 'Making the page' : ok.length ? `Make the page with ${ok.length} ${ok.length === 1 ? 'item' : 'items'}` : 'Nothing is ready yet'}</button><p role="status">{msg}</p></form></div>
    <div>{no.length > 0 && <><h3>Held back</h3><ul className="held">{no.map(i => <li key={i.id}><button onClick={() => onOpen(i.id)}>{i.title}</button><p>{blockers(i).join(' ')}</p></li>)}</ul></>}{ok.length > 0 && <><h3>Ready</h3><ul className="held">{ok.map(i => <li key={i.id}><button onClick={() => onOpen(i.id)}>{i.title}</button></li>)}</ul></>}{!yard.length && <p className="picked">Only things in the yard can be made public. The yard is empty.</p>}</div></section>
}
function Backup({ rows, locks, log, onDone }: { rows: Row[]; locks: KeyRow[]; log: LogRow[]; onDone: (t: string) => Promise<void> }) {
  const [msg, setMsg] = useState(''), last = log.find(l => l.text.startsWith('A backup was saved'))
  const back = async (f?: File) => { if (!f) return; setMsg(''); try { const b = fromBackup(new Uint8Array(await f.arrayBuffer())), bad = clash(locks, b.keys); if (bad.length) return setMsg(`This backup uses a different passphrase for ${bad.map(p => store.placeName[p]).join(' and ')} than this device. Restore it on another device or browser.`); const have = new Set(rows.map(r => r.id)), fresh = b.rows.filter(r => !have.has(r.id)); await store.putAll(fresh, b.keys); await onDone(`${fresh.length} items were restored from a backup.`); setMsg(`${fresh.length} ${fresh.length === 1 ? 'item' : 'items'} restored. ${b.rows.length - fresh.length} already here, left as it was.`) } catch (e) { setMsg(e instanceof Error ? e.message : 'It could not be restored.') } }
  return <section className="two" id="backup"><div><h2>Keep a second copy</h2><p>If this phone or computer is lost, so is the archive. Save the backup file to a memory card and leave another with someone you trust. Locked things stay locked inside it. Things from the yard can be read.</p><div className="btns"><button className="solid" disabled={!rows.length} onClick={async () => { await downloadBlob(toBackup(rows, locks), `archive-${new Date().toISOString().slice(0, 10)}.virasat`); await onDone('A backup was saved.') }}>Save a backup</button><label className="line file">Restore from a backup<input type="file" accept=".virasat" onChange={e => { back(e.target.files?.[0]); e.target.value = '' }} /></label></div><p role="status">{msg || (last ? `Last backup: ${dateText(last.at)}.` : 'No backup yet.')}</p></div><div><h3>What has happened here</h3>{log.length ? <ol className="log">{log.slice(0, 8).map((l, i) => <li key={i}><time>{new Date(l.at).toLocaleString('en-IN', { day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' })}</time>{l.text}</li>)}</ol> : <p className="picked">Changes are listed here. Titles are never written in this list.</p>}</div></section>
}
function Checks() {
  const [done, set] = useState<Record<string, true>>(() => { try { return JSON.parse(localStorage.getItem('virasat:checklist') ?? '{}') } catch { return {} } }), n = allItemIds.filter(i => done[i]).length
  const flip = (id: string) => set(d => { const x = { ...d }; if (x[id]) delete x[id]; else x[id] = true; try { localStorage.setItem('virasat:checklist', JSON.stringify(x)) } catch { /* works for this visit only */ } return x })
  return <section className="checks" id="checks"><div className="head"><div><h2>Before a website goes online</h2><p>{n} of {allItemIds.length} done. These cover the parts this page can’t do for you, such as passwords, updates and who answers a complaint.</p></div><CheckSheet done={done} /></div><div className="acc">{pillars.map(p => { const k = p.items.filter(i => done[i.id]).length; return <details key={p.id}><summary><span><b>{p.name}</b>{p.summary}</span><em>{k} of {p.items.length}</em></summary><ul>{p.items.map(i => <li key={i.id}><label className="tick"><input type="checkbox" checked={!!done[i.id]} onChange={() => flip(i.id)} /><span><b>{i.text}</b>{i.why}</span></label></li>)}</ul></details> })}</div></section>
}
function Drill() {
  const [pick, set] = useState<string[]>([]), [at, setAt] = useState(0), s = incidentSteps[at], chosen = s && s.choices.find(c => c.id === pick[at]), total = useMemo(() => pick.reduce((a, id, i) => a + (incidentSteps[i].choices.find(c => c.id === id)?.points ?? 0), 0), [pick])
  return <section className="two drill" id="drill"><div><h2>Practise a leak</h2><p>An invented story, so that the first time you handle a leak isn’t the real one.</p><p>{incidentIntro}</p></div><div aria-live="polite">{s ? <><p className="when">{s.time}</p><p>{s.situation}</p><h3>{s.question}</h3><div className="opts">{s.choices.map(c => <button key={c.id} disabled={!!chosen} data-p={chosen?.id === c.id ? c.points : undefined} onClick={() => set([...pick, c.id])}>{c.text}</button>)}</div>{chosen && <><p className="fb">{chosen.feedback}</p><button className="solid" onClick={() => setAt(at + 1)}>{at + 1 < incidentSteps.length ? 'What happens next' : 'See how it went'}</button></>}</> : <><h3>{total} of {incidentSteps.length * 2} points</h3><p className="fb">{total >= 7 ? 'You contained it, found the cause and went back to the community. Write these steps down for your own archive.' : 'Try again and look for the choice that keeps evidence, closes the door and brings the community in.'}</p><button className="solid" onClick={() => { set([]); setAt(0) }}>Start again</button></>}</div></section>
}
