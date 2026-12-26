import type { Sensitivity } from '../data/library'

export interface ClassifyResult {
  level: Sensitivity
  confidence: number
  reasons: string[]
  recommendations: string[]
  source: 'live' | 'demo'
  model?: string
  /** Why the demo fallback was used, when it was. */
  fallbackReason?: string
}

const SACRED = ['sacred', 'secret', 'only by', 'only the', 'initiat', 'elders only', 'pahan', 'priest', 'shaman', 'burial', 'funeral', 'mourning', 'grove', 'offering', 'invocation', 'spirit', 'not for outsiders', 'restricted', 'ritual']
const COMMUNITY = ['remedy', 'medicin', 'herb', 'healer', 'dosage', 'recipe', 'seed', 'family', 'grandmother', 'grandfather', 'village', 'home', 'house', 'names', 'genealog', 'children', 'child', 'face', 'personal', 'land', 'location']

function matches(text: string, words: string[]) {
  return words.filter((w) => text.includes(w))
}

/** Keyword-based stand-in used when no API key is set or the provider fails. */
export function demoClassify(title: string, description: string, reason: string): ClassifyResult {
  const text = `${title} ${description}`.toLowerCase()
  const sacredHits = matches(text, SACRED)
  const communityHits = matches(text, COMMUNITY)

  if (sacredHits.length) {
    return {
      level: 'sacred',
      confidence: Math.min(0.95, 0.7 + sacredHits.length * 0.06),
      reasons: [
        `Mentions restricted practice (“${sacredHits.slice(0, 3).join('”, “')}”).`,
        'Knowledge performed or held by a limited group is usually not meant for outsiders.',
        'Public release could cause cultural harm that cannot be undone.',
      ],
      recommendations: [
        'Keep this item Restricted: Admins and named knowledge holders only.',
        'Confirm the restriction with elders or the cultural committee before archiving.',
        'Hide thumbnails, transcripts and titles from public search.',
        'Add the TK Secret / Sacred label to the record.',
      ],
      source: 'demo',
      fallbackReason: reason,
    }
  }
  if (communityHits.length) {
    return {
      level: 'community',
      confidence: Math.min(0.9, 0.62 + communityHits.length * 0.05),
      reasons: [
        `Contains personal or community-held details (“${communityHits.slice(0, 3).join('”, “')}”).`,
        'Identifiable people or places could be put at risk if published openly.',
        text.includes('remed') || text.includes('medic') || text.includes('herb')
          ? 'Traditional medicine is a known target for biopiracy and patenting.'
          : 'The community should decide whether outsiders may see this.',
      ],
      recommendations: [
        'Publish to logged-in community members only.',
        'Strip GPS metadata and remove house names or locations from captions.',
        'Record written consent from each identifiable person.',
        'Add TK Community Use Only and a non-commercial licence.',
      ],
      source: 'demo',
      fallbackReason: reason,
    }
  }
  return {
    level: 'public',
    confidence: 0.68,
    reasons: [
      'No restricted practice, personal details or sensitive locations were found in the text.',
      'The item reads as already-public cultural expression.',
    ],
    recommendations: [
      'Still record the contributor’s consent before publishing.',
      'Credit the community and add a TK Attribution label.',
      'Use a non-commercial licence such as CC BY-NC 4.0.',
      'Watermark images and audio previews.',
    ],
    source: 'demo',
    fallbackReason: reason,
  }
}

// Empty on the website (same-origin /api). The Android app is built with VITE_API_BASE set to
// the deployed Vercel URL, because the APK has no server of its own.
const API_BASE = (import.meta.env.VITE_API_BASE ?? '').replace(/\/$/, '')

export async function classifyItem(title: string, description: string, signal?: AbortSignal): Promise<ClassifyResult> {
  try {
    const res = await fetch(`${API_BASE}/api/classify`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ title, description }),
      signal,
    })
    const data = (await res.json().catch(() => null)) as
      | (Omit<ClassifyResult, 'source'> & { source?: string; error?: string; message?: string })
      | null
    if (res.ok && data && !data.error) {
      return { ...data, source: 'live' }
    }
    const reason =
      data?.error === 'no_key'
        ? 'No AI key is set on the server, so this is a demo answer.'
        : `${data?.message ?? 'The AI service is unavailable.'} Showing a demo answer instead.`
    return demoClassify(title, description, reason)
  } catch (err) {
    if (err instanceof DOMException && err.name === 'AbortError') throw err
    return demoClassify(title, description, 'Could not reach the AI service. Showing a demo answer instead.')
  }
}
