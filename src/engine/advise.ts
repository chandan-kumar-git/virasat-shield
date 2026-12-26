import type { Card, Item, Place } from './types'
export interface Reason { place: Place; words: string[]; why: string }
const GROUPS: { place: 'room' | 'chest'; weight: number; why: string; re: RegExp }[] = [
  { place: 'chest', weight: 3, why: 'says who may not hear or see it', re: /\b(secret\w*|sacred|not for outsiders|outsiders (?:must|may|should|can)(?: ?not|n['’]t)|never (?:be )?(?:shown|shared|recorded|told)|forbidden|taboo|restricted|only (?:the |our |by |for |be \w+ by )?(?:the )?(?:priests?|pahan|elders?|initiat\w+|men|women|healers?|shamans?)|initiat(?:ed|ion)\w*)\b|गुप्त|पवित्र|वर्जित|केवल (?:पाहन|पुजारी|बुज़ुर्ग|बुजुर्ग)/gi },
  { place: 'chest', weight: 2, why: 'is about worship or a sacred place', re: /\b(rituals?|invocation|offerings?|sacrifices?|sarna|sacred groves?|spirits?|deit(?:y|ies)|chants?|mantras?)\b|पूजा|बलि|मंत्र|सरना|अनुष्ठान/gi },
  { place: 'chest', weight: 2, why: 'is about death or mourning', re: /\b(funerals?|burials?|cremation|mourning|death rites?)\b|अंतिम संस्कार|शोक|मृत्यु/gi },
  { place: 'room', weight: 2, why: 'describes medicine that others could copy or patent', re: /\b(remed(?:y|ies)|medicin\w+|herbs?|herbal|healers?|dos(?:e|age)|cures?|roots?|bark|decoction)\b|दवा|जड़ी|बूटी|इलाज|औषधि/gi },
  { place: 'room', weight: 2, why: 'is about seeds or recipes that others could claim', re: /\b(seeds?|recipes?|landrace|heirloom|dye recipe)\b|बीज|नुस्खा/gi },
  { place: 'room', weight: 2, why: 'may show children', re: /\b(child|children|kids?|minors?|bab(?:y|ies)|school ?(?:girls?|boys?))\b|बच्च\S*|बालक|बालिका/gi },
  { place: 'room', weight: 1, why: 'is about a family or a home', re: /\b(famil(?:y|ies)|genealog\w+|ancest\w+|grand(?:mother|father|parents)\w*|homes?|houses?|names of|lost (?:their )?land|disputes?)\b|परिवार|वंश|दादी|दादा|नानी|नाना|घर/gi },
]
const uniq = (a: string[]) => [...new Set(a.map(x => x.toLowerCase()))]
/** Reads the words for warning signs. It cannot know a community's rules, so the result is a suggestion with its reasons. */
export function advise(title: string, story: string): { place: Place; reasons: Reason[] } | null {
  const text = `${title}. ${story}`; if (text.replace(/[\s.]/g, '').length < 8) return null
  const reasons: Reason[] = []; let chest = 0, room = 0
  for (const g of GROUPS) { const w = uniq(text.match(g.re) ?? []); if (!w.length) continue; reasons.push({ place: g.place, words: w.slice(0, 3), why: g.why }); g.place === 'chest' ? (chest += g.weight) : (room += g.weight) }
  return { place: chest >= 2 ? 'chest' : chest + room >= 1 ? 'room' : 'yard', reasons }
}
/** Private details that should not be in words anyone can read. */
export function privateBits(text: string): string[] {
  const out: string[] = [], t = text.replace(/\b(19|20)\d\d-\d\d-\d\d\b/g, ' ')
  if (/[\w.+-]+@[\w-]+\.\w+/.test(t)) out.push('an email address')
  if (/(?<!\d)[2-9]\d{3}[ -]?\d{4}[ -]?\d{4}(?!\d)/.test(t)) out.push('a 12-digit number that looks like an Aadhaar number')
  if (/(?<!\d)(?:\+?91[ -]?|0)?[6-9]\d{4}[ -]?\d{5}(?!\d)/.test(t)) out.push('a phone number')
  if (/-?\d{1,2}\.\d{3,}\s*,\s*-?\d{1,3}\.\d{3,}/.test(t)) out.push('map coordinates')
  if (/\b(?:house|h\.?) ?no\.? ?\d+|\bpin ?code ?:? ?\d{6}\b/i.test(t)) out.push('a home address')
  return out
}
/** What still stops an item going on the public page. Empty means it may go. */
export function blockers(i: Item | (Card & { place: Place })): string[] {
  const out: string[] = []
  if (i.place !== 'yard') out.push('It is kept in a locked place.')
  if (i.consent.state === 'withdrawn') out.push('Agreement was taken back.')
  else if (i.consent.state === 'waiting' || !i.consent.by.trim()) out.push('Nobody is recorded as having agreed.')
  else if (!i.consent.uses.includes('public')) out.push('They did not agree to showing it publicly.')
  if (!i.community.trim() && !i.sharedBy.trim()) out.push('Nobody is credited.')
  if (i.rule === 'community' || i.rule === 'none') out.push('Its rule of use does not allow it to be public.')
  if (i.file?.type.startsWith('image/') && !i.file.cleaned) out.push('Hidden photo data has not been removed.')
  const p = privateBits([i.title, i.story, i.sharedBy, i.community].join('\n')); if (p.length) out.push(`Its words contain ${p.join(' and ')}.`)
  return out
}
