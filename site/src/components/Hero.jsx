import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { heroSlides } from '../data/properties'

export default function Hero() {
  const [i, setI] = useState(0)
  const copy = useRef(null)

  useEffect(() => {
    let raf = 0
    const on = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        if (window.matchMedia('(max-width: 700px)').matches) {
          if (copy.current) { copy.current.style.transform = ''; copy.current.style.opacity = '' }
          return
        }
        const y = Math.min(window.scrollY, 700)
        if (copy.current) {
          copy.current.style.transform = `translateY(${y * 0.25}px)`
          copy.current.style.opacity = String(1 - y / 650)
        }
      })
    }
    window.addEventListener('scroll', on, { passive: true })
    return () => { window.removeEventListener('scroll', on); cancelAnimationFrame(raf) }
  }, [])

  useEffect(() => {
    const t = setInterval(() => setI((n) => (n + 1) % heroSlides.length), 6000)
    return () => clearInterval(t)
  }, [])

  return (
    <section className="hero" aria-label="Depleasure properties showcase">
      {heroSlides.map((slide, n) => (
        <div
          key={slide.src}
          className={`hero-slide ${n === i ? 'on' : ''}`}
          style={{ backgroundImage: `url(${slide.src})` }}
          role="img"
          aria-label={`${slide.property}: ${slide.label}`}
          aria-hidden={n !== i}
        />
      ))}
      <div className="hero-shade" />
      <div className="hero-tag" key={i} aria-live="polite">
        <b>{heroSlides[i].property}</b>
        <span>{heroSlides[i].label}</span>
      </div>
      <div className="wrap hero-copy" ref={copy}>
        <p className="kicker">Three properties · One standard of care</p>
        <h1>
          Stay where the <em>horizon</em> meets the everyday.
        </h1>
        <p className="lead">
          Coastal stays in New Digha and Mandarmani, and a quiet hill retreat in Darjeeling.
        </p>
        <div className="row hero-actions">
          <Link to="/#properties" className="btn">Explore our stays</Link>
          <Link to="/#book" className="btn-ghost">Check availability</Link>
        </div>
      </div>
      <div className="cue" aria-hidden="true"><span />Scroll</div>
      <div className="dots" role="tablist" aria-label="Choose hero slide">
        {heroSlides.map((slide, n) => (
          <button
            key={slide.src}
            type="button"
            aria-label={`Slide ${n + 1}: ${slide.property}, ${slide.label}`}
            aria-selected={n === i}
            className={n === i ? 'on' : ''}
            onClick={() => setI(n)}
          />
        ))}
      </div>
    </section>
  )
}
