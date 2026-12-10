import { useEffect, useState } from 'react'
import { reviews } from '../data/content'

export default function Feedback() {
  const [i, setI] = useState(0)

  useEffect(() => {
    const t = setInterval(() => setI((n) => (n + 1) % reviews.length), 7000)
    return () => clearInterval(t)
  }, [])

  return (
    <section className="band" id="feedback">
      <div className="sec wrap center">
        <p className="eyebrow">Guest words</p>
        <blockquote key={i} className="quote">
          “{reviews[i][0]}”
        </blockquote>
        <cite>{reviews[i][1]} · replace with verified guest reviews</cite>
        <div className="dots light" role="tablist" aria-label="Choose review">
          {reviews.map((_, n) => (
            <button
              key={n}
              type="button"
              aria-label={`Review ${n + 1}`}
              aria-selected={n === i}
              className={n === i ? 'on' : ''}
              onClick={() => setI(n)}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
