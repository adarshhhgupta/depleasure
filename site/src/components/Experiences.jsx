import { experiences } from '../data/content'
import useReveal from '../useReveal'
export default function Experiences() {
  const r = useReveal()
  return (
    <section className="band" id="experiences">
      <div className="sec wrap">
        <div className="head rv"><p className="eyebrow">Experiences</p><h2>Unhurried days, <em>thoughtfully</em> arranged.</h2></div>
        <div className="cols4 rv" ref={r}>
          {experiences.map(([t, d]) => <div key={t}><b>{t}</b><span>{d}</span></div>)}
        </div>
      </div>
    </section>
  )
}
