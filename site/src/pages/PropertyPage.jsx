import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import BookingBar from '../components/BookingBar'
import useReveal from '../useReveal'
import { properties, roomPic } from '../data/properties'

export default function PropertyPage({ property: p }) {
  const r1 = useReveal()
  const r2 = useReveal()
  const r3 = useReveal()
  const others = properties.filter((x) => x.slug !== p.slug)
  const views = [...new Set(p.rooms.map((r) => r.view).filter(Boolean))]
  const [view, setView] = useState('All')
  useEffect(() => setView('All'), [p.slug])
  const rooms = p.rooms.map((r, i) => ({ ...r, i })).filter((r) => view === 'All' || r.view === view)

  useEffect(() => {
    document.title = `${p.name}, ${p.place} — Depleasure Hotels & Hospitality`
    const meta = document.querySelector('meta[name="description"]')
    if (meta) {
      meta.setAttribute('content', `${p.name} in ${p.place}. ${p.address}. ${p.tagline}`)
    }
  }, [p])

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Hotel',
    name: p.name,
    description: p.desc,
    address: {
      '@type': 'PostalAddress',
      streetAddress: p.address,
      addressLocality: p.place,
      addressRegion: 'West Bengal',
      addressCountry: 'IN',
    },
    parentOrganization: {
      '@type': 'Organization',
      name: 'De Pleasure Hotels & Hospitality',
    },
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <section className="phero" style={{ backgroundImage: `url(${p.images[0]})` }}>
        <div className="hero-shade" />
        <div className="wrap hero-copy">
          <p className="kicker">{p.place}</p>
          <h1>{p.name}</h1>
          <p className="lead">{p.tagline}</p>
        </div>
      </section>

      <BookingBar defaultProperty={p.slug} />

      <section className="sec wrap">
        <div className="split rv" ref={r1}>
          <div>
            <p className="eyebrow">{p.address}</p>
            <h2>
              About <em>{p.name}</em>
            </h2>
            <p className="muted">{p.desc}</p>
            <div className="chips">
              {p.highlights.map((h) => (
                <span key={h}>{h}</span>
              ))}
            </div>
          </div>
          <div className="facts">
            {p.facts.map(([a, b]) => (
              <div key={a}>
                <b>{a}</b>
                <span>{b}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec wrap" style={{ paddingTop: 0 }}>
        <div className="head rv">
          <p className="eyebrow">Rooms</p>
          <h2>
            {p.rooms.some((r) => /suite/i.test(r.name)) ? <>Rooms &amp; <em>suites</em></> : <>Our <em>rooms</em></>}
          </h2>
        </div>
        {views.length > 1 && (
          <div className="rfilter" role="group" aria-label="Filter rooms by view">
            {['All', ...views].map((v) => (
              <button key={v} type="button" className={view === v ? 'on' : ''} aria-pressed={view === v} onClick={() => setView(v)}>
                {v}
              </button>
            ))}
          </div>
        )}
        <div className="cards3 snap rv" ref={r2}>
          {rooms.map((r) => (
            <article className="room" key={r.i}>
              <div className="rimg">
                <img
                  src={roomPic(p.slug, r.i)}
                  alt={`${r.name}${r.view ? `, ${r.view}` : ''} at ${p.name}`}
                  loading="lazy"
                  onError={(e) => {
                    e.currentTarget.style.visibility = 'hidden'
                  }}
                />
                {r.view && <span className="rview">{r.view}</span>}
              </div>
              <h3>{r.name}</h3>
              <p>{r.desc}</p>
              {r.features?.length > 0 && (
                <ul className="rfeat">
                  {r.features.map((f) => <li key={f}>{f}</li>)}
                </ul>
              )}
              <div className="rmeta">
                <span>
                  {r.numbers ? `${r.numbers.length} ${r.numbers.length === 1 ? 'room' : 'rooms'} · ` : ''}Rate on request
                </span>
                <Link to="#book">Reserve</Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="band sand">
        <div className="sec wrap">
          <div className="head rv">
            <p className="eyebrow">Also in the group</p>
            <h2>
              Discover our <em>other stays.</em>
            </h2>
          </div>
          <div className="cards3 two snap rv" ref={r3}>
            {others.map((o) => (
              <Link to={o.path} className="pcard" key={o.slug}>
                <div className="pimg">
                  <img
                    src={o.images[0]}
                    alt={`${o.name} in ${o.place}`}
                    loading="lazy"
                    onError={(e) => {
                      e.currentTarget.style.visibility = 'hidden'
                    }}
                  />
                </div>
                <div className="pbody">
                  <span className="where">{o.place}</span>
                  <h3>{o.name}</h3>
                  <span className="more">View property →</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
