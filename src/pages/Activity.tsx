import { useState } from 'react'
import { mockActivity, type ActivityKind } from '../data/activity'
import { useAppState } from '../lib/app-state'
import { ActivityRow } from '../components/ActivityRow'
import { RoleGate } from '../components/RoleGate'
import { ClayIcon } from '../components/ClayIcon'
import './Activity.css'

const filters: { id: ActivityKind | 'all'; label: string }[] = [
  { id: 'all', label: 'Everything' },
  { id: 'consent', label: 'Consent' },
  { id: 'sensitivity', label: 'Sensitivity' },
  { id: 'takedown', label: 'Takedowns' },
  { id: 'security', label: 'Security' },
  { id: 'upload', label: 'Uploads' },
  { id: 'access', label: 'Access' },
]

function ActivityBody() {
  const { activity } = useAppState()
  const [kind, setKind] = useState<ActivityKind | 'all'>('all')
  const all = [...activity, ...mockActivity]
  const shown = kind === 'all' ? all : all.filter((e) => e.kind === kind)

  return (
    <div className="act-layout">
      <div className="clay act-panel">
        <div className="segmented act-filters" role="group" aria-label="Filter activity">
          {filters.map((f) => (
            <button key={f.id} aria-pressed={kind === f.id} onClick={() => setKind(f.id)}>
              {f.label}
            </button>
          ))}
        </div>
        {shown.length ? (
          <ul className="activity-list">
            {shown.map((e) => (
              <ActivityRow key={e.id} entry={e} />
            ))}
          </ul>
        ) : (
          <div className="empty">
            <ClayIcon name="folder" size={90} />
            <p>No {filters.find((f) => f.id === kind)?.label.toLowerCase()} events yet.</p>
          </div>
        )}
      </div>
      <aside className="act-aside">
        <div className="tone tone-butter act-note">
          <h2>Why keep a log</h2>
          <p>
            When a family asks “who uploaded this, and did grandmother agree?”, the log answers in seconds. It is also
            the first place to look after a leak.
          </p>
        </div>
        <div className="tone tone-peri act-note">
          <h2>{activity.length} of your own actions</h2>
          <p>
            Everything you do in this app (checks, scans, exports, role switches) is added here. Entries marked “sample”
            are demo data.
          </p>
        </div>
      </aside>
    </div>
  )
}

export default function Activity() {
  return (
    <div className="page">
      <div className="page-head">
        <div>
          <h1 className="page-title">Activity log</h1>
          <p className="page-lede">A record of consent, sensitivity changes, takedowns and security events.</p>
        </div>
      </div>
      <RoleGate allow={['admin', 'contributor']} what="The audit log">
        <ActivityBody />
      </RoleGate>
    </div>
  )
}
