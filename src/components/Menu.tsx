import { useEffect, useRef } from 'react'
import { site } from '../content'
import { Arrow, Star } from './Icons'
import { lockScroll, scrollToTarget, unlockScroll } from '../lib/scroll'
import { useFocusTrap } from '../lib/useFocusTrap'
import { useJakartaTime } from '../lib/useJakartaTime'
import './Menu.css'

const CURRENT_YEAR = new Date().getFullYear()

type MenuProps = {
  open: boolean
  onClose: () => void
}

export function Menu({ open, onClose }: MenuProps) {
  const rootRef = useRef<HTMLDivElement>(null)
  const scrollTimer = useRef(0)
  const time = useJakartaTime()

  useFocusTrap(open, rootRef, onClose)

  useEffect(() => {
    if (!open) return

    lockScroll('menu')
    return () => unlockScroll('menu')
  }, [open])

  useEffect(
    () => () => {
      window.clearTimeout(scrollTimer.current)
    },
    [],
  )

  const navigate = (id: string) => {
    onClose()
    window.clearTimeout(scrollTimer.current)
    scrollTimer.current = window.setTimeout(() => {
      scrollToTarget(`#${id}`)
    }, 520)
  }

  return (
    <div
      ref={rootRef}
      id="site-menu"
      className={`menu ${open ? 'is-open' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-label="Site menu"
      aria-hidden={!open}
      inert={!open}
    >
      <div className="menu-inner">
        <div className="menu-top">
          <span className="menu-brand">
            {site.mark}
            <sup>™</sup>
          </span>
          <button
            className="menu-close"
            type="button"
            onClick={onClose}
            data-cursor-label="Close"
          >
            <span>Close</span>
            <span className="menu-close-glyph" aria-hidden="true">
              <span />
              <span />
            </span>
          </button>
        </div>

        <div className="menu-main">
          <nav className="menu-nav" aria-label="Main navigation">
            <ol>
              {site.nav.map((item, index) => (
                <li key={item.id}>
                  <button
                    className="menu-link"
                    type="button"
                    onClick={() => navigate(item.id)}
                    data-cursor-label="Go"
                  >
                    <span className="menu-link-index">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="menu-link-label">{item.label}</span>
                    <span className="menu-link-note">{item.note}</span>
                    <Arrow className="menu-link-arrow" />
                  </button>
                </li>
              ))}
            </ol>
          </nav>

          <aside className="menu-aside">
            <Star className="menu-aside-star" />
            <p className="menu-aside-line">
              Make it <em>matter.</em>
            </p>
            <div className="menu-contact">
              <span className="menu-contact-label">New business</span>
              <a href={`mailto:${site.email}`} className="menu-contact-value">
                {site.email}
              </a>

              <span className="menu-contact-label">WhatsApp</span>
              <a
                href={site.whatsapp}
                className="menu-contact-value"
                target="_blank"
                rel="noreferrer"
              >
                {site.phoneLabel}
                <Arrow />
              </a>

              <span className="menu-contact-label">Website</span>
              <a
                href={site.website}
                className="menu-contact-value"
                target="_blank"
                rel="noreferrer"
              >
                {site.domain}
                <Arrow />
              </a>

              <span className="menu-contact-label">GitHub</span>
              <a
                href={site.github}
                className="menu-contact-value"
                target="_blank"
                rel="noreferrer"
              >
                {site.githubLabel}
                <Arrow />
              </a>

              <span className="menu-contact-label">Based</span>
              <span className="menu-contact-value">{site.location}</span>

              <span className="menu-contact-label">Local time</span>
              <span className="menu-contact-value">
                {time} {site.timezoneLabel}
              </span>
            </div>
          </aside>
        </div>

        <div className="menu-footer">
          <span>{site.descriptor}</span>
          <span className="menu-footer-status">
            <span className="status-dot" />
            {site.availability}
          </span>
          <span>© {CURRENT_YEAR}</span>
        </div>

        <span className="menu-watermark" aria-hidden="true">
          matter.
        </span>
      </div>
    </div>
  )
}
