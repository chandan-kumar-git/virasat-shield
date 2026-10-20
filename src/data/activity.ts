// Synthetic audit-log entries for the demo. Real actions taken in the app are added on top.

export type ActivityKind = 'consent' | 'sensitivity' | 'takedown' | 'security' | 'upload' | 'access'

export interface ActivityEntry {
  id: string
  kind: ActivityKind
  text: string
  actor: string
  at: string // ISO date-time
}

export const mockActivity: ActivityEntry[] = [
  { id: 'm1', kind: 'consent', text: 'Consent recorded for “Lullabies of the Birhor Camp”', actor: 'Anita Lakra · Contributor', at: '2026-10-19T16:20:00+05:30' },
  { id: 'm2', kind: 'sensitivity', text: 'Item “Map of Sacred Groves” marked Sacred', actor: 'Gram Sabha committee', at: '2026-10-19T11:05:00+05:30' },
  { id: 'm3', kind: 'takedown', text: 'Takedown request received: remixed “Mandar Drum Rhythms” on a music app', actor: 'Lakhan Murmu · Contributor', at: '2026-10-18T19:42:00+05:30' },
  { id: 'm4', kind: 'takedown', text: 'Takedown completed: copy removed by the music app within 41 hours', actor: 'Chandan Kumar · Admin', at: '2026-10-17T10:15:00+05:30' },
  { id: 'm5', kind: 'security', text: 'Blocked 2,318 requests from an AI crawler (CCBot) via robots.txt and rate limit', actor: 'System', at: '2026-10-17T03:00:00+05:30' },
  { id: 'm6', kind: 'upload', text: '24 photos uploaded to “Karma Festival, Dance Circle”, GPS stripped from all', actor: 'Archive team', at: '2026-10-16T14:30:00+05:30' },
  { id: 'm7', kind: 'access', text: 'Contributor account of a former volunteer deactivated', actor: 'Chandan Kumar · Admin', at: '2026-10-15T09:12:00+05:30' },
  { id: 'm8', kind: 'consent', text: 'Consent withdrawn for “Bone-setting Practice of the Asur”; file purged from 3 backups', actor: 'Chandan Kumar · Admin', at: '2026-10-14T17:55:00+05:30' },
  { id: 'm9', kind: 'security', text: 'Failed admin login from an unknown device; 2FA challenge not passed', actor: 'System', at: '2026-10-13T23:48:00+05:30' },
  { id: 'm10', kind: 'sensitivity', text: '“Elders’ Account of the 1978 Flood” moved from Public to Community-only', actor: 'Cultural committee', at: '2026-10-12T12:00:00+05:30' },
  { id: 'm11', kind: 'upload', text: 'Upload paused: “Grandmother Sita on Seed Saving” awaiting written consent', actor: 'System', at: '2026-10-11T15:20:00+05:30' },
  { id: 'm12', kind: 'security', text: 'Weekly offsite backup verified by test restore (3-2-1 rule)', actor: 'System', at: '2026-10-10T02:00:00+05:30' },
]
