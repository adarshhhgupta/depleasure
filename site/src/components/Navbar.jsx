import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { onScroll } from '../scroll'
import { properties } from '../data/properties'
import { LiquidButton } from './ui/LiquidButton'

const DARK = '.hero, .phero, .band:not(.sand), .tourfeat, .showcase, .pcard, .vmodal'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)
  const [scrolled, setScrolled] = useState(false)
  const { pathname } = useLocation()
  const [overDark, setOverDark] = useState(true)
  const onPhoto = overDark && !open && !/privacy|terms/.test(pathname)
  const bar = useRef(null)

  useEffect(() => onScroll((y, max) => {
    setScrolled(y > 40)
    // Switch the header to white type whenever it sits over a photo or a dark section.
    const under = document.elementFromPoint(window.innerWidth / 2, 96)
    setOverDark(!!under?.closest(DARK))
    if (bar.current) bar.current.style.transform = `scaleX(${max > 0 ? Math.min(1, y / max) : 0})`
  }), [])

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
    <header className={`header ${scrolled ? 'scrolled' : ''} ${open ? 'is-open' : ''} ${onPhoto ? 'on-photo' : ''}`}>
      <div className="progress" ref={bar} />
      <div className="topbar">
        <span>Book direct for the best available rate</span>
        <Link to="/#contact">Contact us</Link>
      </div>
      <nav className="nav wrap" aria-label="Main navigation">
        <Link to="/" className="brand" onClick={close}>
          <img
            src="/images/logo.webp"
            width="320"
            height="192"
            alt="De Pleasure Hotels & Hospitality"
            className="brand-logo"
          />
        </Link>
        <div className={`menu ${open ? 'open' : ''}`} id="primary-menu" data-lenis-prevent>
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
            <LiquidButton as={Link} to="/#book" variant="gold" onClick={close}>Check availability</LiquidButton>
            <p>Aqua Vista · Balukona · Norling</p>
          </div>
        </div>
        <LiquidButton as={Link} to="/#book" variant="clear" className="nav-cta" onClick={close}>Reserve</LiquidButton>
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
