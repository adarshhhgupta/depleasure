import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

// Fixed action bar shown on phones only (hidden by CSS on larger screens).
export default function MobileDock() {
  const [show, setShow] = useState(false)
  useEffect(() => {
    const on = () => setShow(window.scrollY > 420)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  return (
    <div className={`mdock ${show ? 'show' : ''}`}>
      <Link to="/#contact" className="md-ghost">Enquire</Link>
      <button type="button" className="md-main" onClick={() => window.dispatchEvent(new Event('open-booking'))}>
        Check availability
      </button>
    </div>
  )
}
