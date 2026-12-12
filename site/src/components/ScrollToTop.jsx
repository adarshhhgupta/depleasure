import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { scrollTo } from '../scroll'

export default function ScrollToTop() {
  const { pathname, hash, key } = useLocation()
  const at = useRef(null)
  const [show, setShow] = useState(false)

  // `key` changes on every click, so choosing the same menu link again still scrolls.
  useEffect(() => {
    const samePage = at.current === pathname
    at.current = pathname
    if (hash) {
      const t = setTimeout(() => { const el = document.getElementById(hash.slice(1)); if (el) scrollTo(el) }, 80)
      return () => clearTimeout(t)
    }
    scrollTo(0, { instant: !samePage })
  }, [pathname, hash, key])

  useEffect(() => {
    const on = () => setShow(window.scrollY > 700)
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])

  return (
    <button className={`to-top ${show ? 'show' : ''}`} aria-label="Back to top" onClick={() => scrollTo(0)}>↑</button>
  )
}
