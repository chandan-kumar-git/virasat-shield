import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router'
import { m } from 'motion/react'
import { User, Lock, Eye, EyeOff, Crown, PenLine, Glasses } from 'lucide-react'
import { useAppState, roleLabels, type Role } from '../lib/app-state'
import { ShieldMascot, Heart, Plant, Cloud } from '../components/Mascot'
import { Logo } from '../components/Logo'
import './Login.css'

const quickRoles: { role: Role; icon: typeof Crown; name: string }[] = [
  { role: 'admin', icon: Crown, name: 'Chandan Kumar' },
  { role: 'contributor', icon: PenLine, name: 'Anita Lakra' },
  { role: 'viewer', icon: Glasses, name: 'Guest Visitor' },
]

export default function Login() {
  const { signIn } = useAppState()
  const navigate = useNavigate()
  const [name, setName] = useState('')
  const [password, setPassword] = useState('')
  const [showPw, setShowPw] = useState(false)
  const [role, setRole] = useState<Role>('admin')
  const [error, setError] = useState('')
  const [forgot, setForgot] = useState(false)

  const enter = (who: string, as: Role) => {
    signIn(who, as)
    navigate('/app')
  }

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!name.trim()) {
      setError('Enter your name or email so the activity log can credit you.')
      return
    }
    if (password.length < 4) {
      setError('Enter any password of 4 or more characters. This demo does not check it.')
      return
    }
    const display = name.includes('@') ? name.split('@')[0] : name.trim()
    enter(display.charAt(0).toUpperCase() + display.slice(1), role)
  }

  return (
    <div className="login-scene">
      <header className="login-logo">
        <Link to="/" aria-label="Virasat Shield home">
          <Logo />
        </Link>
      </header>
      <Cloud className="login-cloud c1" />
      <Cloud className="login-cloud c2" />
      <Plant className="login-plant" />

      <m.main
        className="login-card"
        initial={{ opacity: 0, y: 24, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="login-head">
          <Heart />
          <h1>
            <span className="spark" aria-hidden />
            Welcome back
            <span className="spark right" aria-hidden />
          </h1>
          <p>Sign in to keep your archive safe</p>
        </div>

        <div className="login-mascot">
          <ShieldMascot size={210} />
        </div>

        <form className="login-form" onSubmit={onSubmit} noValidate>
          <div className="icon-field">
            <span className="icon-bubble">
              <User />
            </span>
            <label htmlFor="login-name" className="sr-only">
              Email or name
            </label>
            <input
              id="login-name"
              className="input"
              placeholder="Email or name"
              autoComplete="username"
              value={name}
              onChange={(e) => {
                setName(e.target.value)
                setError('')
              }}
            />
          </div>
          <div className="icon-field">
            <span className="icon-bubble">
              <Lock />
            </span>
            <label htmlFor="login-pw" className="sr-only">
              Password
            </label>
            <input
              id="login-pw"
              className="input"
              type={showPw ? 'text' : 'password'}
              placeholder="Password"
              autoComplete="current-password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value)
                setError('')
              }}
              style={{ paddingRight: 56 }}
            />
            <button
              type="button"
              className="pw-toggle"
              onClick={() => setShowPw((s) => !s)}
              aria-label={showPw ? 'Hide password' : 'Show password'}
            >
              {showPw ? <EyeOff /> : <Eye />}
            </button>
          </div>

          <fieldset className="login-roles">
            <legend>Sign in as</legend>
            <div className="segmented" role="group">
              {(Object.keys(roleLabels) as Role[]).map((r) => (
                <button type="button" key={r} aria-pressed={role === r} onClick={() => setRole(r)}>
                  {roleLabels[r]}
                </button>
              ))}
            </div>
          </fieldset>

          <div className="login-row">
            <button type="button" className="link-btn" onClick={() => setForgot((f) => !f)} aria-expanded={forgot}>
              Forgot password?
            </button>
          </div>
          {forgot && (
            <p className="login-info" role="status">
              This is a demo login: no real accounts exist, and any password of 4+ characters works. In a real archive, resets go
              through a verified email plus 2FA.
            </p>
          )}
          {error && (
            <p className="login-error" role="alert">
              {error}
            </p>
          )}

          <button className="btn btn-primary login-submit" type="submit">
            Sign in
          </button>
        </form>

        <div className="login-or">
          <span>or try a demo account</span>
        </div>
        <div className="login-quick">
          {quickRoles.map(({ role: r, icon: Icon, name: who }) => (
            <button
              key={r}
              className="quick-btn"
              onClick={() => enter(who, r)}
              aria-label={`Demo sign in as ${roleLabels[r]} (${who})`}
            >
              <span className="quick-bubble" data-role={r}>
                <Icon aria-hidden />
              </span>
              <span>{roleLabels[r]}</span>
            </button>
          ))}
        </div>
        <p className="login-foot">Demo only: nothing you type here leaves this browser.</p>
      </m.main>
    </div>
  )
}
