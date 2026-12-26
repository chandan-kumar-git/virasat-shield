export type Place = 'yard' | 'room' | 'chest'
export type Locked = Exclude<Place, 'yard'>
export type Use = 'members' | 'public' | 'schools' | 'research' | 'social' | 'commercial' | 'ai'
export type Rule = 'credit' | 'noncommercial' | 'community' | 'none'
export interface Consent { state: 'given' | 'waiting' | 'withdrawn'; by: string; on: string; uses: Use[]; together: boolean }
export interface Card { title: string; story: string; sharedBy: string; community: string; consent: Consent; rule: Rule; file: { name: string; type: string; size: number; cleaned: boolean } | null }
export interface Item extends Card { id: string; place: Place; added: number }
/** What is written to disk. For locked places, card and file are ciphertext. */
export interface Row { id: string; place: Place; added: number; card: Card | Uint8Array; file: Uint8Array | null }
export interface KeyRow { place: Locked; salt: Uint8Array; rounds: number; wrapped: Uint8Array }
export interface LogRow { at: number; text: string }
