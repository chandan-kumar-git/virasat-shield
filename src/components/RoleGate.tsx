import type { ReactNode } from 'react'
import { useAppState, roleLabels, type Role } from '../lib/app-state'
import { ClayIcon } from './ClayIcon'

export function RoleGate({ allow, children, what }: { allow: Role[]; children: ReactNode; what: string }) {
  const { role, setRole } = useAppState()
  if (allow.includes(role)) return <>{children}</>
  const needed = allow.map((r) => roleLabels[r]).join(' or ')
  return (
    <div className="clay empty" style={{ marginTop: 24 }}>
      <ClayIcon name="lock" size={96} />
      <h2 className="section-title" style={{ margin: 0 }}>
        {what} needs {needed} access
      </h2>
      <p style={{ maxWidth: '46ch' }}>
        You are signed in as a {roleLabels[role]}. Least privilege in action: each role only sees what its work needs.
        Switch roles for the demo to continue.
      </p>
      <button className="btn btn-primary" onClick={() => setRole(allow[0])}>
        Switch to {roleLabels[allow[0]]}
      </button>
    </div>
  )
}
