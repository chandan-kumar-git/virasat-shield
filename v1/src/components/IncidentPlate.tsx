// Flat storybook header plates for the incident drill, one scene per chapter page.

export type PlateScene = 'leak' | 'log' | 'lock' | 'elders' | 'dawn'

const sky: Record<PlateScene, [string, string]> = {
  leak: ['#2c2350', '#5a3d7a'],
  log: ['#3b2a4f', '#7a4a5c'],
  lock: ['#4a2f3f', '#a0563f'],
  elders: ['#6b3a2a', '#d0874a'],
  dawn: ['#f2b25c', '#ffe1a8'],
}

function Grove({ fill }: { fill: string }) {
  return (
    <g fill={fill}>
      {[30, 70, 250, 290].map((x, i) => (
        <g key={x} transform={`translate(${x} ${i % 2 ? 62 : 56})`}>
          <rect x="-3" y="18" width="6" height="30" rx="2" />
          <circle cx="0" cy="12" r={i % 2 ? 16 : 20} />
        </g>
      ))}
    </g>
  )
}

function Scene({ scene }: { scene: PlateScene }) {
  switch (scene) {
    case 'leak':
      return (
        <>
          {[[40, 22], [92, 14], [230, 26], [282, 12], [160, 10]].map(([x, y]) => (
            <circle key={`${x}`} cx={x} cy={y} r="1.8" fill="#fbefdc" />
          ))}
          <circle cx="262" cy="34" r="12" fill="#fbefdc" />
          <g transform="translate(140 18)">
            <rect width="40" height="74" rx="9" fill="#1c1426" />
            <rect x="4" y="8" width="32" height="54" rx="4" fill="#ee8a2e" />
            <path d="M16 26l12 9-12 9z" fill="#fff8ec" />
            <circle cx="20" cy="68" r="2.5" fill="#fbefdc" />
          </g>
          <path d="M190 40c8 8 8 20 0 28M200 32c13 13 13 31 0 44M130 40c-8 8-8 20 0 28M120 32c-13 13-13 31 0 44" fill="none" stroke="#ffcf7f" strokeWidth="3" strokeLinecap="round" />
        </>
      )
    case 'log':
      return (
        <g transform="translate(108 16)">
          <rect width="104" height="80" rx="10" fill="#fff8ec" />
          {[16, 30, 44, 58].map((y, i) => (
            <rect key={y} x="14" y={y} width={i === 2 ? 76 : 60} height="6" rx="3" fill={i === 2 ? '#e86a4a' : '#c9a882'} />
          ))}
          <circle cx="84" cy="52" r="16" fill="none" stroke="#2b1710" strokeWidth="5" />
          <path d="M96 64l14 14" stroke="#2b1710" strokeWidth="6" strokeLinecap="round" />
        </g>
      )
    case 'lock':
      return (
        <g transform="translate(130 14)">
          <path d="M16 36V24a14 14 0 0 1 28 0v12" fill="none" stroke="#fbefdc" strokeWidth="7" strokeLinecap="round" />
          <rect x="4" y="34" width="52" height="44" rx="10" fill="#ffcf7f" />
          <circle cx="30" cy="52" r="5" fill="#5a2f23" />
          <rect x="27" y="54" width="6" height="12" rx="3" fill="#5a2f23" />
          <g transform="translate(70 40)" fill="#9be3b1">
            <circle cx="10" cy="10" r="10" />
            <rect x="16" y="7" width="26" height="6" rx="3" />
            <rect x="34" y="11" width="5" height="9" rx="2" />
          </g>
        </g>
      )
    case 'elders':
      return (
        <>
          <path d="M150 92c4-14 6-20 10-26 4 6 6 12 10 26z" fill="#ffcf7f" />
          <path d="M156 92c2-8 3-12 4-15 1 3 2 7 4 15z" fill="#fff3d3" />
          {[70, 110, 210, 250, 130, 190].map((x, i) => (
            <g key={x} transform={`translate(${x} ${i > 3 ? 60 : 66})`} fill={i % 2 ? '#2b1710' : '#5a2f23'}>
              <circle cx="0" cy="0" r="8" />
              <path d="M-12 30c0-14 5-22 12-22s12 8 12 22z" />
            </g>
          ))}
        </>
      )
    case 'dawn':
    default:
      return (
        <>
          <circle cx="160" cy="96" r="38" fill="#fff8ec" />
          {Array.from({ length: 9 }).map((_, i) => (
            <rect key={i} x="158" y="40" width="4" height="12" rx="2" fill="#fff8ec" transform={`rotate(${-80 + i * 20} 160 96)`} />
          ))}
        </>
      )
  }
}

export function IncidentPlate({ scene }: { scene: PlateScene }) {
  const [top, bottom] = sky[scene]
  return (
    <svg viewBox="0 0 320 120" className="inc-plate" preserveAspectRatio="xMidYMid slice" aria-hidden>
      <defs>
        <linearGradient id={`plate-${scene}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={top} />
          <stop offset="1" stopColor={bottom} />
        </linearGradient>
      </defs>
      <rect width="320" height="120" fill={`url(#plate-${scene})`} />
      <Grove fill={scene === 'dawn' ? '#4e9f57' : 'rgba(20, 10, 20, 0.55)'} />
      <Scene scene={scene} />
      <path d="M0 100c50-10 100-10 160-2s110 8 160-2v24H0z" fill={scene === 'dawn' ? '#5fa760' : '#2b1710'} opacity="0.9" />
    </svg>
  )
}
