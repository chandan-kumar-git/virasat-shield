import { Link } from 'react-router'
import { m } from 'motion/react'
import { ArrowRight, FileDown, Smartphone } from 'lucide-react'
import { isNativeApp } from '../lib/export'
import { pillars } from '../data/guidelines'
import { ClayIcon } from '../components/ClayIcon'
import { Logo } from '../components/Logo'
import { useAppState } from '../lib/app-state'
import './Landing.css'

const risks = [
  {
    icon: 'handshake',
    title: 'Uploaded without consent',
    text: 'An elder’s interview goes online because a volunteer meant well, not because the elder agreed.',
  },
  { icon: 'traffic', title: 'Sacred made public', text: 'A chant meant only for initiated members becomes a ringtone.' },
  { icon: 'eye', title: 'Location leaks', text: 'GPS data inside a photo points straight to a healer’s house.' },
  { icon: 'key', title: 'Hacked archive', text: 'A reused admin password, no backups, and years of recordings gone overnight.' },
  {
    icon: 'sparkle',
    title: 'Scraped & remixed',
    text: 'Songs fed to AI models or sold on music apps with no credit to the village.',
  },
] as const

function PhoneMock() {
  return (
    <div className="phone" aria-hidden>
      <div className="phone-notch" />
      <div className="phone-top">
        <span className="phone-avatar">C</span>
        <span>
          <strong>Hello, Chandan</strong>
          <small>Today 20 Oct</small>
        </span>
      </div>
      <div className="phone-challenge">
        <div>
          <strong>Before you publish</strong>
          <small>Sohrai Harvest Song</small>
          <span className="level level-public">Public</span>
        </div>
        <ClayIcon name="flower" size={92} className="phone-flower" />
      </div>
      <div className="phone-days">
        {['Cons', 'Sens', 'Priv', 'Acc', 'Plat'].map((d, i) => (
          <span key={d} data-on={i === 2}>
            <i className="phone-dot" data-done={i < 3} />
            {d}
          </span>
        ))}
      </div>
      <strong className="phone-h">Your toolkit</strong>
      <div className="phone-plan">
        <div className="tone tone-orange phone-card-big">
          <strong>Sensitivity check</strong>
          <small>3 items today</small>
          <ClayIcon name="bell" size={70} className="phone-bell" />
        </div>
        <div className="phone-col">
          <div className="tone tone-peri phone-card">
            <strong>Photo scan</strong>
          </div>
          <div className="tone tone-pink phone-card-sm">+4</div>
        </div>
      </div>
      <div className="phone-dock">
        <span className="on" />
        <span />
        <span />
        <span />
      </div>
    </div>
  )
}

export default function Landing() {
  const { userName } = useAppState()
  const start = userName ? '/app/checklist' : '/login'
  return (
    <div className="landing">
      <header className="landing-nav">
        <Logo />
        <nav aria-label="Landing">
          <a href="#pillars">Guidelines</a>
          <a href="#risks">Risks</a>
          <Link to={userName ? '/app' : '/login'} className="btn btn-ink btn-sm">
            {userName ? 'Open dashboard' : 'Sign in'}
          </Link>
        </nav>
      </header>

      <main id="main">
        <section className="hero">
          <m.div
            className="hero-copy"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <h1>
              Your village’s memory,
              <br />
              safe online.
            </h1>
            <p>
              Virasat Shield helps the people who run community heritage archives check every song, story and photo before it goes
              public: who agreed, who may see it, and what it could leak.
            </p>
            <div className="hero-ctas">
              <Link to={start} className="btn btn-primary">
                Start the safety check <ArrowRight aria-hidden />
              </Link>
              <Link to={userName ? '/app/infographic' : '/login'} className="btn">
                <FileDown aria-hidden /> One-page checklist
              </Link>
            </div>
            <ul className="hero-levels" aria-label="Three sensitivity levels">
              <li className="level level-public">Public</li>
              <li className="level level-community">Community-only</li>
              <li className="level level-sacred">Sacred</li>
            </ul>
          </m.div>
          <m.div
            className="hero-visual"
            initial={{ opacity: 0, y: 40, rotate: 4 }}
            animate={{ opacity: 1, y: 0, rotate: 0 }}
            transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          >
            <PhoneMock />
            <ClayIcon name="shield" size={130} className="hero-float f1" />
            <ClayIcon name="lock" size={96} className="hero-float f2" />
            <ClayIcon name="check" size={84} className="hero-float f3" />
          </m.div>
        </section>

        <section className="risks" id="risks">
          <div className="risks-inner">
            <div className="risks-story">
              <h2>India has fought this fight before.</h2>
              <p>
                In 1995 a US patent was granted for healing wounds with turmeric. In 1994 a European patent claimed neem as a
                fungicide. Indian scientists got both revoked by proving the knowledge was centuries old, and in 2001 India built
                the Traditional Knowledge Digital Library so it could not happen again.
              </p>
              <p>
                A community archive holds the same kind of knowledge. Put online carelessly, it can be copied, patented, scraped,
                or seen by people it was never meant for.
              </p>
              <ClayIcon name="book" size={120} className="risks-book" />
            </div>
            <ul className="risk-list">
              {risks.map((r) => (
                <li key={r.title}>
                  <ClayIcon name={r.icon} size={58} />
                  <div>
                    <h3>{r.title}</h3>
                    <p>{r.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="pillars" id="pillars">
          <div className="pillars-head">
            <h2>Eight habits that keep an archive safe</h2>
            <p>Each one is a section of the checklist, a page of the guide, and a block on the one-page infographic.</p>
          </div>
          <div className="pillar-grid">
            {pillars.map((p, i) => (
              <article
                key={p.id}
                className={`pillar-card tone tone-${p.tone}`}
                data-span={[0, 5, 6, 7].includes(i) ? 'wide' : undefined}
              >
                <ClayIcon name={p.icon} size={76} className="pillar-icon" />
                <span className="chip chip-on-tone">{p.items.length} checks</span>
                <h3>{p.name}</h3>
                <p>{p.summary}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="closing">
          <div className="closing-card">
            <div>
              <h2>Hand in one page. Keep the whole toolkit.</h2>
              <p>
                Tick the checklist, test your photos and passwords, generate consent forms, then export everything as a single A4
                infographic for the committee wall or the assignment folder.
              </p>
              <div className="closing-ctas">
                <Link to={start} className="btn btn-ink">
                  Open the toolkit <ArrowRight aria-hidden />
                </Link>
                {!isNativeApp && (
                  <a href="/downloads/VirasatShield-v1.0.0.apk" download className="btn">
                    <Smartphone aria-hidden /> Android app (APK)
                  </a>
                )}
              </div>
            </div>
            <div className="closing-icons" aria-hidden>
              <ClayIcon name="doc" size={110} />
              <ClayIcon name="camera" size={92} />
              <ClayIcon name="chart" size={100} />
            </div>
          </div>
        </section>
      </main>
      <footer className="landing-foot">
        <Logo compact />
        <p>
          Made by Chandan Kumar, B.Tech CSE, Manav Rachna University, for “Cybersecurity, Privacy, and Digital Responsibility”.
        </p>
      </footer>
    </div>
  )
}
