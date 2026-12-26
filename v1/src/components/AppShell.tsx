import { useEffect, useRef, useState } from 'react'
import { NavLink, Outlet, useLocation, useNavigate, Link } from 'react-router'
import { AnimatePresence, m } from 'motion/react'
import {
  House,
  ListChecks,
  Shapes,
  LibraryBig,
  Ellipsis,
  Moon,
  Sun,
  ScanSearch,
  FileImage,
  History,
  Siren,
  BookOpen,
  LogOut,
  ChevronDown,
  Check,
} from 'lucide-react'
import { useAppState, roleLabels, type Role } from '../lib/app-state'
import { Logo } from './Logo'
import { preloadRoute } from '../routes'
import './AppShell.css'

const WARM_ROUTES = ['/app/library', '/app/about', '/app/incident']

const dock = [
  { to: '/app', label: 'Home', icon: House, end: true },
  { to: '/app/checklist', label: 'Checklist', icon: ListChecks },
  { to: '/app/tools', label: 'Tools', icon: Shapes },
  { to: '/app/library', label: 'Library', icon: LibraryBig },
]

const more = [
  { to: '/app/infographic', label: 'One-page infographic', icon: FileImage },
  { to: '/app/scan', label: 'Security scan', icon: ScanSearch },
  { to: '/app/activity', label: 'Activity log', icon: History },
  { to: '/app/incident', label: 'Incident drill', icon: Siren },
  { to: '/app/about', label: 'References & about', icon: BookOpen },
]

const roleNotes: Record<Role, string> = {
  admin: 'Sees everything, runs scans',
  contributor: 'Uploads; sacred items locked',
  viewer: 'Public & community items only',
}

function useDismiss(open: boolean, close: () => void) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!open) return
    const onDown = (e: PointerEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) close()
    }
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && close()
    document.addEventListener('pointerdown', onDown)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('pointerdown', onDown)
      document.removeEventListener('keydown', onKey)
    }
  }, [open, close])
  return ref
}

function RoleSwitcher() {
  const { role, setRole } = useAppState()
  const [open, setOpen] = useState(false)
  const ref = useDismiss(open, () => setOpen(false))
  return (
    <div className="popover-anchor" ref={ref}>
      <button className="role-btn" aria-haspopup="menu" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
        <span className="role-dot" data-role={role} />
        <span>
          <span className="role-kicker">Viewing as</span>
          {roleLabels[role]}
        </span>
        <ChevronDown aria-hidden size={18} />
      </button>
      <AnimatePresence>
        {open && (
          <m.div
            role="menu"
            className="popover clay"
            initial={{ opacity: 0, y: -6, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.97 }}
            transition={{ duration: 0.18 }}
          >
            {(Object.keys(roleLabels) as Role[]).map((r) => (
              <button
                key={r}
                role="menuitemradio"
                aria-checked={role === r}
                className="menu-row"
                onClick={() => {
                  if (r !== role) setRole(r)
                  setOpen(false)
                }}
              >
                <span className="role-dot" data-role={r} />
                <span className="menu-row-text">
                  <strong>{roleLabels[r]}</strong>
                  <small>{roleNotes[r]}</small>
                </span>
                {role === r && <Check size={18} aria-hidden />}
              </button>
            ))}
          </m.div>
        )}
      </AnimatePresence>
    </div>
  )
}

function MoreMenu() {
  const [open, setOpen] = useState(false)
  const { signOut } = useAppState()
  const navigate = useNavigate()
  const location = useLocation()
  const ref = useDismiss(open, () => setOpen(false))
  const active = more.some((m) => location.pathname.startsWith(m.to))
  useEffect(() => setOpen(false), [location.pathname])
  return (
    <div className="popover-anchor" ref={ref}>
      <button
        className="dock-item"
        data-active={active || open}
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
      >
        <span className="dock-bubble">
          <Ellipsis aria-hidden />
        </span>
        <span className="dock-label">More</span>
      </button>
      <AnimatePresence>
        {open && (
          <m.div
            role="menu"
            className="popover popover-up clay"
            initial={{ opacity: 0, y: 8, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.97 }}
            transition={{ duration: 0.18 }}
          >
            {more.map(({ to, label, icon: Icon }) => (
              <Link
                key={to}
                to={to}
                role="menuitem"
                className="menu-row"
                onPointerEnter={() => preloadRoute(to)}
                onFocus={() => preloadRoute(to)}
              >
                <span className="menu-icon">
                  <Icon aria-hidden size={18} />
                </span>
                <span className="menu-row-text">
                  <strong>{label}</strong>
                </span>
              </Link>
            ))}
            <hr className="menu-sep" />
            <button
              role="menuitem"
              className="menu-row"
              onClick={() => {
                signOut()
                navigate('/')
              }}
            >
              <span className="menu-icon">
                <LogOut aria-hidden size={18} />
              </span>
              <span className="menu-row-text">
                <strong>Sign out</strong>
              </span>
            </button>
          </m.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export function AppShell() {
  const { userName, theme, setTheme } = useAppState()
  const location = useLocation()
  const world = WARM_ROUTES.some((r) => location.pathname.startsWith(r)) ? 'warm' : 'lav'
  const today = new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })
  const name = userName ?? 'Guest'

  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    window.scrollTo({ top: 0 })
  }, [location.pathname])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div className="shell" data-world={world}>
      <div className="ambient" aria-hidden>
        <span />
        <span />
        <span />
      </div>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <header className="topbar" data-scrolled={scrolled}>
        <Link to="/app" className="greet" aria-label="Dashboard">
          <span className="avatar" aria-hidden>
            {name.slice(0, 1).toUpperCase()}
          </span>
          <span>
            <strong>Hello, {name.split(' ')[0]}</strong>
            <small>Today {today}</small>
          </span>
        </Link>
        <Link to="/" className="topbar-logo" aria-label="Virasat Shield home">
          <Logo />
        </Link>
        <div className="topbar-actions">
          <RoleSwitcher />
          <button
            className="btn btn-round"
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
          >
            {theme === 'dark' ? <Sun aria-hidden /> : <Moon aria-hidden />}
          </button>
        </div>
      </header>

      <main id="main">
        <AnimatePresence mode="wait">
          <m.div
            key={location.pathname}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
          >
            <Outlet />
          </m.div>
        </AnimatePresence>
      </main>

      <nav className="dock" aria-label="Main">
        {dock.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className="dock-item"
            aria-label={label}
            onPointerEnter={() => preloadRoute(to)}
            onFocus={() => preloadRoute(to)}
          >
            {({ isActive }) => (
              <span className="dock-inner" data-active={isActive}>
                <span className="dock-bubble">
                  <Icon aria-hidden />
                </span>
                <span className="dock-label">{label}</span>
              </span>
            )}
          </NavLink>
        ))}
        <MoreMenu />
      </nav>
    </div>
  )
}
