// Page chunk loaders, shared by the router (React.lazy) and by links that preload on hover/focus.
// Calling a loader twice is free: the browser caches the module after the first import.
export const routes = {
  landing: () => import('./pages/Landing'),
  login: () => import('./pages/Login'),
  dashboard: () => import('./pages/Dashboard'),
  checklist: () => import('./pages/Checklist'),
  tools: () => import('./pages/Tools'),
  sensitivity: () => import('./pages/tools/SensitivityTool'),
  metadata: () => import('./pages/tools/MetadataTool'),
  password: () => import('./pages/tools/PasswordTool'),
  consent: () => import('./pages/tools/ConsentTool'),
  library: () => import('./pages/Library'),
  scan: () => import('./pages/Scan'),
  activity: () => import('./pages/Activity'),
  incident: () => import('./pages/Incident'),
  infographic: () => import('./pages/Infographic'),
  about: () => import('./pages/About'),
  notFound: () => import('./pages/NotFound'),
}

const byPath: Record<string, () => Promise<unknown>> = {
  '/app': routes.dashboard,
  '/app/checklist': routes.checklist,
  '/app/tools': routes.tools,
  '/app/library': routes.library,
  '/app/scan': routes.scan,
  '/app/activity': routes.activity,
  '/app/incident': routes.incident,
  '/app/infographic': routes.infographic,
  '/app/about': routes.about,
}

export function preloadRoute(path: string) {
  void byPath[path]?.()
}
