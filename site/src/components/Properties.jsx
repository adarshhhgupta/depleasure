import { Link } from 'react-router-dom'
import { properties } from '../data/properties'

export default function Properties() {
  return (
    <section className="hscroll" id="properties" data-scroll="sticky">
      <div className="hs-sticky">
        <div className="wrap head rv">
          <p className="eyebrow">Our properties</p>
          <h2>
            Each with its <em>own light.</em>
          </h2>
        </div>
        <div className="hs-track">
          {properties.map((p, i) => (
            <Link to={p.path} className="pcard" key={p.slug}>
              <div className="pimg">
                <img
                  src={p.images[0]}
                  alt={`${p.name} in ${p.place}`}
                  loading="lazy"
                  onError={(e) => {
                    e.currentTarget.style.visibility = 'hidden'
                  }}
                />
              </div>
              <div className="pbody">
                <span className="where">0{i + 1} · {p.place}</span>
                <h3>{p.name}</h3>
                <p>{p.tagline}</p>
                <span className="more">View property →</span>
              </div>
            </Link>
          ))}
        </div>
        <p className="swipe-hint wrap" aria-hidden="true">Swipe to explore →</p>
        <p className="hs-hint wrap" aria-hidden="true">Keep scrolling to move through the stays →</p>
      </div>
    </section>
  )
}
