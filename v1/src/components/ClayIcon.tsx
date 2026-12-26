import { useId, type ReactNode } from 'react'

// Soft 3D "clay" icons in the style of the pastel icon sheet: each shape is lit from
// the top-left with a radial gradient, a glossy highlight and a blurred contact shadow.

type Tone = 'lav' | 'peri' | 'pink' | 'mint' | 'orange' | 'butter' | 'coral' | 'sky' | 'cream' | 'ink' | 'red'

const palette: Record<Tone, [string, string, string]> = {
  lav: ['#ede4ff', '#b79cf5', '#8566d6'],
  peri: ['#e3e7ff', '#9aa8ff', '#6676e6'],
  pink: ['#ffe3f1', '#ff9ccb', '#e263a2'],
  mint: ['#e2f9ef', '#8fdcc0', '#4fae8b'],
  orange: ['#ffe8bd', '#ffb547', '#e9861a'],
  butter: ['#fff6d1', '#ffdc6e', '#e3b131'],
  coral: ['#ffe2dc', '#ff9585', '#e05f52'],
  sky: ['#e3f3ff', '#9bd3ff', '#5aa4e3'],
  cream: ['#ffffff', '#f7f1e9', '#d9cec1'],
  ink: ['#6a6178', '#332c3d', '#17131c'],
  red: ['#ffc2bb', '#f2564a', '#c43126'],
}

export type ClayIconName =
  | 'shield'
  | 'handshake'
  | 'traffic'
  | 'eye'
  | 'key'
  | 'server'
  | 'tag'
  | 'siren'
  | 'sparkle'
  | 'camera'
  | 'lock'
  | 'doc'
  | 'chart'
  | 'folder'
  | 'check'
  | 'search'
  | 'flower'
  | 'book'
  | 'chat'
  | 'user'
  | 'calendar'
  | 'bell'

interface Props {
  name: ClayIconName
  size?: number
  className?: string
  title?: string
}

export function ClayIcon({ name, size = 72, className, title }: Props) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '')
  const g = (t: Tone) => `url(#${uid}-${t})`
  const used = toneUse[name]

  return (
    <svg
      viewBox="0 0 96 96"
      width={size}
      height={size}
      className={['clay-icon', className].filter(Boolean).join(' ')}
      role={title ? 'img' : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      <defs>
        {used.map((t) => (
          <radialGradient key={t} id={`${uid}-${t}`} cx="34%" cy="28%" r="78%">
            <stop offset="0" stopColor={palette[t][0]} />
            <stop offset="0.55" stopColor={palette[t][1]} />
            <stop offset="1" stopColor={palette[t][2]} />
          </radialGradient>
        ))}
        <filter id={`${uid}-blur`} x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="3" />
        </filter>
      </defs>
      <ellipse cx="48" cy="88" rx="28" ry="4.5" fill="rgba(60,36,130,0.22)" filter={`url(#${uid}-blur)`} />
      {shapes[name](g)}
    </svg>
  )
}

const hl = (d: string) => <path d={d} fill="#fff" opacity="0.55" />

const toneUse: Record<ClayIconName, Tone[]> = {
  shield: ['lav', 'cream'],
  handshake: ['cream', 'orange', 'pink'],
  traffic: ['ink', 'mint', 'butter', 'coral'],
  eye: ['sky', 'coral', 'cream'],
  key: ['mint'],
  server: ['cream', 'peri'],
  tag: ['butter', 'cream'],
  siren: ['coral', 'butter'],
  sparkle: ['lav', 'pink'],
  camera: ['cream', 'peri', 'ink'],
  lock: ['butter', 'lav'],
  doc: ['cream', 'lav'],
  chart: ['lav', 'peri', 'mint', 'cream'],
  folder: ['mint', 'cream'],
  check: ['mint'],
  search: ['lav', 'peri'],
  flower: ['orange'],
  book: ['orange', 'cream'],
  chat: ['lav', 'cream', 'peri'],
  user: ['peri', 'cream'],
  calendar: ['cream', 'coral', 'lav'],
  bell: ['coral', 'red'],
}

type Shape = (g: (t: Tone) => string) => ReactNode

const shapes: Record<ClayIconName, Shape> = {
  shield: (g) => (
    <>
      <path d="M48 8 78 19v24c0 20-12.5 33-30 40C30.5 76 18 63 18 43V19z" fill={g('lav')} />
      {hl('M27 24c6-3 13-6 19-7-6 4-11 9-14 17-3 0-5-4-5-10z')}
      <path d="M34 46l9 9 18-20" fill="none" stroke={g('cream')} strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  handshake: (g) => (
    <>
      <path d="M22 12h36l16 16v46a8 8 0 0 1-8 8H22a8 8 0 0 1-8-8V20a8 8 0 0 1 8-8z" fill={g('cream')} />
      <path d="M58 12v10a6 6 0 0 0 6 6h10z" fill={g('pink')} />
      <rect x="24" y="32" width="30" height="5" rx="2.5" fill="#cbbbe9" />
      <rect x="24" y="43" width="38" height="5" rx="2.5" fill="#cbbbe9" />
      <path d="M24 60c4-4 7 4 11 0s6-5 9 0" fill="none" stroke="#b79cf5" strokeWidth="3.5" strokeLinecap="round" />
      <circle cx="66" cy="66" r="15" fill={g('orange')} />
      <path d="M59 66l5 5 9-10" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  traffic: (g) => (
    <>
      <rect x="28" y="6" width="40" height="78" rx="20" fill={g('ink')} />
      <circle cx="48" cy="25" r="10" fill={g('coral')} />
      <circle cx="48" cy="46" r="10" fill={g('butter')} />
      <circle cx="48" cy="67" r="10" fill={g('mint')} />
      {hl('M34 18c2-6 6-9 11-10-4 4-6 8-7 13-2 1-4-1-4-3z')}
    </>
  ),
  eye: (g) => (
    <>
      <rect x="10" y="22" width="64" height="54" rx="14" fill={g('sky')} />
      <path d="M14 68l16-18 12 12 10-8 18 14z" fill="#5aa4e3" opacity="0.6" />
      <circle cx="30" cy="38" r="6" fill="#fff6d1" />
      {hl('M17 30c3-4 8-6 14-6-5 2-8 5-10 9-2 1-4-1-4-3z')}
      <path d="M70 14c-9 0-16 7-16 16 0 11 16 26 16 26s16-15 16-26c0-9-7-16-16-16z" fill={g('coral')} />
      <circle cx="70" cy="30" r="6" fill={g('cream')} />
    </>
  ),
  key: (g) => (
    <>
      <circle cx="32" cy="40" r="22" fill={g('mint')} />
      <circle cx="32" cy="40" r="8" fill="#e8f7f0" />
      <path d="M48 52l26 26M62 66l7-7M70 74l7-7" fill="none" stroke={g('mint')} strokeWidth="11" strokeLinecap="round" />
      {hl('M17 32c2-7 8-12 15-13-5 4-8 8-9 14-3 2-6 1-6-1z')}
    </>
  ),
  server: (g) => (
    <>
      <path d="M26 74a18 18 0 0 1-2-36 24 24 0 0 1 46-4 20 20 0 0 1 2 40z" fill={g('cream')} />
      {hl('M30 40c3-10 12-16 22-16-8 3-14 9-16 17-3 1-6 1-6-1z')}
      <path d="M48 66V42M38 51l10-10 10 10" fill="none" stroke={g('peri')} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  tag: (g) => (
    <>
      <path d="M14 22a8 8 0 0 1 8-8h26l34 34a8 8 0 0 1 0 11L59 82a8 8 0 0 1-11 0L14 48z" fill={g('butter')} />
      <circle cx="32" cy="32" r="7" fill={g('cream')} />
      {hl('M20 22c2-3 6-4 10-4-3 2-5 4-6 7-2 1-4 0-4-3z')}
      <rect x="40" y="46" width="22" height="5" rx="2.5" transform="rotate(45 51 48)" fill="#fff" opacity="0.7" />
    </>
  ),
  siren: (g) => (
    <>
      <path d="M24 70V48a24 24 0 0 1 48 0v22z" fill={g('coral')} />
      <rect x="16" y="68" width="64" height="12" rx="6" fill={g('butter')} />
      {hl('M31 46c1-9 7-15 15-16-5 4-8 9-9 15-3 2-6 2-6 1z')}
      <path d="M48 10v6M20 22l5 5M76 22l-5 5" stroke="#ff9585" strokeWidth="5" strokeLinecap="round" />
    </>
  ),
  sparkle: (g) => (
    <>
      <path d="M44 10c3 18 9 25 28 28-19 3-25 10-28 28-3-18-9-25-28-28 19-3 25-10 28-28z" fill={g('lav')} />
      <path d="M72 54c1.7 9 4.5 12 13 13.5-8.5 1.5-11.3 4.5-13 13.5-1.7-9-4.5-12-13-13.5 8.5-1.5 11.3-4.5 13-13.5z" fill={g('pink')} />
      {hl('M38 30c2-5 4-9 5-14 1 5 0 10-2 14-1 1-3 1-3 0z')}
    </>
  ),
  camera: (g) => (
    <>
      <path d="M14 34a8 8 0 0 1 8-8h10l5-8h22l5 8h10a8 8 0 0 1 8 8v36a8 8 0 0 1-8 8H22a8 8 0 0 1-8-8z" fill={g('cream')} />
      <circle cx="48" cy="52" r="18" fill={g('ink')} />
      <circle cx="48" cy="52" r="11" fill={g('peri')} />
      <circle cx="44" cy="48" r="3.5" fill="#fff" opacity="0.8" />
      <circle cx="72" cy="36" r="3.5" fill="#ff9585" />
    </>
  ),
  lock: (g) => (
    <>
      <path d="M30 42V32a18 18 0 0 1 36 0v10" fill="none" stroke={g('lav')} strokeWidth="10" strokeLinecap="round" />
      <rect x="18" y="40" width="60" height="44" rx="14" fill={g('butter')} />
      <circle cx="48" cy="58" r="6" fill="#a87b14" />
      <rect x="45" y="60" width="6" height="12" rx="3" fill="#a87b14" />
      {hl('M24 48c3-3 7-4 12-4-4 2-7 4-8 8-2 1-4-1-4-4z')}
    </>
  ),
  doc: (g) => (
    <>
      <path d="M24 10h34l18 18v50a8 8 0 0 1-8 8H24a8 8 0 0 1-8-8V18a8 8 0 0 1 8-8z" fill={g('cream')} />
      <path d="M58 10v12a6 6 0 0 0 6 6h12z" fill={g('lav')} />
      <rect x="27" y="40" width="40" height="5" rx="2.5" fill="#cbbbe9" />
      <rect x="27" y="52" width="40" height="5" rx="2.5" fill="#cbbbe9" />
      <rect x="27" y="64" width="26" height="5" rx="2.5" fill="#cbbbe9" />
    </>
  ),
  chart: (g) => (
    <>
      <rect x="12" y="78" width="72" height="6" rx="3" fill={g('cream')} />
      <rect x="18" y="48" width="16" height="30" rx="5" fill={g('lav')} />
      <rect x="40" y="18" width="16" height="60" rx="5" fill={g('peri')} />
      <rect x="62" y="34" width="16" height="44" rx="5" fill={g('mint')} />
      {hl('M43 22c2-2 5-2 8-1-3 1-4 3-5 6-2 0-3-2-3-5z')}
    </>
  ),
  folder: (g) => (
    <>
      <path d="M12 26a8 8 0 0 1 8-8h18l8 8h30a8 8 0 0 1 8 8v40a8 8 0 0 1-8 8H20a8 8 0 0 1-8-8z" fill="#4fae8b" />
      <rect x="22" y="26" width="52" height="34" rx="5" fill={g('cream')} transform="rotate(-4 48 43)" />
      <path d="M12 40a8 8 0 0 1 8-8h56a8 8 0 0 1 8 8v34a8 8 0 0 1-8 8H20a8 8 0 0 1-8-8z" fill={g('mint')} />
      {hl('M18 42c3-3 8-4 14-4-5 2-8 4-9 8-3 1-5-1-5-4z')}
    </>
  ),
  check: (g) => (
    <>
      <circle cx="48" cy="46" r="36" fill={g('mint')} />
      {hl('M22 34c4-9 12-15 22-17-7 5-12 11-15 19-4 2-7 1-7-2z')}
      <path d="M32 47l11 11 22-24" fill="none" stroke="#fff" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  search: (g) => (
    <>
      <rect x="8" y="26" width="80" height="40" rx="20" fill={g('lav')} />
      <circle cx="30" cy="44" r="9" fill="none" stroke={g('peri')} strokeWidth="5" />
      <path d="M37 51l7 7" stroke="#6676e6" strokeWidth="5" strokeLinecap="round" />
      {hl('M16 34c4-3 10-4 18-4-7 2-11 4-13 7-3 1-5-1-5-3z')}
    </>
  ),
  flower: (g) => (
    <>
      {[0, 45, 90, 135].map((deg) => (
        <rect key={deg} x="38" y="6" width="20" height="78" rx="10" fill={g('orange')} transform={`rotate(${deg} 48 45)`} />
      ))}
      <circle cx="48" cy="45" r="12" fill="#ffc96b" />
      {hl('M40 12c3-3 7-4 10-3-3 2-4 5-5 9-3 0-5-3-5-6z')}
    </>
  ),
  book: (g) => (
    <>
      <path d="M48 24c-10-8-24-10-36-8v58c12-2 26 0 36 8z" fill={g('orange')} />
      <path d="M48 24c10-8 24-10 36-8v58c-12-2-26 0-36 8z" fill={g('cream')} />
      <path d="M58 34c6-2 12-3 18-2M58 44c6-2 12-3 18-2M58 54c6-2 12-3 18-2" stroke="#e3b131" strokeWidth="3.5" strokeLinecap="round" />
      {hl('M17 22c6-1 12 0 18 2-6 1-11 2-14 4-3 0-4-3-4-6z')}
    </>
  ),
  chat: (g) => (
    <>
      <path d="M14 22a12 12 0 0 1 12-12h28a12 12 0 0 1 12 12v16a12 12 0 0 1-12 12H32l-12 10V48a12 12 0 0 1-6-10z" fill={g('lav')} />
      <path d="M34 46a10 10 0 0 1 10-10h32a10 10 0 0 1 10 10v16a10 10 0 0 1-10 10h-4v12L60 72H44a10 10 0 0 1-10-10z" fill={g('cream')} />
      <circle cx="49" cy="54" r="4" fill={g('peri')} />
      <circle cx="60" cy="54" r="4" fill={g('peri')} />
      <circle cx="71" cy="54" r="4" fill={g('peri')} />
    </>
  ),
  user: (g) => (
    <>
      <circle cx="48" cy="46" r="38" fill={g('peri')} />
      <circle cx="48" cy="36" r="13" fill={g('cream')} />
      <path d="M24 72c4-12 13-18 24-18s20 6 24 18a38 38 0 0 1-48 0z" fill={g('cream')} />
      {hl('M20 34c4-10 12-17 22-19-7 5-12 12-15 20-4 2-7 1-7-1z')}
    </>
  ),
  calendar: (g) => (
    <>
      <rect x="12" y="18" width="72" height="66" rx="14" fill={g('cream')} />
      <path d="M12 32a14 14 0 0 1 14-14h44a14 14 0 0 1 14 14v6H12z" fill={g('coral')} />
      <rect x="28" y="10" width="7" height="16" rx="3.5" fill={g('lav')} />
      <rect x="61" y="10" width="7" height="16" rx="3.5" fill={g('lav')} />
      {[0, 1, 2].map((r) =>
        [0, 1, 2, 3].map((c) => (
          <rect key={`${r}${c}`} x={22 + c * 14} y={46 + r * 11} width="9" height="7" rx="2" fill={r === 2 && c === 2 ? '#ff9585' : '#c9b8f2'} />
        )),
      )}
    </>
  ),
  bell: (g) => (
    <>
      <path d="M48 12c-14 0-24 11-24 25v18l-8 12h64l-8-12V37c0-14-10-25-24-25z" fill={g('coral')} />
      <circle cx="48" cy="74" r="8" fill={g('coral')} />
      {hl('M30 36c1-9 7-16 15-18-5 4-8 10-9 18-3 2-6 2-6 0z')}
      <circle cx="72" cy="20" r="13" fill={g('red')} />
      <text x="72" y="25" textAnchor="middle" fontSize="15" fontWeight="800" fill="#fff" fontFamily="system-ui">1</text>
    </>
  ),
}
