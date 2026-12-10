import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import ScrollToTop from './components/ScrollToTop'
import HomePage from './pages/HomePage'
import AquaVistaPage from './pages/AquaVistaPage'
import BalukonaPage from './pages/BalukonaPage'
import NorlingPage from './pages/NorlingPage'
import PrivacyPage from './pages/PrivacyPage'
import TermsPage from './pages/TermsPage'

export default function App() {
  return (
    <>
      <Navbar />
      <main>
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
    </>
  )
}
