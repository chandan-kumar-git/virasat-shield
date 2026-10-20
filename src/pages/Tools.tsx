import { Link } from 'react-router'
import { ArrowUpRight } from 'lucide-react'
import { ClayIcon, type ClayIconName } from '../components/ClayIcon'
import './Tools.css'

const tools: { to: string; name: string; text: string; badge: string; icon: ClayIconName; tone: string }[] = [
  {
    to: '/app/tools/sensitivity',
    name: 'AI Sensitivity Checker',
    text: 'Describe an archive item. The AI says whether it is Public, Community-only or Sacred, explains why, and lists what to do before publishing.',
    badge: 'Uses AI',
    icon: 'sparkle',
    tone: 'orange',
  },
  {
    to: '/app/tools/metadata',
    name: 'Photo Metadata Scanner',
    text: 'See the GPS location, camera and time hidden inside a photo, then download a clean copy with all of it removed.',
    badge: 'Runs on your device',
    icon: 'camera',
    tone: 'peri',
  },
  {
    to: '/app/tools/consent',
    name: 'Consent Form Generator',
    text: 'Fill in who, what and how it may be used. Get a printable consent form with a removal-rights clause.',
    badge: 'Print or PDF',
    icon: 'doc',
    tone: 'pink',
  },
  {
    to: '/app/tools/password',
    name: 'Admin Password Checker',
    text: 'Test how long an admin password would survive an attack, with advice to make it stronger.',
    badge: 'Nothing is sent',
    icon: 'key',
    tone: 'mint',
  },
]

export default function Tools() {
  return (
    <div className="page">
      <div className="page-head">
        <div>
          <h1 className="page-title">Tools</h1>
          <p className="page-lede">
            Four working tools for the checks that are hard to do by eye. Everything except the AI checker stays on this
            device.
          </p>
        </div>
      </div>
      <div className="tools-grid">
        {tools.map((t, i) => (
          <Link key={t.to} to={t.to} className={`tool-card tone tone-${t.tone}`} data-big={i === 0}>
            <span className="chip chip-on-tone">{t.badge}</span>
            <ClayIcon name={t.icon} size={i === 0 ? 230 : 104} className="tool-art" />
            <div className="tool-copy">
              <h2>{t.name}</h2>
              <p>{t.text}</p>
            </div>
            <ArrowUpRight className="tool-arrow" aria-hidden />
          </Link>
        ))}
      </div>
    </div>
  )
}
