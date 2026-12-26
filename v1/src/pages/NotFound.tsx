import { Link } from 'react-router'
import { ClayIcon } from '../components/ClayIcon'

export default function NotFound() {
  return (
    <main className="page" style={{ display: 'grid', placeItems: 'center', minHeight: '100dvh', paddingBottom: 32 }}>
      <div className="clay empty">
        <ClayIcon name="search" size={110} />
        <h1 className="page-title">Nothing archived here</h1>
        <p>This page does not exist. It may have been moved, or the link was mistyped.</p>
        <Link to="/" className="btn btn-primary">
          Back to Virasat Shield
        </Link>
      </div>
    </main>
  )
}
