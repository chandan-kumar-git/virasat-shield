import { ExternalLink } from 'lucide-react'
import { references, author } from '../data/references'
import { ClayIcon } from '../components/ClayIcon'
import './About.css'

export default function About() {
  const [care, ...rest] = references
  return (
    <div className="page about">
      <div className="page-head">
        <div>
          <h1 className="page-title">References & about</h1>
          <p className="page-lede">
            The guidelines in Virasat Shield are built on these real frameworks, laws and tools. Read them for the full
            detail.
          </p>
        </div>
      </div>

      <section className="care">
        <div className="care-intro">
          <h2>{care.name}</h2>
          <span className="care-kind">{care.kind}</span>
          <p>{care.body}</p>
          <a href={care.url} target="_blank" rel="noreferrer" className="ref-link">
            gida-global.org <ExternalLink aria-hidden />
          </a>
        </div>
        <dl className="care-letters">
          {care.points?.map((p) => (
            <div key={p.term}>
              <dt>
                <span aria-hidden>{p.term[0]}</span>
                {p.term}
              </dt>
              <dd>{p.text}</dd>
            </div>
          ))}
        </dl>
      </section>

      <ul className="ref-list">
        {rest.map((r) => (
          <li key={r.id} className="ref-card">
            <h2>{r.name}</h2>
            <span className="care-kind">{r.kind}</span>
            <p>{r.body}</p>
            <a href={r.url} target="_blank" rel="noreferrer" className="ref-link">
              {new URL(r.url).hostname.replace('www.', '')} <ExternalLink aria-hidden />
            </a>
          </li>
        ))}
      </ul>

      <section className="credit">
        <ClayIcon name="user" size={110} />
        <div>
          <h2>Made by {author.name}</h2>
          <p>
            {author.program}, {author.university}
          </p>
          <p className="credit-task">
            Course: <b>{author.course}</b>. Assignment: {author.task} Deliverable: a one-page checklist, which this app
            exports from the Infographic page.
          </p>
        </div>
      </section>
    </div>
  )
}
