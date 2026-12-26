import { useId } from 'react'
import { m } from 'motion/react'
import './ScoreRing.css'

interface Props {
  value: number // 0-100
  size?: number
  stroke?: number
  label?: string
  track?: string
  colors?: [string, string]
}

export function ScoreRing({ value, size = 180, stroke = 18, label = 'safe', track = 'rgba(255,255,255,0.45)', colors = ['#ffb547', '#ff7cca'] }: Props) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, '')
  const r = (size - stroke) / 2
  const c = 2 * Math.PI * r
  const clamped = Math.max(0, Math.min(100, value))
  return (
    <div className="score-ring" style={{ width: size, height: size }} role="img" aria-label={`Safety score ${clamped} percent`}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        <defs>
          <linearGradient id={`${id}-g`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor={colors[0]} />
            <stop offset="1" stopColor={colors[1]} />
          </linearGradient>
        </defs>
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={track} strokeWidth={stroke} />
        <m.circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={`url(#${id}-g)`}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={c}
          initial={{ strokeDashoffset: c }}
          animate={{ strokeDashoffset: c - (c * clamped) / 100 }}
          transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
        />
      </svg>
      <div className="score-ring-text" aria-hidden>
        <strong className="tabular">
          {clamped}
          <span>%</span>
        </strong>
        <small>{label}</small>
      </div>
    </div>
  )
}
