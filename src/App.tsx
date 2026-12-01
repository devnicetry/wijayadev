import { useCallback, useEffect, useState } from 'react'
import { Contact } from './components/Contact'
import { Cursor } from './components/Cursor'
import { Focus } from './components/Focus'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Loader } from './components/Loader'
import { Marquee } from './components/Marquee'
import { Menu } from './components/Menu'
import { Studio } from './components/Studio'
import { lockScroll, unlockScroll } from './lib/scroll'
import { useReveal } from './lib/useReveal'
import { useSmoothScroll } from './lib/useLenis'

const INTRO_KEY = 'wjy-intro'

function hasSeenIntro() {
  try {
    return window.sessionStorage.getItem(INTRO_KEY) === '1'
  } catch {
    return false
  }
}

function App() {
  const [showLoader, setShowLoader] = useState(() => !hasSeenIntro())
  const [introReady, setIntroReady] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [lightHeader, setLightHeader] = useState(false)

  useSmoothScroll()
  useReveal()

  useEffect(() => {
    if (!showLoader) {
      const timer = window.setTimeout(() => setIntroReady(true), 60)
      return () => window.clearTimeout(timer)
    }
  }, [showLoader])

  useEffect(() => {
    if (!showLoader) return
    lockScroll('loader')
    return () => unlockScroll('loader')
  }, [showLoader])

  useEffect(() => {
    let frame = 0

    const check = () => {
      frame = 0
      const contact = document.getElementById('contact')
      setLightHeader(
        contact ? contact.getBoundingClientRect().top <= 90 : false,
      )
    }

    const schedule = () => {
      if (frame) return
      frame = window.requestAnimationFrame(check)
    }

    check()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)

    return () => {
      window.cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
  }, [])

  const openMenu = useCallback(() => setMenuOpen(true), [])
  const closeMenu = useCallback(() => setMenuOpen(false), [])

  const handleLoaderReveal = useCallback(() => {
    setIntroReady(true)
  }, [])

  const handleLoaderDone = useCallback(() => {
    setShowLoader(false)
    try {
      window.sessionStorage.setItem(INTRO_KEY, '1')
    } catch {
      // Session storage can be unavailable in private contexts.
    }
  }, [])

  return (
    <>
      {showLoader && (
        <Loader
          onReveal={handleLoaderReveal}
          onDone={handleLoaderDone}
        />
      )}

      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <div className="site" inert={showLoader || menuOpen}>
        <Header
          light={lightHeader}
          ready={introReady}
          onOpenMenu={openMenu}
        />

        <main id="main">
          <Hero ready={introReady} />
          <Marquee />
          <Focus />
          <Studio />
          <Contact />
        </main>
      </div>

      <Menu open={menuOpen} onClose={closeMenu} />
      <Cursor />
      <div className="grain" aria-hidden="true" />
    </>
  )
}

export default App
