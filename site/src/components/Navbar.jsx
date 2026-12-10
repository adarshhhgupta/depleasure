import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { properties } from '../data/properties'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)
  const [scrolled, setScrolled] = useState(false)
  const [prog, setProg] = useState(0)

  useEffect(() => {
    const on = () => {
      const h = document.documentElement
      setScrolled(window.scrollY > 40)
      setProg(h.scrollHeight - h.clientHeight > 0 ? window.scrollY / (h.scrollHeight - h.clientHeight) : 0)
    }
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false)
    }
    const onTapOutside = (e) => {
      if (!e.target.closest('.header')) setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    window.addEventListener('pointerdown', onTapOutside)
    document.documentElement.classList.add('menu-open')
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('pointerdown', onTapOutside)
      document.documentElement.classList.remove('menu-open')
    }
  }, [open])

  return (
    <header className={`header ${scrolled ? 'scrolled' : ''} ${open ? 'is-open' : ''}`}>
      <div className="progress" style={{ transform: `scaleX(${prog})` }} />
      <div className="topbar">
        <span>Book direct for the best available rate</span>
        <Link to="/#contact">Contact us</Link>
      </div>
      <nav className="nav wrap" aria-label="Main navigation">
        <Link to="/" className="brand" onClick={close}>
          <img
            src="/images/logo.png"
            alt="De Pleasure Hotels & Hospitality"
            className="brand-logo"
          />
        </Link>
        <div className={`menu ${open ? 'open' : ''}`} id="primary-menu">
          <Link to="/#about" onClick={close}>About</Link>
          <div className="dd">
            <Link to="/#properties" onClick={close}>Properties</Link>
            <div className="dd-list">
              {properties.map((p) => (
                <Link key={p.slug} to={p.path} onClick={close}>
                  {p.name}
                </Link>
              ))}
            </div>
          </div>
          <Link to="/#experiences" onClick={close}>Experiences</Link>
          <Link to="/#culinary" onClick={close}>Dining</Link>
          <Link to="/#events" onClick={close}>Events</Link>
          <Link to="/#offers" onClick={close}>Offers</Link>
          <Link to="/#gallery" onClick={close}>Gallery</Link>
          <Link to="/#feedback" onClick={close}>Reviews</Link>
          <Link to="/#contact" onClick={close}>Contact</Link>
          <div className="menu-foot">
            <Link to="/#book" className="btn" onClick={close}>Check availability</Link>
            <p>Aqua Vista · Balukona · Norling</p>
          </div>
        </div>
        <Link to="/#book" className="btn-outline nav-cta" onClick={close}>Reserve</Link>
        <button
          type="button"
          className="burger"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="primary-menu"
          onClick={() => setOpen(!open)}
        >
          <span /><span /><span />
        </button>
      </nav>
    </header>
  )
}
