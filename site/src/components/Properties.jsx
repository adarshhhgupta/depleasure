import { Link } from 'react-router-dom'
import { properties } from '../data/properties'
import useReveal from '../useReveal'

export default function Properties() {
  const r = useReveal()
  return (
    <section className="sec wrap" id="properties" style={{ paddingTop: 0 }}>
      <div className="head">
        <p className="eyebrow">Our properties</p>
        <h2>
          Each with its <em>own light.</em>
        </h2>
      </div>
      <div className="cards3 rv" ref={r}>
        {properties.map((p) => (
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
              <span className="where">{p.place}</span>
              <h3>{p.name}</h3>
              <p>{p.tagline}</p>
              <span className="more">View property →</span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}
