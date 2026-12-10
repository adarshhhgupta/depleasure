import { Link } from 'react-router-dom'
import { offers } from '../data/content'
import useReveal from '../useReveal'
export default function Offers() {
  const r = useReveal()
  return (
    <section className="sec wrap" id="offers">
      <div className="head rv"><p className="eyebrow">Offers</p><h2>Reasons to <em>book direct.</em></h2></div>
      <div className="cards3 snap rv" ref={r}>
        {offers.map(([t, d, tag]) => (
          <article className="offer" key={t}>
            <span className="tag">{tag}</span>
            <h3>{t}</h3>
            <p>{d}</p>
            <Link to="/#book" className="more">Book now →</Link>
          </article>
        ))}
      </div>
    </section>
  )
}
