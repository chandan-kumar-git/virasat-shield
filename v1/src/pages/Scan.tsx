import { useEffect, useRef, useState } from 'react'
import { m } from 'motion/react'
import { CircleCheck, TriangleAlert, CircleX, Globe, RotateCcw, Wrench, Info } from 'lucide-react'
import { scanChecks, scanTarget, type ScanStatus } from '../data/scan'
import { useAppState } from '../lib/app-state'
import { RoleGate } from '../components/RoleGate'
import { ClayIcon } from '../components/ClayIcon'
import './Scan.css'

const STEP_MS = 900

const statusMeta: Record<ScanStatus, { icon: typeof CircleCheck; label: string }> = {
  pass: { icon: CircleCheck, label: 'Passed' },
  warn: { icon: TriangleAlert, label: 'Needs attention' },
  fail: { icon: CircleX, label: 'Failed' },
}

function ScanBody() {
  const { logActivity } = useAppState()
  const [phase, setPhase] = useState<'idle' | 'running' | 'done'>('idle')
  const [step, setStep] = useState(0)
  const timer = useRef<number | undefined>(undefined)

  useEffect(() => () => window.clearInterval(timer.current), [])

  useEffect(() => {
    if (phase !== 'running' || step < scanChecks.length) return
    window.clearInterval(timer.current)
    logActivity('security', `Security scan of ${scanTarget}: 3 passed, 2 warnings, 1 failure`)
    const t = window.setTimeout(() => setPhase('done'), 400)
    return () => window.clearTimeout(t)
  }, [phase, step, logActivity])

  const start = () => {
    setPhase('running')
    setStep(0)
    window.clearInterval(timer.current)
    timer.current = window.setInterval(() => setStep((s) => s + 1), STEP_MS)
  }

  const counts = scanChecks.reduce(
    (acc, c) => ({ ...acc, [c.status]: acc[c.status] + 1 }),
    { pass: 0, warn: 0, fail: 0 } as Record<ScanStatus, number>,
  )
  const progress = phase === 'done' ? 100 : Math.round((step / scanChecks.length) * 100)

  return (
    <>
      <div className="scan-hero tone tone-lav">
        <div className="scan-radar" data-running={phase === 'running'} aria-hidden>
          <span className="sweep" />
          <ClayIcon name="shield" size={96} />
        </div>
        <div className="scan-hero-copy">
          <p className="scan-target">
            <Globe aria-hidden /> {scanTarget}
          </p>
          <h2>
            {phase === 'idle' && 'Ready to scan'}
            {phase === 'running' && `Scanning… ${progress}%`}
            {phase === 'done' && (counts.fail ? 'Fix 1 problem today' : 'All clear')}
          </h2>
          {phase === 'running' && (
            <p className="scan-probe" aria-live="polite">
              {scanChecks[Math.min(step, scanChecks.length - 1)].probe}…
            </p>
          )}
          {phase === 'done' && (
            <div className="scan-counts">
              <span data-s="pass">{counts.pass} passed</span>
              <span data-s="warn">{counts.warn} warnings</span>
              <span data-s="fail">{counts.fail} failed</span>
            </div>
          )}
          <div className="bar scan-bar" aria-hidden>
            <span style={{ transform: `scaleX(${progress / 100})` }} />
          </div>
          <div className="scan-actions">
            {phase !== 'running' && (
              <button className="btn btn-ink" onClick={start}>
                {phase === 'done' ? <RotateCcw aria-hidden /> : null}
                {phase === 'done' ? 'Scan again' : 'Scan my archive'}
              </button>
            )}
          </div>
        </div>
      </div>

      <p className="notice scan-notice">
        <Info aria-hidden />
        <span>Simulated scan. The site and results are sample data that show what a real check covers.</span>
      </p>

      {phase !== 'idle' && (
        <ul className="scan-list">
          {scanChecks.map((c, i) => {
            const state = phase === 'done' || i < step ? c.status : i === step ? 'checking' : 'queued'
            const Meta = state in statusMeta ? statusMeta[state as ScanStatus] : null
            return (
              <m.li
                key={c.id}
                className="scan-row clay"
                data-state={state}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: state === 'queued' ? 0.5 : 1, y: 0 }}
                transition={{ duration: 0.3, delay: phase === 'running' ? 0 : i * 0.04 }}
              >
                <span className="scan-status">
                  {Meta ? <Meta.icon aria-hidden /> : state === 'checking' ? <span className="spinner" aria-hidden /> : <span className="scan-dot" />}
                </span>
                <div className="scan-row-body">
                  <div className="scan-row-head">
                    <h3>{c.label}</h3>
                    <span className="scan-tag">{Meta ? Meta.label : state === 'checking' ? 'Checking' : 'Queued'}</span>
                  </div>
                  {Meta && (
                    <>
                      <p>{c.finding}</p>
                      {c.status !== 'pass' && (
                        <p className="scan-fix">
                          <Wrench aria-hidden /> {c.fix}
                        </p>
                      )}
                    </>
                  )}
                </div>
              </m.li>
            )
          })}
        </ul>
      )}
    </>
  )
}

export default function Scan() {
  return (
    <div className="page">
      <div className="page-head">
        <div>
          <h1 className="page-title">Security scan</h1>
          <p className="page-lede">
            One pass over the platform basics from the checklist: HTTPS, two-factor login, backups, outdated plugins,
            AI-scraper rules and exposed restricted items.
          </p>
        </div>
      </div>
      <RoleGate allow={['admin']} what="Running a security scan">
        <ScanBody />
      </RoleGate>
    </div>
  )
}
