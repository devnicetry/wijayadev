import type { CSSProperties } from 'react'
import { focusItems } from '../content'
import { DotField } from './DotField'
import './Focus.css'

export function Focus() {
  return (
    <section id="focus" className="focus" aria-labelledby="focus-title">
      <div className="focus-inner">
        <header className="section-head">
          <span className="section-kicker" data-reveal>
            <span className="section-kicker-index">01</span>
            <span>Focus</span>
          </span>
          <span className="section-counter" data-reveal>
            Three disciplines
          </span>
        </header>

        <div className="focus-heading">
          <h2 id="focus-title" data-reveal>
            Where disciplines
            <br />
            <em>overlap</em>
            <span className="focus-heading-dot">.</span>
          </h2>
          <p data-reveal>
            Engineering rigour, financial logic and technical execution are
            usually kept apart. The useful work happens when they overlap.
          </p>
        </div>

        <div className="focus-grid">
          {focusItems.map((item, index) => (
            <article
              className={`focus-card focus-card--${index + 1}`}
              key={item.title}
              data-reveal
              style={
                {
                  '--reveal-delay': `${index * 90}ms`,
                } as CSSProperties
              }
            >
              <div
                className="focus-visual"
                style={{ background: item.background }}
              >
                <DotField
                  variant={item.variant}
                  color={item.color}
                  accent={item.accent}
                  count={740}
                  speed={0.8}
                />
                <span className="focus-visual-grain" aria-hidden="true" />
                <span className="focus-visual-top">
                  <span>{item.index} / Discipline</span>
                  <span>{item.eyebrow}</span>
                </span>
                <span className="focus-visual-index" aria-hidden="true">
                  {item.index}
                </span>
              </div>

              <div className="focus-meta">
                <h3>{item.title}</h3>
                <p>{item.subtitle}</p>
              </div>

              <ul className="focus-tags" aria-label={`${item.title} keywords`}>
                {item.tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <p className="focus-foot" data-reveal>
          <span>One perspective.</span>
          <span>The value is in the overlap.</span>
        </p>
      </div>
    </section>
  )
}
