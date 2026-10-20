// "Rakshi", the shield mascot: the clay character that peeks over the login card.

export function ShieldMascot({ size = 220, wink = true }: { size?: number; wink?: boolean }) {
  return (
    <svg viewBox="0 0 240 220" width={size} height={size * (220 / 240)} aria-hidden className="mascot">
      <defs>
        <radialGradient id="m-body" cx="36%" cy="26%" r="80%">
          <stop offset="0" stopColor="#f3ecff" />
          <stop offset="0.5" stopColor="#b9a2f2" />
          <stop offset="1" stopColor="#7d5fdc" />
        </radialGradient>
        <radialGradient id="m-hand" cx="40%" cy="30%" r="80%">
          <stop offset="0" stopColor="#f6f0ff" />
          <stop offset="1" stopColor="#a68cf0" />
        </radialGradient>
        <filter id="m-soft" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="5" />
        </filter>
      </defs>
      <path d="M120 10 196 36v62c0 52-32 86-76 104C76 184 44 150 44 98V36z" fill="url(#m-body)" />
      <path d="M70 46c16-8 34-14 50-16-16 10-28 22-36 40-8 2-14-10-14-24z" fill="#fff" opacity="0.5" />
      {/* face */}
      <ellipse cx="96" cy="108" rx="9" ry="12" fill="#2a1a5e" />
      <ellipse cx="99" cy="103" rx="3" ry="4" fill="#fff" />
      {wink ? (
        <path d="M134 108c6-8 16-8 22 0" fill="none" stroke="#2a1a5e" strokeWidth="6" strokeLinecap="round" />
      ) : (
        <>
          <ellipse cx="146" cy="108" rx="9" ry="12" fill="#2a1a5e" />
          <ellipse cx="149" cy="103" rx="3" ry="4" fill="#fff" />
        </>
      )}
      <ellipse cx="80" cy="132" rx="13" ry="8" fill="#ff9ccb" opacity="0.75" filter="url(#m-soft)" />
      <ellipse cx="162" cy="132" rx="13" ry="8" fill="#ff9ccb" opacity="0.75" filter="url(#m-soft)" />
      <path d="M106 134c8 12 24 12 32 0" fill="#7a2c4f" />
      <path d="M112 138c5 5 15 5 20 0" fill="#ff8fb0" />
      {/* hands resting on the card edge */}
      <ellipse cx="58" cy="206" rx="26" ry="15" fill="url(#m-hand)" />
      <ellipse cx="182" cy="206" rx="26" ry="15" fill="url(#m-hand)" />
      <path d="M50 200v10M60 199v12M70 200v10M172 200v10M182 199v12M192 200v10" stroke="#8a6fd8" strokeWidth="2.5" strokeLinecap="round" opacity="0.5" />
    </svg>
  )
}

export function Heart({ size = 30 }: { size?: number }) {
  return (
    <svg viewBox="0 0 40 36" width={size} height={size * 0.9} aria-hidden>
      <defs>
        <radialGradient id="heart-g" cx="35%" cy="30%" r="80%">
          <stop offset="0" stopColor="#ffd6dc" />
          <stop offset="0.55" stopColor="#ff8fa3" />
          <stop offset="1" stopColor="#e35d78" />
        </radialGradient>
      </defs>
      <path d="M20 34S2 23 2 11C2 5 6.5 2 11 2c4 0 7 2.5 9 6 2-3.5 5-6 9-6 4.5 0 9 3 9 9 0 12-18 23-18 23z" fill="url(#heart-g)" />
      <ellipse cx="11" cy="9" rx="4" ry="2.5" fill="#fff" opacity="0.6" />
    </svg>
  )
}

export function Plant({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 160 260" className={className} aria-hidden>
      <defs>
        <radialGradient id="pot-g" cx="35%" cy="25%" r="85%">
          <stop offset="0" stopColor="#fff3e4" />
          <stop offset="0.6" stopColor="#e9cfb1" />
          <stop offset="1" stopColor="#c9a882" />
        </radialGradient>
      </defs>
      {[
        'M80 170C60 120 30 110 10 70c30 0 60 30 70 100z',
        'M80 170C70 110 80 60 110 20c10 40 0 100-30 150z',
        'M80 170c20-50 50-70 76-80-4 40-36 70-76 80z',
        'M80 170C50 140 30 150 6 140c26-20 60-10 74 30z',
      ].map((d) => (
        <path key={d} d={d} fill="#5f9e62" stroke="#4a8650" strokeWidth="2" />
      ))}
      <path d="M38 170h84l-10 82H48z" fill="url(#pot-g)" />
    </svg>
  )
}

export function Cloud({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 70" className={className} aria-hidden>
      <defs>
        <radialGradient id="cloud-g" cx="40%" cy="25%" r="85%">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#e3dbf6" />
        </radialGradient>
      </defs>
      <path d="M24 66a20 20 0 0 1-2-40 28 28 0 0 1 52-8 22 22 0 0 1 24 48z" fill="url(#cloud-g)" />
    </svg>
  )
}
