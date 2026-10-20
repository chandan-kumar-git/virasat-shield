import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { ArrowLeft } from 'lucide-react'
import { ClayIcon, type ClayIconName } from './ClayIcon'

export function ToolHeader({ title, lede, icon, badge }: { title: string; lede: ReactNode; icon: ClayIconName; badge: string }) {
  return (
    <div className="page-head tool-head">
      <div>
        <Link to="/app/tools" className="back-link">
          <ArrowLeft aria-hidden /> All tools
        </Link>
        <h1 className="page-title">{title}</h1>
        <p className="page-lede">{lede}</p>
        <span className="chip" style={{ marginTop: 14 }}>
          {badge}
        </span>
      </div>
      <ClayIcon name={icon} size={120} className="tool-head-icon" />
    </div>
  )
}
