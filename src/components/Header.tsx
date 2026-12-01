import { useEffect, useState } from 'react'
import { site } from '../content'
import { scrollToTarget } from '../lib/scroll'
import { useJakartaTime } from '../lib/useJakartaTime'
import './Header.css'

type HeaderProps = {
  light: boolean
  ready: boolean
  onOpenMenu: () => void
}

export function Header({ light, ready, onOpenMenu }: HeaderProps) {
  const time = useJakartaTime()
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    let frame = 0

    const update = () => {
      frame = 0
      setScrolled(window.scrollY > 24)
    }

    const onScroll = () => {
      if (frame) return
      frame = window.requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })

    return () => {
      window.cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  return (
    <header
      className={[
        'header',
        light ? 'is-light' : '',
        scrolled ? 'is-scrolled' : '',
        ready ? 'is-ready' : '',
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <div className="header-inner">
        <a
          className="brand"
          href="#top"
          aria-label="Wijaya Studio — back to top"
          onClick={(event) => {
            event.preventDefault()
            scrollToTarget(0)
          }}
        >
          <span className="brand-mark" aria-hidden="true" />
          <span className="brand-name">{site.mark}</span>
          <span className="brand-registered">™</span>
        </a>

        <div className="header-center" aria-hidden="true">
          <span className="header-status">
            <span className="status-dot" />
            {site.availability}
          </span>
          <span className="header-slash">/</span>
          <span className="header-place">
            {site.locationShort} — {time} {site.timezoneLabel}
          </span>
        </div>

        <div className="header-actions">
          <button
            className="menu-button"
            type="button"
            onClick={onOpenMenu}
            aria-haspopup="dialog"
            aria-controls="site-menu"
          >
            <span>Menu</span>
            <span className="menu-glyph" aria-hidden="true">
              <span />
              <span />
            </span>
          </button>
        </div>
      </div>
    </header>
  )
}
