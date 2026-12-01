import { useState, type CSSProperties } from 'react'
import { capabilities, facts } from '../content'
import { GithubActivity } from './GithubActivity'
import { Star } from './Icons'
import './Studio.css'

export function Studio() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section id="studio" className="studio" aria-labelledby="studio-title">
      <div className="studio-inner">
        <header className="section-head">
          <span className="section-kicker" data-reveal>
            <span className="section-kicker-index">02</span>
            <span>Studio</span>
          </span>
          <span className="section-counter" data-reveal>
            Purwakarta — Indonesia
          </span>
        </header>

        <div className="studio-heading-row">
          <h2 id="studio-title" className="studio-heading" data-reveal>
            Broad by training.
            <br />
            <span>
              Precise by <em>practice</em>
              <span className="studio-heading-dot">.</span>
            </span>
          </h2>

          <div className="studio-stamp" data-reveal aria-hidden="true">
            <svg viewBox="0 0 200 200" className="studio-stamp-svg">
              <defs>
                <path
                  id="studio-stamp-path"
                  d="M100,100 m-77,0 a77,77 0 1,1 154,0 a77,77 0 1,1 -154,0"
                />
              </defs>
              <text>
                <textPath href="#studio-stamp-path">
                  ENGINEERING · ACCOUNTING · TECHNOLOGY · INDONESIA · WIJAYADEV
                  ·
                </textPath>
              </text>
            </svg>
            <Star className="studio-stamp-star" />
          </div>
        </div>

        <div className="studio-grid">
          <div className="studio-copy" data-reveal>
            <p className="studio-lead">
              wijayadev is the independent digital studio of Abdul Kodir
              Wijaya — a senior system developer with a background in naval
              architecture and accounting. That unusual mix is the point:
              technical work grounded in how business actually <em>moves</em>.
            </p>
            <p className="studio-note">
              No layers. No noise. Just systems built to work.
            </p>
          </div>

          <dl className="studio-facts" data-reveal>
            {facts.map((fact) => (
              <div className="studio-fact" key={fact.label}>
                <dt>{fact.label}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <GithubActivity />

        <div className="capabilities">
          <div className="capabilities-head" data-reveal>
            <h3>Capabilities</h3>
            <span>({String(capabilities.length).padStart(2, '0')})</span>
          </div>

          <div className="capability-list">
            {capabilities.map((capability, index) => {
              const isOpen = openIndex === index
              const panelId = `capability-panel-${index}`
              const buttonId = `capability-button-${index}`

              return (
                <div
                  className={`capability ${isOpen ? 'is-open' : ''}`}
                  key={capability.title}
                  data-reveal
                  style={
                    {
                      '--reveal-delay': `${index * 60}ms`,
                    } as CSSProperties
                  }
                >
                  <button
                    className="capability-button"
                    type="button"
                    id={buttonId}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    data-cursor-label={isOpen ? 'Close' : 'Open'}
                  >
                    <span className="capability-index">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="capability-title">
                      {capability.title}
                    </span>
                    <span className="capability-toggle" aria-hidden="true">
                      <span />
                      <span />
                    </span>
                  </button>

                  <div
                    className={`capability-panel ${isOpen ? 'is-open' : ''}`}
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    aria-hidden={!isOpen}
                  >
                    <div className="capability-panel-inner">
                      <p>{capability.description}</p>
                      <ul className="capability-tags">
                        {capability.tags.map((tag) => (
                          <li key={tag}>{tag}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
