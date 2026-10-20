import type { Sensitivity } from '../data/library'

export const levelLabels: Record<Sensitivity, string> = {
  public: 'Public',
  community: 'Community-only',
  sacred: 'Sacred / Restricted',
}

export function LevelBadge({ level, short = false }: { level: Sensitivity; short?: boolean }) {
  return (
    <span className={`level level-${level}`}>
      {short ? levelLabels[level].split(' ')[0] : levelLabels[level]}
    </span>
  )
}
