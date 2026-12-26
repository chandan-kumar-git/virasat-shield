export interface Reference {
  id: string
  name: string
  kind: string
  body: string
  points?: { term: string; text: string }[]
  url: string
}

export const references: Reference[] = [
  {
    id: 'care',
    name: 'CARE Principles for Indigenous Data Governance',
    kind: 'Global Indigenous Data Alliance, 2019',
    body: 'A people-and-purpose companion to the FAIR data principles. Data about indigenous peoples should serve them, and they should control it.',
    points: [
      { term: 'Collective benefit', text: 'Data ecosystems are designed so communities benefit from their own data.' },
      { term: 'Authority to control', text: 'Communities have the right to govern how their data and knowledge are used.' },
      { term: 'Responsibility', text: 'Those working with the data share how it supports self-determination.' },
      { term: 'Ethics', text: 'Rights and wellbeing of the people come first across the data lifecycle.' },
    ],
    url: 'https://www.gida-global.org/care',
  },
  {
    id: 'dpdp',
    name: 'Digital Personal Data Protection Act, 2023',
    kind: 'Government of India',
    body: 'India’s data protection law. Archives that hold names, photos, voices or contact details of people are “data fiduciaries”: they need consent for a stated purpose, must protect the data, honour erasure requests, and report breaches to the Data Protection Board and to the people affected.',
    url: 'https://www.meity.gov.in/data-protection-framework',
  },
  {
    id: 'tkdl',
    name: 'Traditional Knowledge Digital Library (TKDL)',
    kind: 'CSIR, India, since 2001',
    body: 'Created after India fought patents on turmeric (wound healing, revoked 1997) and neem (antifungal, revoked 2000) by proving the knowledge was centuries old. TKDL documents traditional medicine as prior art in patent-examiner languages, so it cannot be patented again by outsiders.',
    url: 'https://www.tkdl.res.in',
  },
  {
    id: 'mukurtu',
    name: 'Mukurtu CMS',
    kind: 'Open-source archive platform',
    body: 'A free content-management system built with indigenous communities. Its cultural protocols let a community decide, item by item, who may see what: by family, gender, season or initiation. Virasat Shield’s three sensitivity levels are a simplified version of this idea.',
    url: 'https://mukurtu.org',
  },
  {
    id: 'tk',
    name: 'Local Contexts TK Labels',
    kind: 'Local Contexts',
    body: 'Traditional Knowledge Labels are tags a community attaches to its material to show cultural rules of use, such as TK Attribution, TK Non-Commercial, TK Community Use Only or TK Secret/Sacred. They work alongside a normal copyright licence.',
    url: 'https://localcontexts.org/labels/traditional-knowledge-labels/',
  },
]

export const author = {
  name: 'Chandan Kumar',
  program: 'B.Tech CSE',
  university: 'Manav Rachna University',
  course: 'Cybersecurity, Privacy, and Digital Responsibility',
  task: 'Prepare digital-safety guidelines for an online archive containing cultural or community knowledge.',
}
