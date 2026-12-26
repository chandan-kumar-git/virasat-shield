import { useCallback, useEffect, useRef, useState, type DragEvent } from 'react'
import { m } from 'motion/react'
import { ImageUp, Download, MapPin, Camera, Clock, UserRound, ShieldCheck, ExternalLink, TriangleAlert, RotateCcw } from 'lucide-react'
import { ToolHeader } from '../../components/ToolHeader'
import { ClayIcon } from '../../components/ClayIcon'
import { useAppState } from '../../lib/app-state'
import { downloadBlob } from '../../lib/export'
import './MetadataTool.css'

type Meta = Record<string, unknown>

interface Scan {
  file: File
  url: string
  meta: Meta | null
  fieldCount: number
  gps: { lat: number; lon: number; alt?: number } | null
}

interface Cleaned {
  blob: Blob
  name: string
  fieldsLeft: number
}

const SAMPLE = '/samples/village-festival.jpg'

function fmt(v: unknown): string {
  if (v instanceof Date) return v.toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' })
  if (Array.isArray(v)) return v.join(', ')
  if (typeof v === 'number') return Number.isInteger(v) ? String(v) : v.toFixed(2)
  if (v && typeof v === 'object') return '[data]'
  return String(v)
}

async function readMeta(file: Blob): Promise<{ meta: Meta | null; count: number }> {
  const exifr = (await import('exifr')).default
  try {
    const meta = (await exifr.parse(file, { tiff: true, exif: true, gps: true, xmp: true, iptc: true, ifd1: false, mergeOutput: true })) as Meta | undefined
    if (!meta) return { meta: null, count: 0 }
    const count = Object.values(meta).filter((v) => v !== undefined && v !== null && !(v instanceof Uint8Array)).length
    return { meta, count }
  } catch {
    return { meta: null, count: 0 }
  }
}

export default function MetadataTool() {
  const { logActivity } = useAppState()
  const [scan, setScan] = useState<Scan | null>(null)
  const [cleaned, setCleaned] = useState<Cleaned | null>(null)
  const [busy, setBusy] = useState<'reading' | 'stripping' | null>(null)
  const [error, setError] = useState('')
  const [dragging, setDragging] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => () => {
    if (scan) URL.revokeObjectURL(scan.url)
  }, [scan])

  const analyse = useCallback(async (file: File) => {
    if (!file.type.startsWith('image/')) {
      setError('That file is not an image. Choose a JPEG, PNG, WebP or TIFF photo.')
      return
    }
    setError('')
    setCleaned(null)
    setBusy('reading')
    const { meta, count } = await readMeta(file)
    const lat = meta?.latitude
    const lon = meta?.longitude
    setScan({
      file,
      url: URL.createObjectURL(file),
      meta,
      fieldCount: count,
      gps: typeof lat === 'number' && typeof lon === 'number' ? { lat, lon, alt: meta?.GPSAltitude as number | undefined } : null,
    })
    setBusy(null)
  }, [])

  const loadSample = async () => {
    setBusy('reading')
    try {
      const res = await fetch(SAMPLE)
      const blob = await res.blob()
      await analyse(new File([blob], 'village-festival.jpg', { type: 'image/jpeg' }))
    } catch {
      setBusy(null)
      setError('The sample photo could not be loaded. Try uploading your own.')
    }
  }

  const strip = async () => {
    if (!scan) return
    setBusy('stripping')
    try {
      const bitmap = await createImageBitmap(scan.file)
      const canvas = document.createElement('canvas')
      canvas.width = bitmap.width
      canvas.height = bitmap.height
      canvas.getContext('2d')!.drawImage(bitmap, 0, 0)
      bitmap.close()
      const type = scan.file.type === 'image/png' ? 'image/png' : 'image/jpeg'
      const blob = await new Promise<Blob>((resolve, reject) =>
        canvas.toBlob((b) => (b ? resolve(b) : reject(new Error('encode'))), type, 0.92),
      )
      const { count } = await readMeta(blob)
      const base = scan.file.name.replace(/\.[^.]+$/, '')
      const name = `${base}-clean.${type === 'image/png' ? 'png' : 'jpg'}`
      setCleaned({ blob, name, fieldsLeft: count })
      await downloadBlob(blob, name)
      logActivity('upload', `Metadata stripped from “${scan.file.name}” (${scan.fieldCount} fields removed${scan.gps ? ', including GPS' : ''})`)
    } catch {
      setError('This image format could not be re-encoded in the browser. Convert it to JPEG first.')
    }
    setBusy(null)
  }

  const onDrop = (e: DragEvent) => {
    e.preventDefault()
    setDragging(false)
    const f = e.dataTransfer.files[0]
    if (f) analyse(f)
  }

  const tags = scan?.meta
  const groups = tags
    ? [
        {
          icon: Camera,
          title: 'Device',
          rows: [
            ['Make', tags.Make],
            ['Model', tags.Model],
            ['Lens', tags.LensModel],
            ['Software', tags.Software],
            ['Aperture', tags.FNumber ? `f/${fmt(tags.FNumber)}` : undefined],
            ['ISO', tags.ISO ?? tags.ISOSpeedRatings],
          ],
        },
        {
          icon: Clock,
          title: 'Time',
          rows: [
            ['Taken', tags.DateTimeOriginal],
            ['Modified', tags.ModifyDate ?? tags.DateTime],
          ],
        },
        {
          icon: UserRound,
          title: 'People & rights',
          rows: [
            ['Artist', tags.Artist],
            ['Copyright', tags.Copyright],
            ['Creator', tags.creator],
          ],
        },
      ].map((g) => ({ ...g, rows: g.rows.filter(([, v]) => v !== undefined && v !== null && v !== '') }))
    : []

  return (
    <div className="page">
      <ToolHeader
        title="Photo Metadata Scanner"
        icon="camera"
        badge="Runs on your device · nothing uploaded"
        lede="Phone photos carry hidden data: the exact GPS location, the time, the phone model, sometimes a name. See what yours reveals, then download a clean copy."
      />

      <div className="tool-grid">
        <div className="meta-left">
          <div
            className="dropzone clay"
            data-dragging={dragging}
            onDragOver={(e) => {
              e.preventDefault()
              setDragging(true)
            }}
            onDragLeave={() => setDragging(false)}
            onDrop={onDrop}
          >
            {scan ? (
              <img src={scan.url} alt={`Preview of ${scan.file.name}`} className="meta-preview" />
            ) : (
              <ClayIcon name="camera" size={110} />
            )}
            <p className="dropzone-title">{scan ? scan.file.name : 'Drop a photo here'}</p>
            <p className="field-hint">JPEG, PNG, WebP or TIFF. The file never leaves this browser.</p>
            <div className="dropzone-actions">
              <button className="btn btn-primary btn-sm" onClick={() => inputRef.current?.click()} disabled={busy !== null}>
                <ImageUp aria-hidden /> {scan ? 'Choose another' : 'Choose a photo'}
              </button>
              <button className="btn btn-sm" onClick={loadSample} disabled={busy !== null}>
                Use sample photo
              </button>
            </div>
            <input
              ref={inputRef}
              type="file"
              accept="image/*"
              className="sr-only"
              tabIndex={-1}
              aria-hidden
              onChange={(e) => {
                const f = e.target.files?.[0]
                if (f) analyse(f)
                e.target.value = ''
              }}
            />
          </div>
          {error && (
            <p className="form-error" role="alert" style={{ marginTop: 14 }}>
              {error}
            </p>
          )}
        </div>

        <div aria-live="polite">
          {busy === 'reading' && (
            <div className="clay empty">
              <span className="spinner" style={{ color: 'var(--lav-deep)' }} />
              <p>Reading hidden metadata…</p>
            </div>
          )}

          {!scan && busy !== 'reading' && (
            <div className="clay empty">
              <ClayIcon name="eye" size={110} />
              <h2 className="section-title" style={{ margin: 0 }}>
                What a photo gives away
              </h2>
              <p style={{ maxWidth: '44ch' }}>
                Choose a photo, or use the sample festival photo. It was taken with GPS on, the way most phones save
                pictures by default.
              </p>
            </div>
          )}

          {scan && busy !== 'reading' && (
            <m.div className="meta-report" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
              {scan.gps ? (
                <section className="gps-card">
                  <div className="gps-pin" aria-hidden>
                    <MapPin />
                  </div>
                  <div>
                    <h2>
                      <TriangleAlert aria-hidden /> Exact location found
                    </h2>
                    <p className="gps-coords tabular">
                      {scan.gps.lat.toFixed(5)}, {scan.gps.lon.toFixed(5)}
                      {typeof scan.gps.alt === 'number' && ` · ${Math.round(scan.gps.alt)} m altitude`}
                    </p>
                    <p>
                      Anyone who downloads this photo can see where it was taken, to within a few metres. If it was
                      taken at someone’s home, that home is now public.
                    </p>
                    <a
                      className="gps-link"
                      href={`https://www.openstreetmap.org/?mlat=${scan.gps.lat}&mlon=${scan.gps.lon}#map=15/${scan.gps.lat}/${scan.gps.lon}`}
                      target="_blank"
                      rel="noreferrer"
                    >
                      See it on a map <ExternalLink aria-hidden />
                    </a>
                  </div>
                </section>
              ) : (
                <section className="gps-card gps-safe">
                  <div className="gps-pin" aria-hidden>
                    <ShieldCheck />
                  </div>
                  <div>
                    <h2>No GPS location</h2>
                    <p>This photo does not reveal where it was taken.</p>
                  </div>
                </section>
              )}

              <section className="clay meta-fields">
                <div className="meta-fields-head">
                  <h2 className="section-title" style={{ margin: 0 }}>
                    Hidden fields
                  </h2>
                  <span className="chip tabular">{scan.fieldCount} found</span>
                </div>
                {groups.every((g) => g.rows.length === 0) && <p className="field-hint">No camera, time or author fields.</p>}
                {groups
                  .filter((g) => g.rows.length)
                  .map((g) => (
                    <div key={g.title} className="meta-group">
                      <h3>
                        <g.icon aria-hidden /> {g.title}
                      </h3>
                      <dl>
                        {g.rows.map(([k, v]) => (
                          <div key={String(k)}>
                            <dt>{String(k)}</dt>
                            <dd>{fmt(v)}</dd>
                          </div>
                        ))}
                      </dl>
                    </div>
                  ))}
                <div className="meta-strip">
                  <button className="btn btn-ink" onClick={strip} disabled={busy !== null || scan.fieldCount === 0}>
                    {busy === 'stripping' ? <span className="spinner" aria-hidden /> : <Download aria-hidden />}
                    Strip metadata & download
                  </button>
                  {scan.fieldCount === 0 && <span className="field-hint">Already clean. Nothing to strip.</span>}
                </div>
                {cleaned && (
                  <div className="meta-clean" role="status">
                    <ClayIcon name="check" size={56} />
                    <div>
                      <strong>Clean copy downloaded</strong>
                      <p>
                        Re-checked “{cleaned.name}”: <span className="tabular">{cleaned.fieldsLeft}</span> metadata fields
                        left, {(cleaned.blob.size / 1024).toFixed(0)} KB.{' '}
                        <button className="link-inline" onClick={() => downloadBlob(cleaned.blob, cleaned.name)}>
                          Download again
                        </button>
                      </p>
                    </div>
                  </div>
                )}
              </section>
              <button
                className="btn btn-ghost btn-sm"
                onClick={() => {
                  setScan(null)
                  setCleaned(null)
                }}
              >
                <RotateCcw aria-hidden /> Start over
              </button>
            </m.div>
          )}
        </div>
      </div>
    </div>
  )
}
