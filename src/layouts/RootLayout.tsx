import { Suspense, useCallback, useEffect, useState } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Lenis from 'lenis'
import { Header } from '../components/Header/Header'
import { Footer } from '../components/Footer/Footer'
import { ScrollProgress } from '../components/ScrollProgress/ScrollProgress'
import { RevealObserver } from '../components/RevealObserver/RevealObserver'
import { FloatingActions } from '../components/FloatingActions/FloatingActions'
import styles from './RootLayout.module.css'

export function RootLayout() {
  const [lenis, setLenis] = useState<Lenis | null>(null)

  useEffect(() => {
    // Défilement fluide, sauf si l'utilisateur a demandé moins d'animations (accessibilité)
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const l = new Lenis({
      lerp: 0.08,
      wheelMultiplier: 1,
      touchMultiplier: 1.5,
      autoRaf: true,
    })
    setLenis(l)
    return () => { l.destroy() }
  }, [])

  // Changement de page : retour en haut, ou défilement jusqu'à l'ancre (#solutions…)
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) {
      const id = window.setTimeout(() => {
        const el = document.getElementById(decodeURIComponent(hash.slice(1)))
        if (el) {
          if (lenis) lenis.scrollTo(el, { offset: -72 })
          else el.scrollIntoView({ behavior: 'smooth' })
        }
      }, 80)
      return () => window.clearTimeout(id)
    }
    if (lenis) lenis.scrollTo(0, { immediate: true })
    window.scrollTo(0, 0)
  }, [pathname, hash, lenis])

  const scrollTop = useCallback(() => {
    if (lenis) lenis.scrollTo(0)
    else window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [lenis])

  return (
    <div className={styles.layout}>
      <a href="#contenu" className="skip-link">Aller au contenu</a>
      <RevealObserver />
      <ScrollProgress lenis={lenis} />
      <Header />
      <main id="contenu" tabIndex={-1} className={styles.main}>
        <Suspense fallback={<div className="page-loader" aria-label="Chargement" />}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
      <FloatingActions onTop={scrollTop} />
    </div>
  )
}
