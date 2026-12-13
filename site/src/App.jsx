import { useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import { startScroll, refreshScroll } from './scroll'
import { warmImages } from './warm'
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
import { GlassFilter } from './components/ui/LiquidButton'
import { VideoModal } from './components/VideoStories'
import BookChoice from './components/BookChoice'

export default function App() {
  const { pathname } = useLocation()
  useEffect(() => {
    const io = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) }
    }), { threshold: 0.12 })
    const t = setTimeout(() => document.querySelectorAll('.rv:not(.in)').forEach((el) => io.observe(el)), 60)
    return () => { clearTimeout(t); io.disconnect() }
  }, [pathname])
  useEffect(() => startScroll(), [])
  useEffect(() => refreshScroll(), [pathname])
  useEffect(() => warmImages(), [pathname])

  // Liquid-glass highlight that follows the pointer.
  useEffect(() => {
    const GLASS = '.header, .bookbar form, .pcard .pbody, .room, .offer, .cols4 > div, .cform, .btn-ghost, .nav-cta, .to-top, .legal-box'
    let raf = 0
    let last = null
    const paint = () => {
      raf = 0
      const el = last.target.closest?.(GLASS)
      if (!el) return
      const r = el.getBoundingClientRect()
      el.style.setProperty('--mx', `${((last.clientX - r.left) / r.width) * 100}%`)
      el.style.setProperty('--my', `${((last.clientY - r.top) / r.height) * 100}%`)
    }
    const on = (e) => {
      if (e.pointerType !== 'mouse') return
      last = e
      if (!raf) raf = requestAnimationFrame(paint)
    }
    window.addEventListener('pointermove', on, { passive: true })
    return () => { cancelAnimationFrame(raf); window.removeEventListener('pointermove', on) }
  }, [])

  return (
    <>
      <div className="ambient" aria-hidden="true" />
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
      <GlassFilter />
      <VideoModal />
      <BookChoice />
      <ScrollToTop />
      <MobileDock />
    </>
  )
}
