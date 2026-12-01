import Lenis from 'lenis'

let lenis: Lenis | null = null
const locks = new Set<string>()

function syncLockState() {
  const locked = locks.size > 0
  document.documentElement.classList.toggle('is-locked', locked)
  if (lenis) {
    if (locked) {
      lenis.stop()
    } else {
      lenis.start()
    }
  }
}

export function registerLenis(instance: Lenis | null) {
  lenis = instance
  syncLockState()
}

export function lockScroll(reason: string) {
  locks.add(reason)
  syncLockState()
}

export function unlockScroll(reason: string) {
  locks.delete(reason)
  syncLockState()
}

export function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export function scrollToTarget(target: string | number) {
  const element =
    typeof target === 'string'
      ? document.querySelector<HTMLElement>(target)
      : null
  const top =
    typeof target === 'number'
      ? target
      : element
        ? Math.max(0, element.getBoundingClientRect().top + window.scrollY)
        : 0

  if (lenis) {
    lenis.scrollTo(top, { duration: 1.4 })
    return
  }

  window.scrollTo({
    top,
    behavior: prefersReducedMotion() ? 'auto' : 'smooth',
  })
}
