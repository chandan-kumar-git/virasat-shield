import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, m } from 'motion/react'
import { Lock, X, Clock, FileCheck2, FileClock, FileX2, Scale, Users, Info } from 'lucide-react'
import { libraryItems, type ArchiveItem, type ItemType, type Sensitivity } from '../data/library'
import { useAppState, roleLabels, type Role } from '../lib/app-state'
import { Cover } from '../components/Cover'
import { LevelBadge, levelLabels } from '../components/LevelBadge'
import './Library.css'

const types: (ItemType | 'All')[] = ['All', 'Song', 'Story', 'Oral history', 'Medicine', 'Photo', 'Ritual']

type Access = 'open' | 'locked' | 'hidden'

function accessFor(role: Role, level: Sensitivity): Access {
  if (role === 'admin') return 'open'
  if (role === 'contributor') return level === 'sacred' ? 'locked' : 'open'
  if (level === 'sacred') return 'hidden'
  return level === 'community' ? 'locked' : 'open'
}

const consentInfo = {
  recorded: { icon: FileCheck2, label: 'Consent recorded' },
  pending: { icon: FileClock, label: 'Consent pending' },
  withdrawn: { icon: FileX2, label: 'Consent withdrawn' },
}

function Detail({ item, onClose }: { item: ArchiveItem; onClose: () => void }) {
  const C = consentInfo[item.consent]
  const ref = useRef<HTMLElement>(null)
  useEffect(() => {
    ref.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
    ref.current?.focus({ preventScroll: true })
  }, [item.id])
  return (
    <m.section
      ref={ref}
      tabIndex={-1}
      className="lib-detail"
      aria-label={`Details: ${item.title}`}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 8 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="lib-detail-art" data-withdrawn={item.consent === 'withdrawn'}>
        <Cover item={item} />
        <div className="lib-detail-title">
          <h2>{item.title}</h2>
          <p>
            by {item.contributor} · {item.community}
          </p>
        </div>
      </div>
      <div className="lib-detail-body">
        <button className="lib-close" onClick={onClose} aria-label="Close details">
          <X aria-hidden />
        </button>
        <div className="lib-tags">
          <LevelBadge level={item.sensitivity} />
          <span className="lib-pill">{item.type}</span>
          {item.tkLabels.map((t) => (
            <span key={t} className="lib-pill lib-tk">
              {t}
            </span>
          ))}
        </div>
        <ul className="lib-stats">
          <li>
            <C.icon aria-hidden /> {C.label}
          </li>
          <li>
            <Scale aria-hidden /> {item.license}
          </li>
          <li>
            <Clock aria-hidden />
            {item.duration ? `${item.duration} · ` : ''}
            {new Date(item.recorded).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
          </li>
        </ul>
        <p className="lib-summary">{item.summary}</p>
        {item.sensitivity === 'sacred' && (
          <p className="lib-sacred-note">
            <Lock aria-hidden /> Restricted record. Only Admins and named knowledge holders can open the media. It is excluded
            from search engines, sitemaps and previews.
          </p>
        )}
      </div>
    </m.section>
  )
}

export default function Library() {
  const { role } = useAppState()
  const [type, setType] = useState<ItemType | 'All'>('All')
  const [level, setLevel] = useState<Sensitivity | 'all'>('all')
  const [openId, setOpenId] = useState<string | null>(null)

  const visible = useMemo(
    () =>
      libraryItems
        .map((item) => ({ item, access: accessFor(role, item.sensitivity) }))
        .filter(({ access }) => access !== 'hidden'),
    [role],
  )
  const hiddenCount = libraryItems.length - visible.length
  const lockedCount = visible.filter((v) => v.access === 'locked').length

  const filtered = visible.filter(
    ({ item }) => (type === 'All' || item.type === type) && (level === 'all' || item.sensitivity === level),
  )
  const open = visible.find((v) => v.item.id === openId && v.access === 'open')?.item

  // People only: skip teams, committees and withheld names.
  const contributors = Array.from(new Set(visible.map((v) => v.item.contributor)))
    .filter((c) => !/team|committee|withheld|\(/i.test(c))
    .slice(0, 7)

  return (
    <div className="page lib">
      <div className="page-head">
        <div>
          <h1 className="page-title">Archive library</h1>
          <p className="page-lede">
            Fourteen sample items from seven communities, each with its sensitivity level, consent status and licence.
            What you can open depends on your role.
          </p>
        </div>
      </div>

      <p className="lib-role">
        <Info aria-hidden />
        <span>
          Viewing as <b>{roleLabels[role]}</b>.{' '}
          {role === 'admin' && 'You can open every item, including sacred ones.'}
          {role === 'contributor' && `${lockedCount} sacred items are locked for your role.`}
          {role === 'viewer' && `${hiddenCount} sacred items are hidden and ${lockedCount} community items are locked.`}
          <span className="lib-synthetic"> All names and items are invented sample data.</span>
        </span>
      </p>

      <div className="lib-contributors" aria-label="Contributors">
        <h2>Knowledge holders</h2>
        <ul>
          {contributors.map((c, i) => (
            <li key={c}>
              <span className="lib-avatar" data-i={i % 4}>
                {c
                  .split(' ')
                  .map((w) => w[0].toUpperCase())
                  .join('')
                  .slice(0, 2)}
              </span>
              <span>{c.split(' ')[0]}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="lib-filters">
        <div className="lib-chips" role="group" aria-label="Filter by type">
          {types.map((t) => (
            <button key={t} aria-pressed={type === t} onClick={() => setType(t)}>
              {t}
            </button>
          ))}
        </div>
        <div className="lib-chips lib-levels" role="group" aria-label="Filter by sensitivity">
          {(['all', 'public', 'community', 'sacred'] as const).map((l) => (
            <button key={l} aria-pressed={level === l} onClick={() => setLevel(l)} data-level={l}>
              {l === 'all' ? 'Any level' : levelLabels[l].split(' ')[0]}
            </button>
          ))}
        </div>
      </div>

      <AnimatePresence>{open && <Detail key={open.id} item={open} onClose={() => setOpenId(null)} />}</AnimatePresence>

      {filtered.length === 0 ? (
        <div className="lib-empty">
          <h2>Nothing matches</h2>
          <p>No items you can see match these filters. Try another type or level.</p>
          <button
            className="btn btn-ink"
            onClick={() => {
              setType('All')
              setLevel('all')
            }}
          >
            Clear filters
          </button>
        </div>
      ) : (
        <ul className="lib-grid">
          {filtered.map(({ item, access }) => (
            <li key={item.id}>
              <button
                className="lib-card"
                data-locked={access === 'locked'}
                data-active={openId === item.id}
                data-withdrawn={item.consent === 'withdrawn'}
                onClick={() => access === 'open' && setOpenId(item.id)}
                aria-disabled={access === 'locked'}
                aria-label={access === 'locked' ? `${item.title}: locked for ${roleLabels[role]}` : `Open ${item.title}`}
              >
                <span className="lib-cover">
                  <Cover item={item} />
                  {access === 'locked' && (
                    <span className="lib-lock">
                      <Lock aria-hidden />
                      {item.sensitivity === 'sacred' ? 'Sacred' : 'Members only'}
                    </span>
                  )}
                  {item.consent !== 'recorded' && access === 'open' && (
                    <span className="lib-consent" data-state={item.consent}>
                      {consentInfo[item.consent].label}
                    </span>
                  )}
                </span>
                <span className="lib-card-title">{item.title}</span>
                <span className="lib-card-meta">
                  {item.type}
                  {item.duration && ` · ${item.duration}`}
                  <LevelBadge level={item.sensitivity} short />
                </span>
                <span className="lib-card-by">
                  <Users aria-hidden /> {item.community}
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
