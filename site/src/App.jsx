import { useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import ScrollToTop from './components/ScrollToTop'
import MobileDock from './components/MobileDock'
import HomePage from './pages/HomePage'
import AquaVistaPage from './pages/AquaVistaPage'
import BalukonaPage from './pages/BalukonaPage'
import NorlingPage from './pages/NorlingPage'
import PrivacyPage from './pages/PrivacyPage'
import TermsPage from './pages/TermsPage'

export default function App() {
  const { pathname } = useLocation()
  useEffect(() => {
    const io = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) }
    }), { threshold: 0.12 })
    const t = setTimeout(() => document.querySelectorAll('.rv:not(.in)').forEach((el) => io.observe(el)), 60)
    return () => { clearTimeout(t); io.disconnect() }
  }, [pathname])
  // Scroll engine: writes --p (0..1) on scroll-driven elements every frame.
  useEffect(() => {
    let raf = 0
    const tick = () => {
      raf = 0
      const vh = window.innerHeight
      document.querySelectorAll('[data-scroll], .hero, .phero, .band, .figure').forEach((el) => {
        const r = el.getBoundingClientRect()
        if (r.bottom < -vh * 0.5 || r.top > vh * 1.5) return
        const mode = el.dataset.scroll || (el.matches('.hero, .phero') ? 'exit' : 'view')
        let p
        if (mode === 'exit') p = -r.top / r.height
        else if (mode === 'sticky') p = -r.top / Math.max(1, r.height - vh)
        else p = (vh - r.top) / (vh + r.height)
        el.style.setProperty('--p', Math.min(1, Math.max(0, p)).toFixed(4))
      })
    }
    const req = () => { if (!raf) raf = requestAnimationFrame(tick) }
    const t = setTimeout(tick, 80)
    window.addEventListener('scroll', req, { passive: true })
    window.addEventListener('resize', req)
    return () => { clearTimeout(t); cancelAnimationFrame(raf); window.removeEventListener('scroll', req); window.removeEventListener('resize', req) }
  }, [pathname])

  // Liquid-glass highlight that follows the pointer.
  useEffect(() => {
    const GLASS = '.header, .bookbar form, .pcard .pbody, .room, .offer, .cols4 > div, .cform, .btn-ghost, .nav-cta, .to-top, .legal-box'
    const on = (e) => {
      const el = e.target.closest?.(GLASS)
      if (!el) return
      const r = el.getBoundingClientRect()
      el.style.setProperty('--mx', `${((e.clientX - r.left) / r.width) * 100}%`)
      el.style.setProperty('--my', `${((e.clientY - r.top) / r.height) * 100}%`)
    }
    window.addEventListener('pointermove', on, { passive: true })
    return () => window.removeEventListener('pointermove', on)
  }, [])

  return (
    <>
      <div className="ambient" aria-hidden="true"><i /><i /><i /></div>
      <Navbar />
      <main key={pathname} className="page">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/aqua-vista" element={<AquaVistaPage />} />
          <Route path="/balukona-beach-resort" element={<BalukonaPage />} />
          <Route path="/norling-retreat" element={<NorlingPage />} />
          <Route path="/privacy" element={<PrivacyPage />} />
          <Route path="/terms" element={<TermsPage />} />
          <Route path="*" element={<HomePage />} />
        </Routes>
      </main>
      <Footer />
      <ScrollToTop />
      <MobileDock />
    </>
  )
}
