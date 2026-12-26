import { ShieldCheck, FileSignature, Layers, Upload, KeyRound, Ban } from 'lucide-react'
import type { ActivityEntry, ActivityKind } from '../data/activity'
import './ActivityRow.css'

const kindIcon: Record<ActivityKind, typeof ShieldCheck> = {
  consent: FileSignature,
  sensitivity: Layers,
  takedown: Ban,
  security: ShieldCheck,
  upload: Upload,
  access: KeyRound,
}

function relative(iso: string) {
  const diff = Date.now() - new Date(iso).getTime()
  const min = Math.round(diff / 60000)
  if (min < 1) return 'just now'
  if (min < 60) return `${min} min ago`
  const h = Math.round(min / 60)
  if (h < 24) return `${h} h ago`
  const d = Math.round(h / 24)
  if (d < 30) return `${d} d ago`
  return new Date(iso).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })
}

export function ActivityRow({ entry }: { entry: ActivityEntry }) {
  const Icon = kindIcon[entry.kind]
  return (
    <li className="activity-row">
      <span className="activity-icon" data-kind={entry.kind}>
        <Icon aria-hidden />
      </span>
      <div className="activity-body">
        <p>{entry.text}</p>
        <small>
          {entry.actor} · <time dateTime={entry.at}>{relative(entry.at)}</time>
          {entry.id.startsWith('m') && <span className="activity-sample"> · sample</span>}
        </small>
      </div>
    </li>
  )
}
