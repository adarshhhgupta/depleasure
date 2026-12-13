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
const STATEMENT = 'Sunrise over the sea at *New *Digha. Long, quiet sands at *Mandarmani. Mist and tea gardens in *Darjeeling. Three places, one *warm *welcome.'.split(' ')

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
          <p className="muted">Bengal's favourite getaways, each with a Depleasure stay of its own. In New Digha, Aqua Vista puts you close to the Bay of Bengal, with sea air in the mornings and a pool to come back to. In Mandarmani, Balukona Beach Resort sits on one of the coast's wide, unhurried beaches, made for long walks and golden evenings. In Darjeeling, Norling Retreat is a quiet hill stay near the Circuit House, for misty mornings, hot tea and the hills at your window.</p>
          <p className="muted">Three very different places, looked after by one team with the same care, comfort and honest hospitality.</p>
          <div className="stats"><div><b><Count to={3} /></b><span>Properties</span></div><div><b><Count to={2} /></b><span>Coasts &amp; hills</span></div><div><b><Count to={1} /></b><span>Team</span></div></div>
        </div>
      </div>
    </section>
  )
}
