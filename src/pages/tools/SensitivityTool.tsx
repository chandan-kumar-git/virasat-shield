import { useRef, useState, type FormEvent } from 'react'
import { AnimatePresence, m } from 'motion/react'
import { Sparkles, Info, CircleAlert, ListChecks, RotateCcw, Type } from 'lucide-react'
import { classifyItem, type ClassifyResult } from '../../lib/classify'
import { useAppState } from '../../lib/app-state'
import { ToolHeader } from '../../components/ToolHeader'
import { ClayIcon } from '../../components/ClayIcon'
import { levelLabels } from '../../components/LevelBadge'
import './SensitivityTool.css'

const examples = [
  {
    title: 'Harvest ritual chant',
    description: 'Recording of the harvest ritual chant performed only by village elders at the sacred grove before sowing.',
  },
  {
    title: 'Grandmother’s fever remedy',
    description: 'Video of my grandmother explaining how she prepares a fever remedy from chirata bark, with dosage, filmed at her house.',
  },
  {
    title: 'Sarhul procession photos',
    description: 'Photos of the public Sarhul street procession in Ranchi taken from the roadside during the festival.',
  },
]

const levelIcon = { public: 'check', community: 'user', sacred: 'lock' } as const

export default function SensitivityTool() {
  const { logActivity } = useAppState()
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [status, setStatus] = useState<'idle' | 'loading' | 'done'>('idle')
  const [result, setResult] = useState<ClassifyResult | null>(null)
  const [formError, setFormError] = useState('')
  const abortRef = useRef<AbortController | null>(null)

  const run = async (e: FormEvent) => {
    e.preventDefault()
    if (!title.trim() && !description.trim()) {
      setFormError('Add a title or a description so there is something to check.')
      return
    }
    abortRef.current?.abort()
    const controller = new AbortController()
    abortRef.current = controller
    setStatus('loading')
    setFormError('')
    try {
      const r = await classifyItem(title.trim(), description.trim(), controller.signal)
      setResult(r)
      setStatus('done')
      logActivity('sensitivity', `AI check: “${title.trim() || description.trim().slice(0, 40)}” rated ${levelLabels[r.level]}`)
    } catch {
      // Aborted by a newer request.
    }
  }

  const reset = () => {
    abortRef.current?.abort()
    setTitle('')
    setDescription('')
    setResult(null)
    setStatus('idle')
  }

  return (
    <div className="page">
      <ToolHeader
        title="AI Sensitivity Checker"
        icon="sparkle"
        badge="Uses AI · Groq"
        lede="Describe an item before you upload it. The AI suggests a sensitivity level, explains why, and lists what to do. The final call always belongs to the community."
      />

      <div className="tool-grid">
        <form className="clay clay-pad sens-form" onSubmit={run} noValidate>
          <div className="field">
            <label className="field-label" htmlFor="sens-title">
              Item title
            </label>
            <div className="icon-field">
              <span className="icon-bubble">
                <Type />
              </span>
              <input
                id="sens-title"
                className="input"
                placeholder="e.g. Harvest ritual chant"
                value={title}
                maxLength={200}
                onChange={(e) => setTitle(e.target.value)}
              />
            </div>
          </div>
          <div className="field">
            <label className="field-label" htmlFor="sens-desc">
              Description
            </label>
            <textarea
              id="sens-desc"
              className="textarea"
              placeholder="What is it, who is in it, who performs or owns it, where was it recorded?"
              value={description}
              maxLength={2000}
              rows={5}
              onChange={(e) => setDescription(e.target.value)}
            />
            <span className="field-hint tabular">{description.length} / 2000</span>
          </div>

          <div className="sens-examples">
            <span className="field-label">Try an example</span>
            <div className="sens-example-row">
              {examples.map((ex) => (
                <button
                  type="button"
                  key={ex.title}
                  className="chip sens-example"
                  onClick={() => {
                    setTitle(ex.title)
                    setDescription(ex.description)
                    setFormError('')
                  }}
                >
                  {ex.title}
                </button>
              ))}
            </div>
          </div>

          {formError && (
            <p className="form-error" role="alert">
              {formError}
            </p>
          )}

          <div className="sens-actions">
            <button className="btn btn-primary" type="submit" disabled={status === 'loading'}>
              {status === 'loading' ? <span className="spinner" aria-hidden /> : <Sparkles aria-hidden />}
              {status === 'loading' ? 'Checking…' : 'Check sensitivity'}
            </button>
            {(result || title || description) && (
              <button type="button" className="btn btn-ghost" onClick={reset}>
                <RotateCcw aria-hidden /> Clear
              </button>
            )}
          </div>
          <p className="field-hint">
            Only the title and description are sent to the AI, through this app’s own server. Don’t paste names, phone
            numbers or the sacred content itself.
          </p>
        </form>

        <div className="sens-result-wrap" aria-live="polite">
          <AnimatePresence mode="wait">
            {status === 'idle' && (
              <m.div key="empty" className="clay empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <ClayIcon name="traffic" size={110} />
                <h2 className="section-title" style={{ margin: 0 }}>
                  No item checked yet
                </h2>
                <p>Describe an item on the left, or pick an example, and the result appears here.</p>
              </m.div>
            )}
            {status === 'loading' && (
              <m.div key="loading" className="clay sens-loading" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <div className="sens-skel big" />
                <div className="sens-skel" />
                <div className="sens-skel" />
                <div className="sens-skel short" />
                <p>Reading the description against cultural-protocol rules…</p>
              </m.div>
            )}
            {status === 'done' && result && (
              <m.article
                key={`${result.level}-${result.confidence}`}
                className={`sens-card level-card-${result.level}`}
                initial={{ opacity: 0, y: 16, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              >
                <header className="sens-card-head">
                  <ClayIcon name={levelIcon[result.level]} size={96} />
                  <div>
                    <h2>{levelLabels[result.level]}</h2>
                    <div className="sens-conf">
                      <div className="bar" aria-hidden>
                        <span style={{ transform: `scaleX(${result.confidence})` }} />
                      </div>
                      <span className="tabular">Suggested level · {Math.round(result.confidence * 100)}% confident</span>
                    </div>
                  </div>
                </header>
                {result.source === 'demo' && (
                  <p className="notice">
                    <Info aria-hidden />
                    <span>
                      <strong>Demo response.</strong> {result.fallbackReason}{' '}
                      {result.fallbackReason?.startsWith('No AI key') ? (
                        <>
                          Add <code>LLM_API_KEYS</code> to <code>.env</code> for live AI answers.
                        </>
                      ) : (
                        'Check your internet connection and try again for a live AI answer.'
                      )}
                    </span>
                  </p>
                )}
                <section>
                  <h3>
                    <CircleAlert aria-hidden /> Why
                  </h3>
                  <ul>
                    {result.reasons.map((r) => (
                      <li key={r}>{r}</li>
                    ))}
                  </ul>
                </section>
                <section>
                  <h3>
                    <ListChecks aria-hidden /> Before you publish
                  </h3>
                  <ol>
                    {result.recommendations.map((r) => (
                      <li key={r}>{r}</li>
                    ))}
                  </ol>
                </section>
                <footer className="sens-foot">
                  {result.source === 'live' ? `Live answer from ${result.model}` : 'Rule-based demo answer'} · An AI suggestion,
                  not a decision. Confirm with elders or the cultural committee.
                </footer>
              </m.article>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  )
}
