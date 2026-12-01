import { site } from '../content'
import { scrollToTarget } from '../lib/scroll'
import { DotField } from './DotField'
import { Arrow } from './Icons'
import './Hero.css'

type HeroProps = {
  ready: boolean
}

export function Hero({ ready }: HeroProps) {
  const goTo = (event: React.MouseEvent<HTMLAnchorElement>, target: string) => {
    event.preventDefault()
    scrollToTarget(target)
  }

  return (
    <section
      className={`hero ${ready ? 'is-ready' : ''}`}
      id="top"
      aria-labelledby="hero-title"
    >
      <div className="hero-topline">
        <span className="hero-kicker" data-hero-fade>
          <span className="hero-kicker-code">WJY / 01</span>
          {site.descriptor}
        </span>
        <span className="hero-status" data-hero-fade>
          <span className="status-dot" />
          {site.availability}
        </span>
      </div>

      <div className="hero-main">
        <h1
          id="hero-title"
          className="hero-title"
          aria-label="Engineering, accounting, technology."
        >
          <span className="hero-title-line" aria-hidden="true">
            <span className="hero-title-line-inner">ENGINEERING</span>
          </span>
          <span
            className="hero-title-line hero-title-line--serif"
            aria-hidden="true"
          >
            <span className="hero-title-line-inner">accounting</span>
          </span>
          <span className="hero-title-line" aria-hidden="true">
            <span className="hero-title-line-inner">
              TECHNOLOGY<span className="hero-title-dot">.</span>
            </span>
          </span>
        </h1>

        <div className="hero-body" data-hero-fade>
          <p className="hero-lede">
            A digital studio built on an uncommon mix — engineering, accounting
            and technology — making systems that understand the business behind
            the code.
          </p>

          <div className="hero-actions">
            <a
              className="button button--primary"
              href="#contact"
              onClick={(event) => goTo(event, '#contact')}
            >
              Start a project
              <span className="button-icon">
                <Arrow />
              </span>
            </a>
            <a
              className="link-arrow"
              href="#focus"
              onClick={(event) => goTo(event, '#focus')}
            >
              Explore focus
              <span className="link-arrow-icon">
                <Arrow />
              </span>
            </a>
          </div>
        </div>

        <div className="hero-art" data-hero-fade>
          <div className="artifact">
            <div className="artifact-glow" aria-hidden="true" />

            <DotField
              variant="globe"
              color="#ece9e0"
              accent="#d7ff4f"
              count={1700}
              speed={0.9}
              className="artifact-canvas"
            />

            <div
              className="artifact-orbit artifact-orbit--outer"
              aria-hidden="true"
            >
              <svg viewBox="0 0 400 400" fill="none">
                <circle
                  cx="200"
                  cy="200"
                  r="196"
                  stroke="currentColor"
                  strokeWidth="0.7"
                  strokeDasharray="1 9"
                />
              </svg>
              <span className="artifact-satellite" />
            </div>

            <div
              className="artifact-orbit artifact-orbit--inner"
              aria-hidden="true"
            >
              <svg viewBox="0 0 400 400" fill="none">
                <circle
                  cx="200"
                  cy="200"
                  r="150"
                  stroke="currentColor"
                  strokeWidth="0.6"
                  strokeDasharray="40 220"
                />
                <circle
                  cx="200"
                  cy="200"
                  r="150"
                  stroke="currentColor"
                  strokeWidth="0.6"
                  strokeDasharray="2 8"
                  opacity="0.5"
                />
              </svg>
            </div>

            <div
              className="artifact-label artifact-label--top"
              aria-hidden="true"
            >
              <span>FIG. 01</span>
              <span>GLOBE / LIVE</span>
            </div>
            <div
              className="artifact-label artifact-label--bottom"
              aria-hidden="true"
            >
              <span>ORBIT 001</span>
              <span>MOVE TO ROTATE</span>
            </div>
          </div>
        </div>
      </div>

      <div className="hero-foot" data-hero-fade>
        <a
          className="scroll-cue"
          href="#focus"
          onClick={(event) => goTo(event, '#focus')}
        >
          <span className="scroll-cue-icon" aria-hidden="true">
            ↓
          </span>
          <span>Scroll to explore</span>
        </a>
        <span className="hero-foot-center">
          Engineering / Accounting / Technology
        </span>
        <span className="hero-foot-right">
          {site.locationShort} — Worldwide
        </span>
      </div>
    </section>
  )
}
