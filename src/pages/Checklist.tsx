import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router'
import { Check, ChevronDown, RotateCcw, FileDown } from 'lucide-react'
import { pillars, totalItems, type Pillar } from '../data/guidelines'
import { useAppState } from '../lib/app-state'
import { ClayIcon } from '../components/ClayIcon'
import { ScoreRing } from '../components/ScoreRing'
import './Checklist.css'

function verdict(score: number) {
  if (score === 100) return 'Every check done. Your archive follows all eight guidelines.'
  if (score >= 75) return 'Strong. A few gaps left before you can call it safe.'
  if (score >= 40) return 'Halfway. Focus on consent and sensitivity first.'
  if (score > 0) return 'A start. Work through one section at a time.'
  return 'Tick what your archive already does. Be honest: this is for you.'
}

function Section({ pillar }: { pillar: Pillar }) {
  const { checked, toggleItem, pillarProgress, logActivity } = useAppState()
  const [openWhy, setOpenWhy] = useState<string | null>(null)
  const { done, total } = pillarProgress(pillar.id)

  const onToggle = (id: string) => {
    const willCheck = !checked[id]
    toggleItem(id)
    if (willCheck && done + 1 === total) logActivity('security', `Checklist section “${pillar.name}” completed`)
  }

  return (
    <section id={pillar.id} className="cl-section" aria-labelledby={`${pillar.id}-title`}>
      <header className={`cl-head tone tone-${pillar.tone}`}>
        <ClayIcon name={pillar.icon} size={84} className="cl-head-icon" />
        <div>
          <h2 id={`${pillar.id}-title`}>{pillar.name}</h2>
          <p>{pillar.summary}</p>
        </div>
        <div className="cl-head-progress">
          <span className="tabular">
            {done}/{total}
          </span>
          <div className="bar" aria-hidden>
            <span style={{ transform: `scaleX(${done / total})` }} />
          </div>
        </div>
      </header>
      <ul className="cl-items">
        {pillar.items.map((item) => {
          const isChecked = Boolean(checked[item.id])
          const whyOpen = openWhy === item.id
          return (
            <li key={item.id} className="cl-item" data-checked={isChecked}>
              <label className="cl-check">
                <input type="checkbox" checked={isChecked} onChange={() => onToggle(item.id)} />
                <span className="cl-box" aria-hidden>
                  <Check />
                </span>
                <span className="cl-text">{item.text}</span>
              </label>
              <button
                className="cl-why-btn"
                aria-expanded={whyOpen}
                aria-controls={`${item.id}-why`}
                onClick={() => setOpenWhy(whyOpen ? null : item.id)}
              >
                Why
                <ChevronDown aria-hidden />
              </button>
              <div id={`${item.id}-why`} className="cl-why" hidden={!whyOpen}>
                {item.why}
              </div>
            </li>
          )
        })}
      </ul>
    </section>
  )
}

export default function Checklist() {
  const { score, checkedCount, resetChecklist, pillarProgress } = useAppState()
  const [confirmReset, setConfirmReset] = useState(false)
  const location = useLocation()

  useEffect(() => {
    if (!location.hash) return
    const el = document.getElementById(location.hash.slice(1))
    if (el) setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'start' }), 350)
  }, [location.hash])

  return (
    <div className="page">
      <div className="page-head">
        <div>
          <h1 className="page-title">Safety checklist</h1>
          <p className="page-lede">
            {totalItems} checks across eight guidelines. Your ticks are saved in this browser and flow into the dashboard
            and the one-page infographic.
          </p>
        </div>
      </div>

      <div className="cl-layout">
        <aside className="cl-aside clay" aria-label="Progress">
          <ScoreRing value={score} size={150} stroke={16} track="var(--surface-2)" colors={['#8f74e0', '#ff7cca']} />
          <p className="cl-verdict">{verdict(score)}</p>
          <p className="cl-count tabular">
            {checkedCount} / {totalItems} done
          </p>
          <ol className="cl-toc">
            {pillars.map((p) => {
              const { done, total } = pillarProgress(p.id)
              return (
                <li key={p.id}>
                  <a href={`#${p.id}`} data-tone={p.tone}>
                    <span className="cl-toc-dot" data-complete={done === total} />
                    <span className="cl-toc-name">{p.name}</span>
                    <span className="tabular">
                      {done}/{total}
                    </span>
                  </a>
                </li>
              )
            })}
          </ol>
          <div className="cl-aside-actions">
            <Link to="/app/infographic" className="btn btn-primary btn-sm">
              <FileDown aria-hidden /> Export one-pager
            </Link>
            {confirmReset ? (
              <div className="cl-confirm" role="group" aria-label="Confirm reset">
                <span>Clear all ticks?</span>
                <button
                  className="btn btn-ink btn-sm"
                  onClick={() => {
                    resetChecklist()
                    setConfirmReset(false)
                  }}
                >
                  Clear
                </button>
                <button className="btn btn-ghost btn-sm" onClick={() => setConfirmReset(false)}>
                  Keep
                </button>
              </div>
            ) : (
              <button className="btn btn-ghost btn-sm" onClick={() => setConfirmReset(true)} disabled={checkedCount === 0}>
                <RotateCcw aria-hidden /> Reset
              </button>
            )}
          </div>
        </aside>

        <div className="cl-sections">
          {pillars.map((p) => (
            <Section key={p.id} pillar={p} />
          ))}
        </div>
      </div>
    </div>
  )
}
