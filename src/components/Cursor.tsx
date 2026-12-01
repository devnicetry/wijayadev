import { useEffect, useRef } from 'react'
import './Cursor.css'

export function Cursor() {
  const rootRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)
  const dotRef = useRef<HTMLDivElement>(null)
  const labelRef = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const finePointer = window.matchMedia(
      '(hover: hover) and (pointer: fine)',
    ).matches
    const reduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches

    if (!finePointer || reduced) return

    const root = rootRef.current
    const ring = ringRef.current
    const dot = dotRef.current
    const label = labelRef.current

    if (!root || !ring || !dot || !label) return

    const html = document.documentElement
    html.classList.add('has-custom-cursor')

    let x = window.innerWidth / 2
    let y = window.innerHeight / 2
    let ringX = x
    let ringY = y
    let visible = false
    let frame = 0

    const setVisible = (next: boolean) => {
      visible = next
      root.dataset.visible = String(next)
    }

    const onMove = (event: PointerEvent) => {
      x = event.clientX
      y = event.clientY

      if (!visible) setVisible(true)
      dot.style.transform = `translate3d(${x}px, ${y}px, 0)`
    }

    const onOver = (event: PointerEvent) => {
      const target = event.target
      if (!(target instanceof Element)) return

      const labelled = target.closest<HTMLElement>('[data-cursor-label]')
      if (labelled) {
        root.dataset.cursor = 'label'
        label.textContent = labelled.dataset.cursorLabel ?? ''
        return
      }

      const interactive = target.closest(
        'a, button, [role="button"], input, textarea, select, summary',
      )

      if (interactive) {
        root.dataset.cursor = 'hover'
        label.textContent = ''
      } else {
        delete root.dataset.cursor
        label.textContent = ''
      }
    }

    const onLeave = () => setVisible(false)
    const onEnter = () => setVisible(true)
    const onDown = () => root.classList.add('is-down')
    const onUp = () => root.classList.remove('is-down')

    const loop = () => {
      ringX += (x - ringX) * 0.18
      ringY += (y - ringY) * 0.18
      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`
      frame = window.requestAnimationFrame(loop)
    }

    document.addEventListener('pointermove', onMove, { passive: true })
    document.addEventListener('pointerover', onOver, { passive: true })
    document.addEventListener('pointerdown', onDown)
    document.addEventListener('pointerup', onUp)
    html.addEventListener('pointerleave', onLeave)
    html.addEventListener('pointerenter', onEnter)
    window.addEventListener('blur', onLeave)

    frame = window.requestAnimationFrame(loop)

    return () => {
      window.cancelAnimationFrame(frame)
      document.removeEventListener('pointermove', onMove)
      document.removeEventListener('pointerover', onOver)
      document.removeEventListener('pointerdown', onDown)
      document.removeEventListener('pointerup', onUp)
      html.removeEventListener('pointerleave', onLeave)
      html.removeEventListener('pointerenter', onEnter)
      window.removeEventListener('blur', onLeave)
      html.classList.remove('has-custom-cursor')
    }
  }, [])

  return (
    <div
      ref={rootRef}
      className="cursor"
      data-visible="false"
      aria-hidden="true"
    >
      <div ref={ringRef} className="cursor-ring">
        <span ref={labelRef} className="cursor-label" />
      </div>
      <div ref={dotRef} className="cursor-dot" />
    </div>
  )
}
