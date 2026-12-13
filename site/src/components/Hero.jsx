import { useCallback, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { heroSlides } from '../data/properties'
import { HeroImg, blurOf } from './Img'
import { LiquidButton } from './ui/LiquidButton'

const N = heroSlides.length

export default function Hero() {
  const [i, setI] = useState(0) // slide on screen
  const [want, setWant] = useState(0) // slide asked for; shown as soon as it has loaded
  const [prev, setPrev] = useState(null)
  const [ready, setReady] = useState({})
  const root = useRef(null)
  const visible = useRef(true)

  const markReady = useCallback((n) => setReady((r) => (r[n] ? r : { ...r, [n]: true })), [])

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { visible.current = e.isIntersecting })
    io.observe(root.current)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    if (want === i || !ready[want]) return
    setPrev(i)
    setI(want)
  }, [want, i, ready])

  useEffect(() => {
    const t = setInterval(() => { if (visible.current && !document.hidden) setWant((i + 1) % N) }, 6000)
    return () => clearInterval(t)
  }, [i])

  // Only the slides in use are in the page; the next one loads after the first has arrived.
  const mounted = new Set([i, want, prev])
  if (ready[i]) mounted.add((i + 1) % N)

  return (
    <section className="hero" aria-label="Depleasure properties showcase" ref={root} style={{ backgroundImage: `url(${blurOf(heroSlides[0].src)})` }}>
      {heroSlides.map((slide, n) => mounted.has(n) && (
        <div key={slide.src} className={`hero-slide ${n === i ? 'on' : ''}`} aria-hidden={n !== i}>
          <HeroImg src={slide.src} alt={`${slide.property}: ${slide.label}`} priority={n === 0 || n === want} onReady={() => markReady(n)} />
        </div>
      ))}
      <div className="hero-shade" />
      <div className="hero-tag" key={i} aria-live="polite">
        <b>{heroSlides[i].property}</b>
        <span>{heroSlides[i].label}</span>
      </div>
      <div className="wrap hero-copy">
        <p className="kicker">Three properties · One standard of care</p>
        <h1>
          Stay where the <em>horizon</em> meets the everyday.
        </h1>
        <p className="lead">
          Coastal stays in New Digha and Mandarmani, and a quiet hill retreat in Darjeeling.
        </p>
        <div className="row hero-actions">
          <LiquidButton as={Link} to="/#properties" variant="gold">Explore our stays</LiquidButton>
          <LiquidButton as={Link} to="/#book" variant="clear">Check availability</LiquidButton>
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
            onClick={() => setWant(n)}
          />
        ))}
      </div>
    </section>
  )
}
