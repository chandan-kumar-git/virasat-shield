export function PageLoader() {
  return (
    <div role="status" style={{ display: 'grid', placeItems: 'center', minHeight: '50vh', color: 'var(--lav-deep)' }}>
      <span className="spinner" />
      <span className="sr-only">Loading page</span>
    </div>
  )
}
