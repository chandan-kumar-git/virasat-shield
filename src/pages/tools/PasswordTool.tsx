import { useDeferredValue, useEffect, useState } from 'react'
import { Eye, EyeOff, Lock, WifiOff, Lightbulb, TriangleAlert, Dices } from 'lucide-react'
import type { ZxcvbnFactory } from '@zxcvbn-ts/core'
import { ToolHeader } from '../../components/ToolHeader'
import './PasswordTool.css'

type Result = ReturnType<ZxcvbnFactory['check']>

let factoryPromise: Promise<ZxcvbnFactory> | null = null
function loadZxcvbn() {
  factoryPromise ??= Promise.all([
    import('@zxcvbn-ts/core'),
    import('@zxcvbn-ts/language-common'),
    import('@zxcvbn-ts/language-en'),
  ]).then(
    ([core, common, en]) =>
      new core.ZxcvbnFactory({
        dictionary: {
          ...common.dictionary,
          ...en.dictionary,
          // Local words people often build archive passwords from.
          archive: ['virasat', 'heritage', 'archive', 'jharkhand', 'ranchi', 'khunti', 'sarhul', 'karma', 'sohrai', 'munda', 'santhal', 'oraon', 'admin', 'village'],
        },
        graphs: common.adjacencyGraphs,
        translations: en.translations,
      }),
  )
  return factoryPromise
}

const levels = [
  { label: 'Very weak', tone: 'var(--sacred)' },
  { label: 'Weak', tone: 'var(--coral)' },
  { label: 'Fair', tone: 'var(--orange)' },
  { label: 'Strong', tone: 'var(--mint)' },
  { label: 'Very strong', tone: 'var(--public)' },
]

const words = ['mahua', 'river', 'drum', 'monsoon', 'peacock', 'lantern', 'banyan', 'paddy', 'flute', 'kite', 'turmeric', 'thunder', 'mango', 'harvest', 'bamboo', 'saffron']

function passphrase() {
  const rnd = new Uint32Array(5)
  crypto.getRandomValues(rnd)
  const picked = Array.from(rnd.slice(0, 4), (n) => words[n % words.length])
  return `${picked.join('-')}-${(rnd[4] % 90) + 10}`
}

export default function PasswordTool() {
  const [pw, setPw] = useState('')
  const [show, setShow] = useState(false)
  const [result, setResult] = useState<Result | null>(null)
  const [ready, setReady] = useState(false)
  const deferred = useDeferredValue(pw)

  useEffect(() => {
    loadZxcvbn().then(() => setReady(true))
  }, [])

  useEffect(() => {
    let live = true
    if (!deferred) {
      setResult(null)
      return
    }
    loadZxcvbn().then((z) => {
      if (live) setResult(z.check(deferred, ['virasat', 'shield']))
    })
    return () => {
      live = false
    }
  }, [deferred])

  const score = result?.score ?? -1
  const level = score >= 0 ? levels[score] : null

  return (
    <div className="page">
      <ToolHeader
        title="Admin Password Checker"
        icon="key"
        badge="Nothing leaves this page"
        lede="Admin accounts guard every recording in the archive. Test a password the way an attacker would, using the same pattern-matching that password crackers use."
      />

      <div className="tool-grid">
        <div className="clay clay-pad pw-input-card">
          <div className="pw-offline">
            <WifiOff aria-hidden />
            <span>
              Checked entirely in your browser. The password is never stored or sent anywhere, and it is cleared when you
              leave the page.
            </span>
          </div>
          <div className="icon-field">
            <span className="icon-bubble">
              <Lock />
            </span>
            <label htmlFor="pw" className="sr-only">
              Password to test
            </label>
            <input
              id="pw"
              className="input pw-field"
              type={show ? 'text' : 'password'}
              value={pw}
              onChange={(e) => setPw(e.target.value)}
              placeholder={ready ? 'Type a password to test' : 'Loading checker…'}
              autoComplete="off"
              spellCheck={false}
            />
            <button type="button" className="pw-eye" onClick={() => setShow((s) => !s)} aria-label={show ? 'Hide password' : 'Show password'}>
              {show ? <EyeOff /> : <Eye />}
            </button>
          </div>

          <div className="pw-meter" aria-hidden>
            {levels.slice(1).map((l, i) => (
              <span key={l.label} style={{ background: score > i ? level?.tone : undefined }} />
            ))}
          </div>
          <p className="pw-level" role="status" aria-live="polite" style={{ color: level?.tone }}>
            {level ? level.label : 'Waiting for a password'}
          </p>

          <button
            type="button"
            className="btn btn-sm"
            onClick={() => {
              setPw(passphrase())
              setShow(true)
            }}
          >
            <Dices aria-hidden /> Suggest a passphrase
          </button>
          <p className="field-hint">
            Four random words are easier to remember and harder to crack than “Admin@123”. Store it in a password manager
            and turn on 2FA.
          </p>
        </div>

        <div className="pw-results">
          {!result ? (
            <div className="clay pw-tips">
              <h2 className="section-title">A strong admin password</h2>
              <ul>
                <li>Is 14+ characters, or 4+ random words</li>
                <li>Is used for this archive and nowhere else</li>
                <li>Does not contain the village, festival or archive name</li>
                <li>Is backed by two-factor authentication</li>
              </ul>
            </div>
          ) : (
            <>
              <div className="pw-stats">
                <div className="pw-stat tone tone-lav">
                  <span>Stolen database</span>
                  <strong>{result.crackTimes.offlineSlowHashingXPerSecond.display}</strong>
                  <small>Offline attack, 10,000 guesses/second</small>
                </div>
                <div className="pw-stat tone tone-peri">
                  <span>Online guessing</span>
                  <strong>{result.crackTimes.onlineNoThrottlingXPerSecond.display}</strong>
                  <small>Login page with no rate limit</small>
                </div>
                <div className="pw-stat tone tone-butter">
                  <span>Guesses needed</span>
                  <strong className="tabular">10^{result.guessesLog10.toFixed(1)}</strong>
                  <small>About {result.guesses.toLocaleString('en-IN', { maximumFractionDigits: 0, notation: 'compact' })} tries</small>
                </div>
              </div>
              {(result.feedback.warning || result.feedback.suggestions.length > 0) && (
                <div className="clay pw-feedback">
                  {result.feedback.warning && (
                    <p className="pw-warning">
                      <TriangleAlert aria-hidden /> {result.feedback.warning}
                    </p>
                  )}
                  {result.feedback.suggestions.length > 0 && (
                    <>
                      <h3>
                        <Lightbulb aria-hidden /> How to make it stronger
                      </h3>
                      <ul>
                        {result.feedback.suggestions.map((s) => (
                          <li key={s}>{s}</li>
                        ))}
                      </ul>
                    </>
                  )}
                </div>
              )}
              {score >= 3 && !result.feedback.warning && (
                <div className="clay pw-feedback pw-good">
                  <h3>Good enough for an admin account</h3>
                  <p>Now make sure it is unique to this archive and that 2FA is switched on.</p>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  )
}
