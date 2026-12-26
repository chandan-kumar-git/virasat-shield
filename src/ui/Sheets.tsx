import { useRef, useState, type ReactNode } from 'react'
import { briefs } from '../data/infographic'
import { pillars } from '../data/guidelines'
import { RULES } from '../engine/page'
import type { Item, Use } from '../engine/types'
import { downloadA4Pdf } from './export'
export const USES: [Use, string, string][] = [['members', 'Show to people of the community', 'समुदाय के लोगों को दिखाना'], ['public', 'Show publicly to anyone', 'सबको सार्वजनिक रूप से दिखाना'], ['schools', 'Use in schools', 'स्कूलों में उपयोग'], ['research', 'Use in research, with credit', 'श्रेय देकर शोध में उपयोग'], ['social', 'Share on social media', 'सोशल मीडिया पर साझा करना'], ['commercial', 'Use to make money', 'पैसे कमाने के लिए उपयोग'], ['ai', 'Use to train AI', 'एआई को सिखाने में उपयोग']]
const day = (d: string, l: string) => (d ? new Date(d + 'T00:00').toLocaleDateString(l, { day: 'numeric', month: 'long', year: 'numeric' }) : '')

/** An A4 sheet kept off screen, turned into a PDF on request. */
function Sheet({ name, label, children, className }: { name: string; label: string; children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null), [st, set] = useState<'' | 'busy' | 'bad'>('')
  return <><button type="button" className={className ?? 'line'} disabled={st === 'busy'} onClick={async () => { set('busy'); try { await downloadA4Pdf(ref.current!, name); set('') } catch { set('bad') } }}>{st === 'busy' ? 'Making the PDF' : label}</button>{st === 'bad' && <span role="alert" className="bad">The PDF could not be made. Try again.</span>}<div className="off" aria-hidden="true"><div className="a4" ref={ref}>{children}</div></div></>
}
export function ConsentSheet({ item, hi }: { item: Item; hi: boolean }) {
  const T = (en: string, h: string) => (hi ? h : en), B = ({ v }: { v: string }) => (v.trim() ? <b>{v}</b> : <u>&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;</u>)
  return <Sheet name={`agreement-${hi ? 'hindi' : 'english'}.pdf`} label={hi ? 'Agreement in Hindi (PDF)' : 'Agreement in English (PDF)'}>
    <h1>{T('Agreement to record and keep', 'रिकॉर्ड करने और सहेजने की सहमति')}</h1>
    <p className="lead">{hi ? <>मैं, <B v={item.consent.by || item.sharedBy} />, समुदाय / गाँव <B v={item.community} />, सहमति देता/देती हूँ कि “<B v={item.title} />” को नीचे लिखी शर्तों पर संग्रह में रखा जाए। यह पत्र मुझे मेरी भाषा में समझाया गया है।</> : <>I, <B v={item.consent.by || item.sharedBy} />, of <B v={item.community} />, agree that “<B v={item.title} />” may be kept by the archive under the conditions below. This was explained to me in my own language.</>}</p>
    <h2>{T('Where it is kept', 'यह कहाँ रखा जाएगा')}</h2><p>{item.place === 'yard' ? T('Open. Anyone may see it.', 'खुला। कोई भी देख सकता है।') : item.place === 'room' ? T('Locked. Only for people of the community.', 'बंद। केवल समुदाय के लोगों के लिए।') : T('Locked separately. Only for those the community names.', 'अलग से बंद। केवल उनके लिए जिन्हें समुदाय चुने।')}</p>
    <h2>{T('I allow these uses', 'मैं इन उपयोगों की अनुमति देता/देती हूँ')}</h2><ul>{USES.map(([id, en, h]) => <li key={id}><span>{hi ? h : en}</span><b>{item.consent.uses.includes(id) ? T('Yes', 'हाँ') : T('No', 'नहीं')}</b></li>)}</ul>
    <h2>{T('I can change my mind', 'मैं अपना निर्णय बदल सकता/सकती हूँ')}</h2><p>{T('I, or people chosen by my community, may ask for this to be hidden or removed at any time, without giving a reason. The archive will answer within 24 hours, hide it within 72 hours, and delete it from every copy within 30 days. The knowledge still belongs to my community.', 'मैं, या मेरे समुदाय के चुने हुए लोग, किसी भी समय बिना कारण बताए इसे छिपाने या हटाने के लिए कह सकते हैं। संग्रह 24 घंटे में उत्तर देगा, 72 घंटे में इसे छिपाएगा और 30 दिनों में हर प्रति से हटा देगा। यह ज्ञान मेरे समुदाय का ही रहेगा।')}</p>
    <div className="signs"><span>{T('Signature or thumbprint', 'हस्ताक्षर या अंगूठे का निशान')}</span><span>{T('Witness', 'गवाह')}</span><span>{T('For the archive', 'संग्रह की ओर से')}</span></div><p className="date">{T('Date', 'दिनांक')}: {day(item.consent.on, hi ? 'hi-IN' : 'en-IN') || '____________'}</p>
  </Sheet>
}
export function CheckSheet({ done }: { done: Record<string, true> }) {
  return <Sheet name="archive-safety-checklist.pdf" label="One-page checklist (PDF)" className="solid"><h1>Before anything goes online</h1><div className="cols">{pillars.map(p => <section key={p.id}><h2>{p.name}</h2><ul>{p.items.map(i => <li key={i.id}><i>{done[i.id] ? '✓' : ''}</i><span>{briefs[i.id]}</span></li>)}</ul></section>)}</div></Sheet>
}
export { RULES }
