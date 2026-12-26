// Fixed, synthetic security-scan report shown after the scan animation.

export type ScanStatus = 'pass' | 'warn' | 'fail'

export interface ScanCheck {
  id: string
  label: string
  probe: string
  status: ScanStatus
  finding: string
  fix: string
}

export const scanTarget = 'archive.khuntiheritage.org'

export const scanChecks: ScanCheck[] = [
  {
    id: 'https',
    label: 'HTTPS & certificate',
    probe: 'Checking TLS certificate and redirects',
    status: 'pass',
    finding: 'Valid certificate until 14 Mar 2027. All HTTP traffic redirects to HTTPS.',
    fix: 'Nothing to do. Auto-renewal is on.',
  },
  {
    id: '2fa',
    label: 'Admin two-factor login',
    probe: 'Auditing admin accounts',
    status: 'warn',
    finding: '2 of 5 admin accounts do not have 2FA turned on.',
    fix: 'Ask both admins to enable an authenticator app this week, then make 2FA required for the Admin role.',
  },
  {
    id: 'backup',
    label: 'Backups (3-2-1 rule)',
    probe: 'Looking for recent backups',
    status: 'fail',
    finding: 'Last backup was 46 days ago, and it is stored on the same server as the site.',
    fix: 'Schedule a daily backup, keep a second copy on an external drive, and a third copy offsite or in cloud storage.',
  },
  {
    id: 'plugin',
    label: 'Software & plugins',
    probe: 'Comparing plugin versions',
    status: 'warn',
    finding: 'The “Gallery Lightbox” plugin is 3 versions behind and has a known security bug.',
    fix: 'Update the plugin today, or remove it if a built-in gallery can replace it.',
  },
  {
    id: 'robots',
    label: 'AI-scraper rules (robots.txt)',
    probe: 'Reading robots.txt',
    status: 'pass',
    finding: 'GPTBot, CCBot, Google-Extended and PerplexityBot are disallowed. Rate limit of 60 requests/minute is active.',
    fix: 'Nothing to do. Re-check every few months as new crawlers appear.',
  },
  {
    id: 'exposure',
    label: 'Restricted items exposed',
    probe: 'Crawling public pages for restricted items',
    status: 'pass',
    finding: 'No Sacred or Community-only items or thumbnails are reachable without login.',
    fix: 'Nothing to do.',
  },
]
