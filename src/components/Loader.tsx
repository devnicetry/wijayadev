import { useEffect, useState } from 'react'
import { site } from '../content'
import { Star } from './Icons'
import { prefersReducedMotion } from '../lib/scroll'
import './Loader.css'

type LoaderProps = {
  onReveal: () => void
  onDone: () => void
}

export function Loader({ onReveal, onDone }: LoaderProps) {
  const [progress, setProgress] = useState(0)
  const [leaving, setLeaving] = useState(false)

  useEffect(() => {
    const reduced = prefersReducedMotion()
    const duration = reduced ? 150 : 1150
    const hold = reduced ? 40 : 260
    const exit = reduced ? 40 : 900

    let frame = 0
    let finishTimer = 0
    let doneTimer = 0
    let cancelled = false

    const start = performance.now()

    const tick = (now: number) => {
      if (cancelled) return

      const progressValue = Math.min(1, (now - start) / duration)
      const eased = 1 - Math.pow(1 - progressValue, 3)
      setProgress(Math.round(eased * 100))

      if (progressValue < 1) {
        frame = window.requestAnimationFrame(tick)
        return
      }

      finishTimer = window.setTimeout(() => {
        if (cancelled) return
        setLeaving(true)
        onReveal()

        doneTimer = window.setTimeout(() => {
          if (!cancelled) onDone()
        }, exit)
      }, hold)
    }

    frame = window.requestAnimationFrame(tick)

    return () => {
      cancelled = true
      window.cancelAnimationFrame(frame)
      window.clearTimeout(finishTimer)
      window.clearTimeout(doneTimer)
    }
  }, [onReveal, onDone])

  return (
    <div className={`loader ${leaving ? 'is-leaving' : ''}`}>
      <p className="visually-hidden" role="status" aria-live="polite">
        Loading wijayadev
      </p>

      <div className="loader-inner" aria-hidden="true">
        <div className="loader-top">
          <span className="loader-brand">
            {site.mark}<sup>™</sup>
          </span>
          <span className="loader-meta">{site.descriptor}</span>
        </div>

        <div className="loader-center">
          <Star className="loader-mark" />
          <span className="loader-caption">
            Engineering / Accounting / Technology
          </span>
        </div>

        <div className="loader-bottom">
          <span className="loader-meta loader-meta--wide">
            Indonesia — Worldwide
          </span>
          <div className="loader-progress" aria-hidden="true">
            <span style={{ transform: `scaleX(${progress / 100})` }} />
          </div>
          <span className="loader-count">
            {String(progress).padStart(3, '0')}
          </span>
        </div>
      </div>
    </div>
  )
}
