import { useState } from 'react'
import { AnimatePresence, m } from 'motion/react'
import { ArrowRight, RotateCcw, Clock } from 'lucide-react'
import { incidentIntro, incidentSteps } from '../data/incident'
import { useAppState } from '../lib/app-state'
import { IncidentPlate, type PlateScene } from '../components/IncidentPlate'

const scenes: PlateScene[] = ['leak', 'log', 'lock', 'elders']
import './Incident.css'

export default function Incident() {
  const { logActivity } = useAppState()
  const [started, setStarted] = useState(false)
  const [index, setIndex] = useState(0)
  const [answers, setAnswers] = useState<Record<string, string>>({})
  const max = incidentSteps.length * 2

  const step = incidentSteps[index]
  const picked = step ? answers[step.id] : undefined
  const finished = index >= incidentSteps.length
  const score = incidentSteps.reduce((n, s) => n + (s.choices.find((c) => c.id === answers[s.id])?.points ?? 0), 0)

  const restart = () => {
    setStarted(false)
    setIndex(0)
    setAnswers({})
  }

  const next = () => {
    const n = index + 1
    setIndex(n)
    if (n >= incidentSteps.length) {
      const total = incidentSteps.reduce((sum, s) => sum + (s.choices.find((c) => c.id === answers[s.id])?.points ?? 0), 0)
      logActivity('takedown', `Incident drill completed: ${total}/${max} points`)
    }
  }

  return (
    <div className="page inc">
      <div className="page-head">
        <div>
          <h1 className="page-title">Incident drill</h1>
          <p className="page-lede">
            A scripted scenario to practise before a real leak happens. Four decisions, each with feedback. The story is
            fictional.
          </p>
        </div>
      </div>

      <div className="inc-book">
        <AnimatePresence mode="wait">
          {!started && (
            <m.div key="intro" className="inc-page" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <IncidentPlate scene="leak" />
              <h2>The leak</h2>
              <div className="inc-paper">
                <p className="inc-dropcap">{incidentIntro}</p>
              </div>
              <button className="btn inc-btn" onClick={() => setStarted(true)}>
                Begin the drill <ArrowRight aria-hidden />
              </button>
            </m.div>
          )}

          {started && !finished && step && (
            <m.div
              key={step.id}
              className="inc-page"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            >
              <IncidentPlate scene={scenes[index]} />
              <div className="inc-progress">
                <div className="inc-dots" aria-hidden>
                  {incidentSteps.map((s, i) => (
                    <span key={s.id} data-state={i < index ? 'done' : i === index ? 'now' : 'todo'} />
                  ))}
                </div>
                <span className="inc-count">
                  Decision {index + 1} of {incidentSteps.length}
                </span>
              </div>
              <div className="inc-paper">
                <p className="inc-time">
                  <Clock aria-hidden /> {step.time}
                </p>
                <p className="inc-situation">{step.situation}</p>
              </div>
              <h2>{step.question}</h2>
              <ul className="inc-choices">
                {step.choices.map((c) => {
                  const isPicked = picked === c.id
                  const state = !picked ? 'open' : isPicked ? `picked-${c.points}` : c.points === 2 ? 'best' : 'muted'
                  return (
                    <li key={c.id}>
                      <button
                        className="inc-choice"
                        data-state={state}
                        disabled={Boolean(picked)}
                        aria-pressed={isPicked}
                        onClick={() => setAnswers((a) => ({ ...a, [step.id]: c.id }))}
                      >
                        <span className="inc-choice-letter">{c.id.toUpperCase()}</span>
                        <span>{c.text}</span>
                      </button>
                      {isPicked && (
                        <m.p
                          className="inc-feedback"
                          data-points={c.points}
                          initial={{ opacity: 0, y: -6 }}
                          animate={{ opacity: 1, y: 0 }}
                          role="status"
                        >
                          <b>{c.points === 2 ? 'Best move.' : c.points === 1 ? 'Partly right.' : 'Risky.'}</b> {c.feedback}
                        </m.p>
                      )}
                    </li>
                  )
                })}
              </ul>
              {picked && (
                <button className="btn inc-btn" onClick={next}>
                  {index === incidentSteps.length - 1 ? 'See how you did' : 'Next decision'} <ArrowRight aria-hidden />
                </button>
              )}
            </m.div>
          )}

          {finished && (
            <m.div
              key="end"
              className="inc-page inc-end"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
            >
              <IncidentPlate scene={score >= 7 ? 'dawn' : 'leak'} />
              <h2>{score >= 7 ? 'Leak contained.' : score >= 4 ? 'Contained, with damage.' : 'The leak spread.'}</h2>
              <p className="inc-score tabular">
                {score} / {max} points
              </p>
              <p>
                {score >= 7
                  ? 'You preserved evidence, found the cause, closed the door the attacker used, and put the community in charge of what happens next.'
                  : 'Go back over the feedback. The order matters: contain, investigate, secure, then involve the community.'}
              </p>
              <ol className="inc-lessons">
                <li>Save evidence before anything else, then file takedowns.</li>
                <li>Use the audit log to find how it happened.</li>
                <li>Reset, sign out everywhere, and require 2FA for admins.</li>
                <li>Let the knowledge holders decide the next steps.</li>
              </ol>
              <button className="btn inc-btn" onClick={restart}>
                <RotateCcw aria-hidden /> Run the drill again
              </button>
            </m.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
