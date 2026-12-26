import type { ClayIconName } from '../components/ClayIcon'

export type PillarId =
  | 'consent'
  | 'sensitivity'
  | 'privacy'
  | 'access'
  | 'platform'
  | 'attribution'
  | 'misuse'
  | 'incident'

export interface ChecklistItem {
  id: string
  text: string
  why: string
}

export interface Pillar {
  id: PillarId
  name: string
  short: string
  summary: string
  icon: ClayIconName
  /** Card colour role, mapped to tokens in CSS. */
  tone: 'orange' | 'peri' | 'pink' | 'mint' | 'lav' | 'butter' | 'coral' | 'sky'
  items: ChecklistItem[]
}

export const pillars: Pillar[] = [
  {
    id: 'consent',
    name: 'Consent & Ownership',
    short: 'Consent',
    summary: 'Nothing goes online without the knowledge holder saying yes, and the community can always take it back.',
    icon: 'handshake',
    tone: 'orange',
    items: [
      {
        id: 'consent-1',
        text: 'Written or recorded consent is collected before any item is uploaded',
        why: 'An elder agreeing to be recorded is not the same as agreeing to be published worldwide. Consent must cover publishing, specifically.',
      },
      {
        id: 'consent-2',
        text: 'Each consent record notes who gave it, when, and for which uses',
        why: 'When a family later questions an upload, a dated record of who agreed to what settles it in minutes instead of months.',
      },
      {
        id: 'consent-3',
        text: 'The community keeps the right to request removal at any time',
        why: 'Knowledge belongs to the community, not the archive. A removal right is what makes contributors trust you with sensitive material.',
      },
      {
        id: 'consent-4',
        text: 'Consent is explained in the contributor’s own language',
        why: 'A signature on a form someone cannot read is not informed consent. Read it aloud or translate it.',
      },
      {
        id: 'consent-5',
        text: 'Collective consent is sought for community-owned knowledge, not just one person’s',
        why: 'A ritual or medicinal recipe may belong to the whole clan. One member alone may not have the authority to share it.',
      },
    ],
  },
  {
    id: 'sensitivity',
    name: 'Sensitivity Levels',
    short: 'Sensitivity',
    summary: 'Every item is tagged Public, Community-only or Sacred, and sacred items are never public.',
    icon: 'traffic',
    tone: 'peri',
    items: [
      {
        id: 'sens-1',
        text: 'Every item is tagged Public, Community-only, or Sacred/Restricted',
        why: 'Untagged items default to whatever the website does, which is usually “public to the whole internet”.',
      },
      {
        id: 'sens-2',
        text: 'Sacred/Restricted items are never visible to the public or to search engines',
        why: 'Some songs and rituals are only for initiated members. Publishing them can cause real cultural and spiritual harm.',
      },
      {
        id: 'sens-3',
        text: 'Community elders or a cultural committee decide the sensitivity level',
        why: 'Archive staff cannot know every protocol. The people who hold the knowledge are the ones who know its limits.',
      },
      {
        id: 'sens-4',
        text: 'Tags are reviewed when an item’s context changes (season, mourning, festival)',
        why: 'Some knowledge is open at one time of year and closed at another, or closed after a death in the family.',
      },
      {
        id: 'sens-5',
        text: 'Thumbnails and previews of restricted items are hidden, not just the full file',
        why: 'A visible thumbnail of a sacred object already discloses it. Restriction has to cover every preview.',
      },
    ],
  },
  {
    id: 'privacy',
    name: 'Personal Privacy',
    short: 'Privacy',
    summary: 'Strip location data, blur faces when needed, and never publish where people live.',
    icon: 'eye',
    tone: 'pink',
    items: [
      {
        id: 'priv-1',
        text: 'EXIF/GPS metadata is stripped from every photo before upload',
        why: 'A phone photo can carry the exact coordinates of an elder’s home, accurate to a few metres.',
      },
      {
        id: 'priv-2',
        text: 'Faces are blurred when the person has not consented to be shown',
        why: 'Children, bystanders and people in mourning appear in festival photos without ever agreeing to it.',
      },
      {
        id: 'priv-3',
        text: 'Home addresses, phone numbers and ID numbers are never published',
        why: 'These enable fraud and harassment, and under India’s DPDP Act 2023 you are responsible for protecting them.',
      },
      {
        id: 'priv-4',
        text: 'Only the personal data the archive truly needs is collected',
        why: 'Data you never collect can never leak. Data minimisation is the cheapest security control there is.',
      },
      {
        id: 'priv-5',
        text: 'File names and captions do not reveal private details',
        why: '“Grandmother_Sita_house_Khunti.jpg” leaks as much as GPS does. Check names, captions and transcripts too.',
      },
    ],
  },
  {
    id: 'access',
    name: 'Access Control',
    short: 'Access',
    summary: 'Strong unique passwords, 2FA on every admin, and the least access each role needs.',
    icon: 'key',
    tone: 'mint',
    items: [
      {
        id: 'acc-1',
        text: 'Every admin account uses a strong, unique password',
        why: 'Reused passwords are the most common way small websites are taken over, through leaks from other sites.',
      },
      {
        id: 'acc-2',
        text: 'Two-factor authentication (2FA) is on for all admin accounts',
        why: '2FA stops almost all password-only attacks, even when a password has already leaked.',
      },
      {
        id: 'acc-3',
        text: 'Separate roles exist: Admin, Contributor, Viewer',
        why: 'A volunteer who uploads songs does not need the power to delete the whole archive.',
      },
      {
        id: 'acc-4',
        text: 'Each person gets the least access their work needs',
        why: 'Least privilege limits the damage when any one account is compromised or misused.',
      },
      {
        id: 'acc-5',
        text: 'Accounts are removed when volunteers or staff leave',
        why: 'Forgotten accounts of former members are open doors nobody is watching.',
      },
    ],
  },
  {
    id: 'platform',
    name: 'Platform Security',
    short: 'Platform',
    summary: 'HTTPS everywhere, timely updates, and backups that follow the 3-2-1 rule.',
    icon: 'server',
    tone: 'lav',
    items: [
      {
        id: 'plat-1',
        text: 'The whole site is served over HTTPS',
        why: 'Without HTTPS, passwords and uploads travel in plain text that anyone on the same network can read.',
      },
      {
        id: 'plat-2',
        text: 'The CMS, plugins and server are updated regularly',
        why: 'Most website defacements use old, publicly known bugs in plugins that were never updated.',
      },
      {
        id: 'plat-3',
        text: 'Backups follow 3-2-1: 3 copies, 2 different media, 1 offsite',
        why: 'Recordings of elders cannot be re-made. A single failed disk or ransomware attack should never be the end of them.',
      },
      {
        id: 'plat-4',
        text: 'Restoring from backup has actually been tested',
        why: 'A backup that has never been restored is a hope, not a backup.',
      },
      {
        id: 'plat-5',
        text: 'Unused plugins, themes and test pages are removed',
        why: 'Every extra component is more code that can have a vulnerability.',
      },
    ],
  },
  {
    id: 'attribution',
    name: 'Attribution & Licensing',
    short: 'Attribution',
    summary: 'Credit the community and the people on every item, with a clear licence and TK Labels.',
    icon: 'tag',
    tone: 'butter',
    items: [
      {
        id: 'attr-1',
        text: 'Every item credits the community and the individual knowledge holders',
        why: 'Credit is part of respect, and it also leaves a public record of where the knowledge came from.',
      },
      {
        id: 'attr-2',
        text: 'Every item carries a clear licence or usage statement',
        why: 'Without a licence, visitors guess. Most guess “free to use”.',
      },
      {
        id: 'attr-3',
        text: 'Local Contexts TK Labels mark cultural protocols (e.g. TK Attribution, TK Non-Commercial)',
        why: 'TK Labels are the international standard for showing how traditional knowledge may be used, made with indigenous communities.',
      },
      {
        id: 'attr-4',
        text: 'Traditional medicine and ecological knowledge is documented as prior art',
        why: 'India’s turmeric and neem patent cases were overturned because the knowledge was proven to be old and public. That is why TKDL exists.',
      },
    ],
  },
  {
    id: 'misuse',
    name: 'Misuse Prevention',
    short: 'Misuse',
    summary: 'Watermark, block bulk downloads and AI scrapers, and watch for your content elsewhere.',
    icon: 'shield',
    tone: 'coral',
    items: [
      {
        id: 'mis-1',
        text: 'Images and videos carry a visible watermark with the archive name',
        why: 'A watermark makes uncredited reuse obvious and traceable.',
      },
      {
        id: 'mis-2',
        text: 'Bulk downloads are blocked and rate limits are in place',
        why: 'One script can copy an entire archive in an hour. Rate limits make that slow and noticeable.',
      },
      {
        id: 'mis-3',
        text: 'robots.txt blocks AI crawlers (e.g. GPTBot, CCBot, Google-Extended)',
        why: 'Community songs and stories should not become AI training data without the community’s permission.',
      },
      {
        id: 'mis-4',
        text: 'Someone periodically searches for archive content being reused elsewhere',
        why: 'Remixed folk songs sold without credit, and deepfakes of elders, are found by looking for them.',
      },
    ],
  },
  {
    id: 'incident',
    name: 'Incident Response',
    short: 'Incidents',
    summary: 'A written takedown process, named contacts, and clear timelines for leaks and complaints.',
    icon: 'siren',
    tone: 'sky',
    items: [
      {
        id: 'inc-1',
        text: 'A written takedown process exists and is published on the site',
        why: 'When something sacred leaks, every hour counts. A process written in advance removes the guesswork.',
      },
      {
        id: 'inc-2',
        text: 'Named contacts: who decides, who acts, who informs the community',
        why: 'In a crisis, “someone should do something” means nobody does.',
      },
      {
        id: 'inc-3',
        text: 'Takedown requests are answered within 24 hours, acted on within 72',
        why: 'Fast response limits how far content spreads and shows the community their trust was not misplaced.',
      },
      {
        id: 'inc-4',
        text: 'Every incident is logged with what happened and what changed after',
        why: 'An incident log turns one painful mistake into a rule that prevents the next one.',
      },
      {
        id: 'inc-5',
        text: 'Data breaches are reported to affected people and authorities as the DPDP Act requires',
        why: 'India’s DPDP Act 2023 requires informing the Data Protection Board and affected people after a personal-data breach.',
      },
    ],
  },
]

export const allItemIds = pillars.flatMap((p) => p.items.map((i) => i.id))
export const totalItems = allItemIds.length
