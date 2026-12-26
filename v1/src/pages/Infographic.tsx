import { useRef, useState } from 'react'
import { FileDown, ImageDown, Printer } from 'lucide-react'
import { pillars, totalItems } from '../data/guidelines'
import { briefs } from '../data/infographic'
import { useAppState } from '../lib/app-state'
import { downloadA4Pdf, downloadPng, printNode, isNativeApp } from '../lib/export'
import { useFitScale } from '../hooks/useFitScale'
import { ClayIcon } from '../components/ClayIcon'
import { Logo } from '../components/Logo'
import './Infographic.css'

type Mode = 'progress' | 'blank'

export default function Infographic() {
  const { checked, score, checkedCount, logActivity } = useAppState()
  const [mode, setMode] = useState<Mode>(() => (checkedCount > 0 ? 'progress' : 'blank'))
  const [busy, setBusy] = useState<'pdf' | 'png' | null>(null)
  const [error, setError] = useState('')
  const sheetRef = useRef<HTMLDivElement>(null)
  const { wrapRef, scale, height } = useFitScale(sheetRef, 794)
  const showProgress = mode === 'progress'

  const exportAs = async (kind: 'pdf' | 'png') => {
    if (!sheetRef.current) return
    setBusy(kind)
    setError('')
    const name = `virasat-shield-checklist${showProgress ? '-progress' : ''}`
    try {
      if (kind === 'pdf') await downloadA4Pdf(sheetRef.current, `${name}.pdf`)
      else await downloadPng(sheetRef.current, `${name}.png`)
      logActivity('upload', `One-page infographic exported as ${kind.toUpperCase()}${showProgress ? ' with progress' : ''}`)
    } catch {
      setError('The export failed in this browser. Try again, or use Print and choose “Save as PDF”.')
    } finally {
      setBusy(null)
    }
  }

  const year = new Date().getFullYear()

  return (
    <div className="page">
      <div className="page-head">
        <div>
          <h1 className="page-title">One-page infographic</h1>
          <p className="page-lede">
            All eight guidelines and {totalItems} checks on a single A4 sheet. Pin it on the archive room wall, or hand it in.
          </p>
        </div>
      </div>

      <div className="info-controls clay">
        <div className="segmented" role="group" aria-label="Sheet version">
          <button aria-pressed={mode === 'blank'} onClick={() => setMode('blank')}>
            Blank checklist
          </button>
          <button aria-pressed={mode === 'progress'} onClick={() => setMode('progress')}>
            With my ticks ({checkedCount})
          </button>
        </div>
        <div className="info-buttons">
          <button className="btn btn-primary" onClick={() => exportAs('pdf')} disabled={busy !== null}>
            {busy === 'pdf' ? <span className="spinner" aria-hidden /> : <FileDown aria-hidden />} Download PDF
          </button>
          <button className="btn" onClick={() => exportAs('png')} disabled={busy !== null}>
            {busy === 'png' ? <span className="spinner" aria-hidden /> : <ImageDown aria-hidden />} Download PNG
          </button>
          {!isNativeApp && (
            <button className="btn btn-ghost" onClick={() => sheetRef.current && printNode(sheetRef.current)}>
              <Printer aria-hidden /> Print
            </button>
          )}
        </div>
        {error && (
          <p className="form-error" role="alert">
            {error}
          </p>
        )}
      </div>

      <div className="info-wrap" ref={wrapRef} style={{ height }}>
        <article className="sheet" ref={sheetRef} style={{ transform: `scale(${scale})` }} aria-label="One-page safety checklist">
          <header className="sheet-head">
            <div className="sheet-title">
              <Logo />
              <h2>
                Keeping community heritage
                <br />
                safe online
              </h2>
              <p>Digital-safety checklist for archives of songs, stories, rituals and traditional knowledge.</p>
            </div>
            <div className="sheet-head-side">
              {showProgress ? (
                <div className="sheet-score">
                  <strong>{score}%</strong>
                  <span>
                    {checkedCount} of {totalItems}
                    <br />
                    checks done
                  </span>
                </div>
              ) : (
                <ClayIcon name="shield" size={118} />
              )}
              <ul className="sheet-levels">
                <li data-level="public">
                  <b>Public</b> anyone may see
                </li>
                <li data-level="community">
                  <b>Community</b> members only
                </li>
                <li data-level="sacred">
                  <b>Sacred</b> never public
                </li>
              </ul>
            </div>
          </header>

          <div className="sheet-grid">
            {pillars.map((p) => {
              const done = p.items.filter((i) => checked[i.id]).length
              return (
                <section key={p.id} className={`sheet-block sb-${p.tone}`}>
                  <div className="sb-head">
                    <ClayIcon name={p.icon} size={46} />
                    <h3>{p.name}</h3>
                    {showProgress && (
                      <span className="sb-count">
                        {done}/{p.items.length}
                      </span>
                    )}
                  </div>
                  <ul>
                    {p.items.map((item) => {
                      const on = showProgress && Boolean(checked[item.id])
                      return (
                        <li key={item.id} data-on={on}>
                          <span className="sb-box">
                            {on && (
                              <svg viewBox="0 0 16 16" aria-hidden>
                                <path
                                  d="M3.5 8.5l3 3 6-7"
                                  fill="none"
                                  stroke="currentColor"
                                  strokeWidth="2.6"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                />
                              </svg>
                            )}
                          </span>
                          {briefs[item.id]}
                        </li>
                      )
                    })}
                  </ul>
                </section>
              )
            })}
          </div>

          <section className="sheet-incident">
            <h3>If something leaks</h3>
            <ol>
              <li>
                <b>Now</b>Save evidence, file takedown
              </li>
              <li>
                <b>24 h</b>Reply to the community
              </li>
              <li>
                <b>72 h</b>Restrict, reset passwords
              </li>
              <li>
                <b>30 days</b>Delete from all backups
              </li>
            </ol>
          </section>

          <footer className="sheet-foot">
            <p>
              Based on: CARE Principles for Indigenous Data Governance · India’s DPDP Act 2023 · TKDL · Mukurtu CMS · Local
              Contexts TK Labels
            </p>
            <p>Chandan Kumar · B.Tech CSE, Manav Rachna University · {year}</p>
          </footer>
        </article>
      </div>
    </div>
  )
}
