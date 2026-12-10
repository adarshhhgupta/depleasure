import { useEffect, useRef, useState } from 'react'
import useReveal from '../useReveal'

function Count({ to }) {
  const ref = useRef(null)
  const [n, setN] = useState(0)
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      io.disconnect()
      const t0 = performance.now()
      const step = (t) => { const k = Math.min((t - t0) / 1400, 1); setN(Math.round(to * (1 - Math.pow(1 - k, 3)))); if (k < 1) requestAnimationFrame(step) }
      requestAnimationFrame(step)
    }, { threshold: 0.6 })
    io.observe(ref.current)
    return () => io.disconnect()
  }, [to])
  return <span ref={ref}>{n}</span>
}
const STATEMENT = 'Two beaches on the Bay of Bengal. One retreat in the *Darjeeling *hills. One way of *looking *after *you.'.split(' ')

export default function About() {
  const r = useReveal()
  return (
    <section className="sec wrap" id="about">
      <div className="statement" data-scroll="sticky">
        <div className="statement-in">
          <p style={{ '--n': STATEMENT.length }}>
            {STATEMENT.map((w, i) => (
              <span key={i} className={w.startsWith('*') ? 'hl' : ''} style={{ '--i': i }}>
                {w.replaceAll('*', '')}{' '}
              </span>
            ))}
          </p>
        </div>
      </div>
      <div className="split rv" ref={r}>
        <div>
          <p className="eyebrow">About Depleasure</p>
          <h2>One group, <em>three</em> distinct places.</h2>
        </div>
        <div>
          <p className="muted">Depleasure Hotels &amp; Hospitality operates three stays across eastern India: a coastal hotel in New Digha, a beach resort in Mandarmani and a hill retreat in Darjeeling.</p>
          <p className="muted">Each property keeps its own character, with the same attention to comfort, service and honest hospitality.</p>
          <div className="stats"><div><b><Count to={3} /></b><span>Properties</span></div><div><b><Count to={2} /></b><span>Coasts &amp; hills</span></div><div><b><Count to={1} /></b><span>Team</span></div></div>
        </div>
      </div>
    </section>
  )
}
