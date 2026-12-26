import { StrictMode, Suspense, lazy, type ReactNode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, Navigate, RouterProvider } from 'react-router'
import { LazyMotion, MotionConfig, domAnimation } from 'motion/react'
import '@fontsource-variable/bricolage-grotesque'
import '@fontsource-variable/onest'
import './styles/tokens.css'
import './styles/base.css'
import './styles/components.css'
import { AppStateProvider, useAppState } from './lib/app-state'
import { AppShell } from './components/AppShell'
import { PageLoader } from './components/PageLoader'
import { routes } from './routes'

const Landing = lazy(routes.landing)
const Login = lazy(routes.login)
const Dashboard = lazy(routes.dashboard)
const Checklist = lazy(routes.checklist)
const Tools = lazy(routes.tools)
const SensitivityTool = lazy(routes.sensitivity)
const MetadataTool = lazy(routes.metadata)
const PasswordTool = lazy(routes.password)
const ConsentTool = lazy(routes.consent)
const Library = lazy(routes.library)
const Scan = lazy(routes.scan)
const Activity = lazy(routes.activity)
const Incident = lazy(routes.incident)
const Infographic = lazy(routes.infographic)
const About = lazy(routes.about)
const NotFound = lazy(routes.notFound)

function page(node: ReactNode) {
  return <Suspense fallback={<PageLoader />}>{node}</Suspense>
}

function RequireUser({ children }: { children: ReactNode }) {
  const { userName } = useAppState()
  return userName ? children : <Navigate to="/login" replace />
}

const router = createBrowserRouter([
  { path: '/', element: page(<Landing />) },
  { path: '/login', element: page(<Login />) },
  {
    path: '/app',
    element: (
      <RequireUser>
        <AppShell />
      </RequireUser>
    ),
    children: [
      { index: true, element: page(<Dashboard />) },
      { path: 'checklist', element: page(<Checklist />) },
      { path: 'tools', element: page(<Tools />) },
      { path: 'tools/sensitivity', element: page(<SensitivityTool />) },
      { path: 'tools/metadata', element: page(<MetadataTool />) },
      { path: 'tools/password', element: page(<PasswordTool />) },
      { path: 'tools/consent', element: page(<ConsentTool />) },
      { path: 'library', element: page(<Library />) },
      { path: 'scan', element: page(<Scan />) },
      { path: 'activity', element: page(<Activity />) },
      { path: 'incident', element: page(<Incident />) },
      { path: 'infographic', element: page(<Infographic />) },
      { path: 'about', element: page(<About />) },
    ],
  },
  { path: '*', element: page(<NotFound />) },
])

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AppStateProvider>
      {/* LazyMotion + `m` components ship only the DOM animation features this app uses. */}
      <LazyMotion features={domAnimation} strict>
        <MotionConfig reducedMotion="user">
          <RouterProvider router={router} />
        </MotionConfig>
      </LazyMotion>
    </AppStateProvider>
  </StrictMode>,
)
