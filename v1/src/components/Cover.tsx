import type { ArchiveItem, CoverMotif } from '../data/library'

// Flat illustrated covers in the warm storybook style: a sky, layered ground and one motif.

function Motif({ motif, fg, accent }: { motif: CoverMotif; fg: string; accent: string }) {
  switch (motif) {
    case 'sun':
      return (
        <>
          <circle cx="150" cy="58" r="30" fill={accent} />
          {Array.from({ length: 10 }).map((_, i) => (
            <rect key={i} x="148" y="12" width="4" height="12" rx="2" fill={accent} transform={`rotate(${i * 36} 150 58)`} />
          ))}
        </>
      )
    case 'moon':
      return (
        <>
          <circle cx="146" cy="52" r="26" fill={accent} />
          <circle cx="158" cy="44" r="24" fill="currentColor" />
          {[[40, 30], [70, 18], [96, 44], [30, 60]].map(([x, y]) => (
            <circle key={`${x}${y}`} cx={x} cy={y} r="2.5" fill={accent} />
          ))}
        </>
      )
    case 'drum':
      return (
        <g transform="translate(70 40)">
          <path d="M0 18c0-10 60-10 60 0v34c0 10-60 10-60 0z" fill={fg} />
          <ellipse cx="30" cy="18" rx="30" ry="9" fill={accent} />
          <path d="M6 30l12 24M24 30l12 24M42 30l12 24" stroke={accent} strokeWidth="3" opacity="0.7" />
          <path d="M-8 4l18 10M68 4 50 14" stroke={fg} strokeWidth="4" strokeLinecap="round" />
        </g>
      )
    case 'leaf':
      return (
        <g transform="translate(64 20)">
          <path d="M36 90C6 70 2 30 36 0c34 30 30 70 0 90z" fill={fg} />
          <path d="M36 90V10M36 40l-14-10M36 55l16-12M36 70l-12-8" stroke={accent} strokeWidth="3" strokeLinecap="round" />
        </g>
      )
    case 'tree':
      return (
        <g transform="translate(60 14)">
          <rect x="36" y="58" width="10" height="40" rx="4" fill={fg} />
          <circle cx="41" cy="40" r="30" fill={fg} />
          <circle cx="22" cy="54" r="18" fill={fg} />
          <circle cx="62" cy="52" r="18" fill={fg} />
          <circle cx="32" cy="30" r="5" fill={accent} opacity="0.7" />
          <circle cx="54" cy="42" r="4" fill={accent} opacity="0.7" />
        </g>
      )
    case 'flame':
      return (
        <g transform="translate(78 18)">
          <path d="M22 86C0 76-4 50 12 32c2 10 8 14 12 14C18 30 24 12 38 0c-2 18 22 32 18 58-2 16-16 28-34 28z" fill={fg} />
          <path d="M28 82c-10-4-12-16-6-24 2 6 6 8 8 8-2-8 2-16 8-20 0 10 10 16 8 26-2 6-8 10-18 10z" fill={accent} />
        </g>
      )
    case 'river':
      return (
        <>
          <path d="M0 96c40-10 60 10 100 0s60-14 100-4v40H0z" fill={accent} opacity="0.85" />
          <path d="M20 108c20-6 40 4 60 0M110 114c20-6 40 2 60-2" stroke={fg} strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.5" />
          <circle cx="44" cy="46" r="18" fill={accent} />
        </>
      )
    case 'hills':
    default:
      return (
        <>
          <circle cx="56" cy="46" r="16" fill={accent} />
          <path d="M0 96l40-40 34 30 30-36 40 40 56-30v80H0z" fill={fg} opacity="0.55" />
        </>
      )
  }
}

export function Cover({ item, className }: { item: ArchiveItem; className?: string }) {
  const { motif, bg, fg, accent } = item.cover
  return (
    <svg viewBox="0 0 200 140" className={className} preserveAspectRatio="xMidYMid slice" aria-hidden style={{ color: bg }}>
      <rect width="200" height="140" fill={bg} />
      <Motif motif={motif} fg={fg} accent={accent} />
      <path d="M0 112c30-12 70-12 100-2s70 8 100-4v34H0z" fill={fg} opacity="0.85" />
      <path d="M0 124c40-8 80-6 120 0s60 4 80-2v18H0z" fill={fg} />
    </svg>
  )
}
