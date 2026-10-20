import { Link } from 'react-router'
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react'
import { pillars } from '../data/guidelines'
import { mockActivity } from '../data/activity'
import { useAppState } from '../lib/app-state'
import { ClayIcon } from '../components/ClayIcon'
import { ScoreRing } from '../components/ScoreRing'
import { ActivityRow } from '../components/ActivityRow'
import './Dashboard.css'

function ScanTeaser() {
  return (
    <Link to="/app/scan" className="scan-teaser tone tone-lav">
      <ClayIcon name="search" size={88} />
      <div>
        <strong>Scan my archive</strong>
        <span>HTTPS, 2FA, backups, plugins and AI-scraper rules in one pass.</span>
      </div>
      <ArrowUpRight className="plan-arrow" aria-hidden />
    </Link>
  )
}

export default function Dashboard() {
  const { score, checkedCount, checked, toggleItem, pillarProgress, activity, role } = useAppState()
  const total = pillars.reduce((n, p) => n + p.items.length, 0)

  const nextPillar = pillars.find((p) => p.items.some((i) => !checked[i.id]))
  const nextItem = nextPillar?.items.find((i) => !checked[i.id])
  const recent = [...activity, ...mockActivity].slice(0, 5)

  return (
    <div className="page dash">
      <h1 className="sr-only">Dashboard</h1>

      <section className="focus-card" aria-labelledby="focus-title">
        <div className="focus-copy">
          <h2 id="focus-title">{nextItem ? 'Next safety step' : 'Archive fully checked'}</h2>
          {nextItem && nextPillar ? (
            <>
              <p className="focus-item">{nextItem.text}</p>
              <p className="focus-pillar">From {nextPillar.name}</p>
              <div className="focus-actions">
                <button className="btn btn-ink" onClick={() => toggleItem(nextItem.id)}>
                  <Check aria-hidden /> Mark as done
                </button>
                <Link to={`/app/checklist#${nextPillar.id}`} className="btn btn-sm focus-why">
                  Why it matters
                </Link>
              </div>
            </>
          ) : (
            <>
              <p className="focus-item">All {total} checks are ticked. Export the one-page infographic for your records.</p>
              <div className="focus-actions">
                <Link to="/app/infographic" className="btn btn-ink">
                  Export infographic <ArrowRight aria-hidden />
                </Link>
              </div>
            </>
          )}
        </div>
        <ClayIcon name="flower" size={190} className="focus-flower" />
      </section>

      <nav className="pillar-strip" aria-label="Guideline sections">
        {pillars.map((p) => {
          const { done, total: t } = pillarProgress(p.id)
          const complete = done === t
          return (
            <Link key={p.id} to={`/app/checklist#${p.id}`} className="strip-pill" data-complete={complete}>
              <span className="strip-icon">
                <ClayIcon name={p.icon} size={30} />
                {complete && (
                  <span className="strip-done">
                    <Check aria-hidden />
                  </span>
                )}
              </span>
              <span className="strip-name">{p.short}</span>
              <span className="strip-count tabular">
                {done}/{t}
              </span>
            </Link>
          )
        })}
      </nav>

      <div className="dash-grid">
        <div className="dash-col">
          <section className="score-card clay" aria-labelledby="score-title">
            <h2 id="score-title" className="section-title">
              Safety score
            </h2>
            <ScoreRing value={score} size={170} track="var(--surface-2)" colors={['#8f74e0', '#ff7cca']} />
            <p className="score-meta tabular">
              {checkedCount} of {total} checks done
            </p>
            <Link to="/app/checklist" className="btn btn-primary btn-sm">
              Continue checklist <ArrowRight aria-hidden />
            </Link>
          </section>
          <ScanTeaser />
        </div>

        <div className="dash-col">
          <section className="plan" aria-labelledby="plan-title">
            <h2 id="plan-title" className="section-title">
              Your toolkit
            </h2>
            <div className="plan-grid">
              <Link to="/app/tools/sensitivity" className="plan-card tone tone-orange plan-tall">
                <strong>Sensitivity checker</strong>
                <span className="plan-desc">Describe an item, get Public, Community or Sacred with reasons.</span>
                <ClayIcon name="sparkle" size={110} className="plan-art" />
                <ArrowUpRight className="plan-arrow" aria-hidden />
              </Link>
              <Link to="/app/tools/metadata" className="plan-card tone tone-peri">
                <strong>Photo GPS scanner</strong>
                <ClayIcon name="camera" size={80} className="plan-art" />
                <ArrowUpRight className="plan-arrow" aria-hidden />
              </Link>
              <div className="plan-mini tone tone-pink">
                <Link to="/app/tools/password" aria-label="Password checker">
                  <ClayIcon name="key" size={44} />
                </Link>
                <Link to="/app/tools/consent" aria-label="Consent form generator">
                  <ClayIcon name="doc" size={44} />
                </Link>
                <Link to="/app/tools" className="plan-more" aria-label="All tools">
                  +2
                </Link>
              </div>
              <Link to="/app/infographic" className="plan-card tone tone-mint plan-wide">
                <strong>One-page A4 infographic</strong>
                <span className="plan-desc">Download as PDF or PNG, with or without your ticks.</span>
                <ClayIcon name="chart" size={86} className="plan-art" />
                <ArrowUpRight className="plan-arrow" aria-hidden />
              </Link>
            </div>
          </section>

          <section className="recent clay" aria-labelledby="recent-title">
            <div className="recent-head">
              <h2 id="recent-title" className="section-title">
                Recent activity
              </h2>
              {role !== 'viewer' && (
                <Link to="/app/activity" className="btn btn-ghost btn-sm">
                  Full log
                </Link>
              )}
            </div>
            <ul className="activity-list">
              {recent.map((e) => (
                <ActivityRow key={e.id} entry={e} />
              ))}
            </ul>
          </section>
        </div>
      </div>
    </div>
  )
}
