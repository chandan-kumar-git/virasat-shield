import { useRef, useState } from 'react'
import { Printer, FileDown, Check } from 'lucide-react'
import { ToolHeader } from '../../components/ToolHeader'
import { Logo } from '../../components/Logo'
import { levelLabels } from '../../components/LevelBadge'
import { useAppState } from '../../lib/app-state'
import { downloadA4Pdf, printNode, isNativeApp } from '../../lib/export'
import { useFitScale } from '../../hooks/useFitScale'
import type { Sensitivity, ItemType } from '../../data/library'
import './ConsentTool.css'

const itemTypes: ItemType[] = ['Song', 'Oral history', 'Medicine', 'Photo', 'Ritual', 'Story']

const useOptions = [
  { id: 'archive', label: 'Keep in the community archive' },
  { id: 'members', label: 'Show to registered community members' },
  { id: 'public', label: 'Show publicly on the website' },
  { id: 'education', label: 'Use in schools and education' },
  { id: 'research', label: 'Use in academic research, with credit' },
  { id: 'social', label: 'Share on social media' },
  { id: 'commercial', label: 'Commercial use (sale, ads, music apps)' },
  { id: 'ai', label: 'Use to train AI systems' },
]

const today = new Date().toISOString().slice(0, 10)

export default function ConsentTool() {
  const { logActivity } = useAppState()
  const [form, setForm] = useState({
    contributor: '',
    community: '',
    title: '',
    type: 'Oral history' as ItemType,
    level: 'community' as Sensitivity,
    date: today,
    language: 'Hindi',
    witness: '',
    uses: ['archive', 'members'] as string[],
    removal: true,
  })
  const [exporting, setExporting] = useState(false)
  const docRef = useRef<HTMLDivElement>(null)
  const { wrapRef, scale, height } = useFitScale(docRef, 794)

  const set = <K extends keyof typeof form>(k: K, v: (typeof form)[K]) => setForm((f) => ({ ...f, [k]: v }))
  const toggleUse = (id: string) => set('uses', form.uses.includes(id) ? form.uses.filter((u) => u !== id) : [...form.uses, id])

  const blank = (v: string, w = '14ch') => (v.trim() ? v : <span className="doc-blank" style={{ minWidth: w }} />)
  const dateText = form.date
    ? new Date(form.date + 'T00:00').toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })
    : ''
  const publicWithSacred = form.level === 'sacred' && (form.uses.includes('public') || form.uses.includes('social'))

  const record = () =>
    logActivity(
      'consent',
      `Consent form prepared for “${form.title || 'untitled item'}” (${form.contributor || 'unnamed contributor'})`,
    )

  const onPdf = async () => {
    if (!docRef.current) return
    setExporting(true)
    try {
      await downloadA4Pdf(docRef.current, `consent-${(form.title || 'item').toLowerCase().replace(/[^a-z0-9]+/g, '-')}.pdf`)
      record()
    } finally {
      setExporting(false)
    }
  }

  return (
    <div className="page">
      <ToolHeader
        title="Consent Form Generator"
        icon="doc"
        badge="Print or save as PDF"
        lede="Record exactly what a knowledge holder agreed to, before anything is uploaded. The form includes the right to withdraw, a witness line, and a thumbprint box."
      />

      <div className="consent-layout">
        <form className="clay clay-pad consent-form" onSubmit={(e) => e.preventDefault()}>
          <div className="consent-row">
            <div className="field">
              <label className="field-label" htmlFor="c-name">
                Contributor name
              </label>
              <input
                id="c-name"
                className="input"
                value={form.contributor}
                onChange={(e) => set('contributor', e.target.value)}
                placeholder="e.g. Sita Kerketta"
              />
            </div>
            <div className="field">
              <label className="field-label" htmlFor="c-comm">
                Community / village
              </label>
              <input
                id="c-comm"
                className="input"
                value={form.community}
                onChange={(e) => set('community', e.target.value)}
                placeholder="e.g. Kharia, Simdega"
              />
            </div>
          </div>
          <div className="field">
            <label className="field-label" htmlFor="c-title">
              Item title
            </label>
            <input
              id="c-title"
              className="input"
              value={form.title}
              onChange={(e) => set('title', e.target.value)}
              placeholder="e.g. Seed-saving traditions"
            />
          </div>
          <div className="consent-row">
            <div className="field">
              <label className="field-label" htmlFor="c-type">
                Item type
              </label>
              <select id="c-type" className="select" value={form.type} onChange={(e) => set('type', e.target.value as ItemType)}>
                {itemTypes.map((t) => (
                  <option key={t}>{t}</option>
                ))}
              </select>
            </div>
            <div className="field">
              <label className="field-label" htmlFor="c-date">
                Date
              </label>
              <input id="c-date" type="date" className="input" value={form.date} onChange={(e) => set('date', e.target.value)} />
            </div>
          </div>
          <fieldset className="field consent-fieldset">
            <legend className="field-label">Sensitivity level</legend>
            <div className="segmented">
              {(['public', 'community', 'sacred'] as Sensitivity[]).map((l) => (
                <button type="button" key={l} aria-pressed={form.level === l} onClick={() => set('level', l)}>
                  {levelLabels[l]}
                </button>
              ))}
            </div>
          </fieldset>
          <fieldset className="field consent-fieldset">
            <legend className="field-label">Allowed uses</legend>
            <div className="consent-uses">
              {useOptions.map((u) => (
                <label key={u.id} className="check-pill">
                  <input type="checkbox" checked={form.uses.includes(u.id)} onChange={() => toggleUse(u.id)} />
                  <span className="box" aria-hidden>
                    <Check />
                  </span>
                  {u.label}
                </label>
              ))}
            </div>
            {publicWithSacred && (
              <p className="form-error" role="alert">
                A Sacred item should not be allowed on the public website or social media. Untick those uses unless the knowledge
                holders explicitly want it.
              </p>
            )}
          </fieldset>
          <div className="consent-row">
            <div className="field">
              <label className="field-label" htmlFor="c-lang">
                Explained in language
              </label>
              <input id="c-lang" className="input" value={form.language} onChange={(e) => set('language', e.target.value)} />
            </div>
            <div className="field">
              <label className="field-label" htmlFor="c-wit">
                Witness name
              </label>
              <input
                id="c-wit"
                className="input"
                value={form.witness}
                onChange={(e) => set('witness', e.target.value)}
                placeholder="Optional"
              />
            </div>
          </div>
          <label className="check-pill">
            <input type="checkbox" checked={form.removal} onChange={(e) => set('removal', e.target.checked)} />
            <span className="box" aria-hidden>
              <Check />
            </span>
            Include the right-to-withdraw clause (recommended)
          </label>
        </form>

        <div className="consent-preview-col">
          <div className="consent-actions">
            {!isNativeApp && (
              <button
                className="btn btn-ink"
                onClick={() => {
                  record()
                  if (docRef.current) printNode(docRef.current)
                }}
              >
                <Printer aria-hidden /> Print
              </button>
            )}
            <button className="btn btn-primary" onClick={onPdf} disabled={exporting}>
              {exporting ? <span className="spinner" aria-hidden /> : <FileDown aria-hidden />} Download PDF
            </button>
          </div>

          <div className="consent-paper-wrap" ref={wrapRef} style={{ height }}>
            <div className="consent-doc" ref={docRef} data-export-root style={{ transform: `scale(${scale})` }}>
              <header className="doc-head">
                <Logo />
                <div>
                  <strong>Consent to Record and Archive</strong>
                  <span>Community heritage archive · Form CF-1</span>
                </div>
              </header>

              <p className="doc-lead">
                I, <b>{blank(form.contributor, '18ch')}</b>, of <b>{blank(form.community, '16ch')}</b>, agree that the{' '}
                {form.type.toLowerCase()} titled <b>“{blank(form.title, '20ch')}”</b> may be recorded and kept by the archive
                under the conditions below. This form was explained to me in <b>{blank(form.language, '8ch')}</b>.
              </p>

              <div className="doc-level" data-level={form.level}>
                <span>Sensitivity level</span>
                <strong>{levelLabels[form.level]}</strong>
                <small>
                  {form.level === 'public' && 'May be seen by anyone, with credit to me and my community.'}
                  {form.level === 'community' && 'Only registered members of my community may see it.'}
                  {form.level === 'sacred' && 'Restricted. Never public. Only people named by the community may access it.'}
                </small>
              </div>

              <h2 className="doc-h">I allow these uses</h2>
              <ul className="doc-uses">
                {useOptions.map((u) => {
                  const on = form.uses.includes(u.id)
                  return (
                    <li key={u.id} data-on={on}>
                      <span className="doc-box">{on ? '✓' : ''}</span>
                      <span>{u.label}</span>
                      <em>{on ? 'Allowed' : 'Not allowed'}</em>
                    </li>
                  )
                })}
              </ul>

              {form.removal && (
                <>
                  <h2 className="doc-h">My right to withdraw</h2>
                  <p className="doc-clause">
                    I, or my community’s authorised representatives, may ask for this item to be removed or restricted at any
                    time, without giving a reason. The archive will reply within 24 hours, restrict access within 72 hours, and
                    delete it from all copies and backups within 30 days. The knowledge remains the property of my community; this
                    consent does not transfer ownership.
                  </p>
                </>
              )}

              <div className="doc-signs">
                <div>
                  <span className="doc-line" />
                  <small>Contributor signature</small>
                </div>
                <div className="doc-thumb">
                  <span />
                  <small>or thumbprint</small>
                </div>
                <div>
                  <span className="doc-line">{form.witness}</span>
                  <small>Witness name & signature</small>
                </div>
                <div>
                  <span className="doc-line" />
                  <small>Archive representative</small>
                </div>
              </div>
              <footer className="doc-foot">
                <span>Date: {dateText || '__________'}</span>
                <span>Keep one copy with the contributor and one with the archive.</span>
              </footer>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
