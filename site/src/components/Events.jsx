import Img from './Img'
import { Link } from 'react-router-dom'
import { eventTypes } from '../data/content'
import useReveal from '../useReveal'
import { LiquidButton } from './ui/LiquidButton'
export default function Events() {
  const r = useReveal()
  return (
    <section className="band sand" id="events">
      <div className="sec wrap">
        <div className="split rv" ref={r}>
          <div>
            <p className="eyebrow">Events &amp; celebrations</p>
            <h2>Occasions, <em>arranged</em> end to end.</h2>
            <p className="muted">From small family gatherings to larger celebrations, our team plans space, food and stay together.</p>
            <LiquidButton as={Link} to="/#contact" variant="gold" style={{ marginTop: 24 }}>Plan an event</LiquidButton>
          </div>
          <div>
            <div className="figure evfig"><Img src="/images/p/aqua-vista/conference-02.webp" sizes="(max-width: 960px) 100vw, 720px" alt="Conference hall at Aqua Vista" /><span className="figure-cap">Aqua Vista · Conference hall</span></div>
            <ul className="list">{eventTypes.map(([t, d]) => <li key={t}><b>{t}</b><span>{d}</span></li>)}</ul>
          </div>
        </div>
      </div>
    </section>
  )
}
