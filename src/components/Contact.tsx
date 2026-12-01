import { useEffect, useRef, useState } from 'react'
import { site } from '../content'
import { scrollToTarget } from '../lib/scroll'
import { useJakartaTime } from '../lib/useJakartaTime'
import { Arrow, Star } from './Icons'
import './Contact.css'

const CURRENT_YEAR = new Date().getFullYear()

export function Contact() {
  const time = useJakartaTime()
  const [copied, setCopied] = useState(false)
  const copyTimer = useRef(0)

  const mailto = `mailto:${site.email}?subject=${encodeURIComponent('Project enquiry — Wijaya Studio')}`

  useEffect(
    () => () => {
      window.clearTimeout(copyTimer.current)
    },
    [],
  )

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(site.email)
    } catch {
      const input = document.createElement('textarea')
      input.value = site.email
      input.style.position = 'fixed'
      input.style.opacity = '0'
      document.body.appendChild(input)
      input.select()
      document.execCommand('copy')
      input.remove()
    }

    setCopied(true)
    window.clearTimeout(copyTimer.current)
    copyTimer.current = window.setTimeout(() => setCopied(false), 2200)
  }

  return (
    <section id="contact" className="contact" aria-labelledby="contact-title">
      <div className="contact-orbit" aria-hidden="true">
        <span className="contact-orbit-ring" />
        <Star className="contact-orbit-star" />
        <span className="contact-orbit-dot" />
      </div>

      <div className="contact-inner">
        <header className="contact-topline" data-reveal>
          <span className="section-kicker section-kicker--light">
            <span className="section-kicker-index">03</span>
            <span>Contact</span>
          </span>
          <span className="contact-status">
            <span className="status-dot status-dot--dark" />
            {site.availability}
          </span>
        </header>

        <h2 id="contact-title" className="contact-title" data-reveal>
          Let&apos;s make
          <br />
          it <em>matter</em>
          <span className="contact-title-dot">.</span>
        </h2>

        <div className="contact-grid">
          <div className="contact-lead" data-reveal>
            <p>
              Have a system to build, a process to automate, or a problem that
              needs a clearer perspective? Tell us what you&apos;re working on.
            </p>

            <a
              className="button button--dark contact-cta"
              href={mailto}
              data-cursor-label="Email"
            >
              Start a conversation
              <span className="button-icon">
                <Arrow />
              </span>
            </a>
          </div>

          <div className="contact-details" data-reveal>
            <div className="contact-row contact-row--email">
              <span className="contact-label">Email</span>
              <div className="contact-email-wrap">
                <a href={mailto} className="contact-email">
                  {site.email}
                </a>
                <button
                  className="copy-button"
                  type="button"
                  onClick={copyEmail}
                  aria-label="Copy email address"
                  data-cursor-label="Copy"
                >
                  {copied ? 'Copied' : 'Copy'}
                </button>
                <span className="visually-hidden" aria-live="polite">
                  {copied ? 'Email address copied to clipboard' : ''}
                </span>
              </div>
            </div>

            <div className="contact-row">
              <span className="contact-label">WhatsApp</span>
              <a
                href={site.whatsapp}
                className="contact-value contact-link"
                target="_blank"
                rel="noreferrer"
                aria-label={`Message wijayadev on WhatsApp at ${site.phoneLabel}`}
              >
                {site.phoneLabel}
                <Arrow />
              </a>
            </div>

            <div className="contact-row">
              <span className="contact-label">Based in</span>
              <span className="contact-value">
                {site.location} — {time} {site.timezoneLabel}
              </span>
            </div>

            <div className="contact-row">
              <span className="contact-label">Website</span>
              <a
                href={site.website}
                className="contact-value contact-link"
                target="_blank"
                rel="noreferrer"
              >
                {site.domain}
                <Arrow />
              </a>
            </div>

            <div className="contact-row">
              <span className="contact-label">GitHub</span>
              <a
                href={site.github}
                className="contact-value contact-link"
                target="_blank"
                rel="noreferrer"
              >
                {site.githubLabel}
                <Arrow />
              </a>
            </div>
          </div>
        </div>

        <footer className="footer">
          <div className="footer-meta">
            <span>© {CURRENT_YEAR} wijayadev</span>
            <span className="footer-meta-center">
              Engineering / Accounting / Technology
            </span>
            <span>
              Local time {time} {site.timezoneLabel}
            </span>
            <button
              className="footer-top"
              type="button"
              onClick={() => scrollToTarget(0)}
              data-cursor-label="Top"
            >
              Back to top
              <span aria-hidden="true">↑</span>
            </button>
          </div>

          <a
            className="footer-mark"
            href="#top"
            aria-label="Wijaya Studio — back to top"
            onClick={(event) => {
              event.preventDefault()
              scrollToTarget(0)
            }}
          >
            {site.mark}
            <span className="footer-mark-reg">™</span>
          </a>
        </footer>
      </div>
    </section>
  )
}
