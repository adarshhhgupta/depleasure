import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { heroSlides } from '../data/properties'

export default function Hero() {
  const [i, setI] = useState(0)

  useEffect(() => {
    const t = setInterval(() => setI((n) => (n + 1) % heroSlides.length), 6000)
    return () => clearInterval(t)
  }, [])

  return (
    <section className="hero" aria-label="Depleasure properties showcase">
      {heroSlides.map((slide, n) => (
        <div
          key={slide.label}
          className={`hero-slide ${n === i ? 'on' : ''}`}
          style={{ backgroundImage: `url(${slide.src})` }}
          role="img"
          aria-label={slide.label}
          aria-hidden={n !== i}
        />
      ))}
      <div className="hero-shade" />
      <div className="wrap hero-copy">
        <p className="kicker">Three properties · One standard of care</p>
        <h1>
          Stay where the <em>horizon</em> meets the everyday.
        </h1>
        <p className="lead">
          Coastal stays in New Digha and Mandarmani, and a quiet hill retreat in Darjeeling.
        </p>
        <div className="row">
          <Link to="/#properties" className="btn">Explore our stays</Link>
          <Link to="/#book" className="btn-ghost">Check availability</Link>
        </div>
      </div>
      <div className="dots" role="tablist" aria-label="Choose hero slide">
        {heroSlides.map((slide, n) => (
          <button
            key={slide.label}
            type="button"
            aria-label={`Slide ${n + 1}: ${slide.label}`}
            aria-selected={n === i}
            className={n === i ? 'on' : ''}
            onClick={() => setI(n)}
          />
        ))}
      </div>
    </section>
  )
}
