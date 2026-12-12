import { experiences } from '../data/content'
import useReveal from '../useReveal'
const IMG = ['/images/p/balukona-beach-resort/t/view-01.webp', '/images/p/norling-retreat/t/lounge-05.webp', '/images/p/norling-retreat/t/dining-01.webp', '/images/p/aqua-vista/t/pool-01.webp']
export default function Experiences() {
  const r = useReveal()
  return (
    <section className="band" id="experiences">
      <div className="sec wrap">
        <div className="head rv"><p className="eyebrow">Experiences</p><h2>Unhurried days, <em>thoughtfully</em> arranged.</h2></div>
        <div className="cols4 rv" ref={r}>
          {experiences.map(([t, d], i) => <div key={t} className="xp"><img src={IMG[i % IMG.length]} alt="" loading="lazy" /><b>{t}</b><span>{d}</span></div>)}
        </div>
      </div>
    </section>
  )
}
