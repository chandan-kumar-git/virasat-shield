// Shared LLM handler for the AI Sensitivity Checker.
// Runs in the Vite dev server (vite.config.ts) and as a Vercel function (api/classify.ts).
// Works with any OpenAI-compatible chat-completions API: Groq by default, xAI Grok via env.
// LLM_API_KEYS and LLM_MODELS may each hold several comma-separated values; every
// combination is tried in order before the client falls back to its built-in demo answer.

type Env = Record<string, string | undefined>

const SYSTEM_PROMPT = `You are a cultural-heritage archivist and digital-safety advisor.
You classify items proposed for an online archive of community or indigenous knowledge.

Levels:
- "public": safe for anyone to see (general festivals, published songs, landscapes, already-public history).
- "community": should be visible only to logged-in community members (personal stories, faces of identifiable people, local medicinal practice, village locations, family genealogies).
- "sacred": restricted; never public (rituals performed only by initiated people or elders, secret chants, sacred sites, knowledge the community marks as not for outsiders, burial and mourning rites).

Consider consent, identifiable people, location data, biopiracy risk (traditional medicine, seeds, recipes that outsiders could patent), and AI-scraping or misuse risk.

Reply with ONLY a JSON object, no prose:
{"level":"public"|"community"|"sacred","confidence":0.0-1.0,"reasons":[2-4 short strings],"recommendations":[3-5 short, concrete action strings]}`

export interface Classification {
  level: 'public' | 'community' | 'sacred'
  confidence: number
  reasons: string[]
  recommendations: string[]
}

// The Android app (Capacitor) runs on these origins and calls the deployed API cross-origin.
const APP_ORIGINS = ['https://localhost', 'capacitor://localhost', 'http://localhost']

function corsHeaders(request: Request, env: Env): Record<string, string> {
  const origin = request.headers.get('origin') ?? ''
  const extra = (env.ALLOWED_ORIGINS ?? '').split(',').map((o) => o.trim()).filter(Boolean)
  if (![...APP_ORIGINS, ...extra].includes(origin)) return {}
  return {
    'access-control-allow-origin': origin,
    'access-control-allow-methods': 'POST, OPTIONS',
    'access-control-allow-headers': 'content-type',
    vary: 'origin',
  }
}

function json(body: unknown, status = 200, headers: Record<string, string> = {}) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'content-type': 'application/json', ...headers },
  })
}

function sanitize(raw: unknown): Classification | null {
  if (!raw || typeof raw !== 'object') return null
  const r = raw as Record<string, unknown>
  const level = r.level
  if (level !== 'public' && level !== 'community' && level !== 'sacred') return null
  const list = (v: unknown) =>
    Array.isArray(v) ? v.filter((s): s is string => typeof s === 'string').slice(0, 6) : []
  const confidence = Math.min(1, Math.max(0, Number(r.confidence) || 0.5))
  return { level, confidence, reasons: list(r.reasons), recommendations: list(r.recommendations) }
}

export function readKeys(env: Env): string[] {
  return [env.LLM_API_KEYS, env.LLM_API_KEY]
    .flatMap((v) => (v ?? '').split(','))
    .map((k) => k.trim())
    .filter(Boolean)
}

const DEFAULT_MODELS = 'openai/gpt-oss-120b,openai/gpt-oss-20b'

export function readModels(env: Env): string[] {
  return (env.LLM_MODELS || env.LLM_MODEL || DEFAULT_MODELS)
    .split(',')
    .map((m) => m.trim())
    .filter(Boolean)
}

async function askModel(baseUrl: string, model: string, apiKey: string, title: string, description: string) {
  const upstream = await fetch(`${baseUrl}/chat/completions`, {
    method: 'POST',
    headers: { 'content-type': 'application/json', authorization: `Bearer ${apiKey}` },
    body: JSON.stringify({
      model,
      temperature: 0.2,
      // GPT OSS models reason before answering; low effort keeps replies fast.
      ...(model.includes('gpt-oss') ? { reasoning_effort: 'low' } : {}),
      response_format: { type: 'json_object' },
      messages: [
        { role: 'system', content: SYSTEM_PROMPT },
        { role: 'user', content: `Title: ${title || '(none)'}\nDescription: ${description || '(none)'}` },
      ],
    }),
    signal: AbortSignal.timeout(15000),
  })
  if (!upstream.ok) throw new Error(`The AI provider answered ${upstream.status}.`)
  const data = (await upstream.json()) as { choices?: { message?: { content?: string } }[] }
  const result = sanitize(JSON.parse(data.choices?.[0]?.message?.content ?? ''))
  if (!result) throw new Error('The AI reply was not in the expected format.')
  return result
}

export async function handleClassify(request: Request, env: Env): Promise<Response> {
  const cors = corsHeaders(request, env)
  if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors })
  if (request.method !== 'POST') return json({ error: 'Use POST.' }, 405, cors)

  const keys = readKeys(env)
  // Handled failures return 200 with an `error` field: the client then shows its labelled
  // demo answer, and an expected fallback never shows up as a network error in the console.
  if (!keys.length) return json({ error: 'no_key', message: 'No AI key is set on the server.' }, 200, cors)

  let title = ''
  let description = ''
  try {
    const body = (await request.json()) as { title?: unknown; description?: unknown }
    title = String(body.title ?? '').slice(0, 200).trim()
    description = String(body.description ?? '').slice(0, 2000).trim()
  } catch {
    return json({ error: 'bad_request', message: 'Body must be JSON.' }, 400, cors)
  }
  if (!title && !description) {
    return json({ error: 'bad_request', message: 'Give the item a title or a description.' }, 400, cors)
  }

  const baseUrl = (env.LLM_BASE_URL || 'https://api.groq.com/openai/v1').replace(/\/$/, '')
  const models = readModels(env)

  // Fallback order: each key with the main model, then each key with the backup model.
  let lastError = 'Could not reach the AI provider.'
  for (const model of models) {
    for (const key of keys) {
      try {
        const result = await askModel(baseUrl, model, key, title, description)
        return json({ ...result, source: 'live', model }, 200, cors)
      } catch (err) {
        lastError =
          err instanceof Error && err.name === 'TimeoutError' ? 'The AI provider timed out.' : err instanceof Error ? err.message : lastError
      }
    }
  }
  const message = `${lastError} Tried ${keys.length} key(s) × ${models.length} model(s).`
  return json({ error: 'upstream', message }, 200, cors)
}
