export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <span className="logo">
      <svg viewBox="0 0 64 64" width="34" height="34" aria-hidden>
        <defs>
          <radialGradient id="logo-g" cx="34%" cy="26%" r="80%">
            <stop offset="0" stopColor="#efe6ff" />
            <stop offset="0.5" stopColor="#b79cf5" />
            <stop offset="1" stopColor="#6a4bd4" />
          </radialGradient>
        </defs>
        <path d="M32 4 54 12v18c0 15-9.5 25-22 30C19.5 55 10 45 10 30V12z" fill="url(#logo-g)" />
        <path d="M21 31c4 0 7 3 11 3s7-3 11-3M24 39c3 0 5 2 8 2s5-2 8-2M32 16v9" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" />
      </svg>
      {!compact && (
        <span className="logo-word">
          Virasat<span>Shield</span>
        </span>
      )}
    </span>
  )
}
