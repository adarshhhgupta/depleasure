import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import BookingBar from '../components/BookingBar'
import Img, { HeroImg, blurOf, tone } from '../components/Img'
import { scrollTo } from '../scroll'
import useReveal from '../useReveal'
import { properties, roomPic } from '../data/properties'
import { photos, tours } from '../data/photos'
import RoomTour from '../components/RoomTour'
import { GuestStories, Moments } from '../components/VideoStories'
import { guestVideos, moments, welcomePhotos, showcases } from '../data/videos'
import Showcase from '../components/Showcase'
import { PropertyAmenities } from '../components/Amenities'
import PhotoGallery from '../components/PhotoGallery'
import { LiquidButton } from '../components/ui/LiquidButton'

const openTour = (slug, room) => window.dispatchEvent(new CustomEvent('open-tour', { detail: { slug, room } }))
const ORDER = ['Exterior', 'Dining', 'Swimming pool', 'Views', 'Terrace', 'Lounges & common areas', 'Reception', 'Conference & events', 'Parking', 'Bathrooms']
const SPACE_NOTE = {
  'Dining': 'Restaurant & dining', 'Swimming pool': 'Pool & deck', 'Lounges & common areas': 'Lounges', 'Reception': 'Reception',
  'Exterior': 'Exterior', 'Views': 'Views', 'Conference & events': 'Conference & business', 'Terrace': 'Terrace', 'Parking': 'Parking', 'Bathrooms': 'Bathrooms',
}

export default function PropertyPage({ property: p }) {
  const r1 = useReveal()
  const r2 = useReveal()
  const r3 = useReveal()
  const others = properties.filter((x) => x.slug !== p.slug)
  const views = [...new Set(p.rooms.map((r) => r.view).filter(Boolean))]
  const [view, setView] = useState('All')
  const [gcat, setGcat] = useState('All')
  const gallery = photos[p.slug] || []
  const tour = tours[p.slug] || []
  const spaces = [...new Set(gallery.map((g) => g.cat))].filter((c) => c !== 'Rooms').sort((a, b) => ORDER.indexOf(a) - ORDER.indexOf(b)).map((c) => ({ c, list: gallery.filter((g) => g.cat === c) }))
  const tourCount = tour.reduce((a, r) => a + r.scenes.length, 0)
  useEffect(() => { setView('All'); setGcat('All') }, [p.slug])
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
      <section className="phero" style={{ backgroundImage: `url(${blurOf(p.images[0])})` }}>
        <div className="phero-img"><HeroImg src={p.images[0]} alt={`${p.name}, ${p.place}`} priority /></div>
        <div className="hero-shade" />
        <div className="wrap hero-copy">
          <p className="kicker">{p.place}</p>
          <h1>{p.name}</h1>
          <p className="lead">{p.tagline}</p>
        </div>
      </section>

      <BookingBar defaultProperty={p.slug} />
      {showcases[p.slug] && (
        <Showcase {...showcases[p.slug]} eyebrow={`Property film · ${p.name}`} title={<>Take the <em>tour.</em></>}
          text="A short film of the hotel, from the lobby to the pool. Sound is off until you turn it on." />
      )}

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
              <div className="rimg" style={tone(roomPic(p.slug, r, r.i))}>
                <Img
                  sizes="(max-width: 700px) 82vw, (max-width: 960px) 92vw, 410px"
                  src={roomPic(p.slug, r, r.i)}
                  alt={`${r.name}${r.view ? `, ${r.view}` : ''} at ${p.name}`}
                />
                {r.view && <span className="rview">{r.view}</span>}
                {r.tour && (
                  <button type="button" className="rtour" onClick={() => openTour(p.slug, r.tour)} aria-label={`Room tour: ${r.name}`}>
                    <span aria-hidden="true">◉</span> Room tour
                  </button>
                )}
              </div>
              <h3>{r.name}</h3>
              {r.size && (
                <div className="rspec">
                  {r.size.split('·').map((x) => <span key={x}>{x.trim()}</span>)}
                </div>
              )}
              <p>{r.desc}</p>
              {r.features?.length > 0 && (
                <ul className="rfeat">
                  {r.features.map((f) => <li key={f}>{f}</li>)}
                </ul>
              )}
              <div className="rmeta">
                <span className="rcount">
                  {r.numbers && <b>{r.numbers.length} {r.numbers.length === 1 ? 'room' : 'rooms'}</b>}
                  <small>Rate on request</small>
                </span>
                <LiquidButton as={Link} to="#book" variant="clear" className="lq-link">Reserve</LiquidButton>
              </div>
            </article>
          ))}
        </div>
      </section>


      <PropertyAmenities slug={p.slug} name={p.name} />

      {tour.length > 0 && (
        <section className="tourfeat">
          <div className="tourfeat-bg"><Img src={tour[0].scenes[0]} sizes="(max-width: 700px) 100vw, 120vw" alt="" /></div>
          <div className="wrap tourfeat-in">
            <div>
              <p className="eyebrow">Virtual room tour</p>
              <h2>Step <em>inside</em> before you arrive.</h2>
              <p className="lead">Walk room by room through {p.name}: {tour.length - 1} room types and {tourCount} views. Drag to look around, or let it play.</p>
              <LiquidButton variant="gold" onClick={() => openTour(p.slug)}>Start the tour</LiquidButton>
            </div>
            <div className="tourfeat-rooms">
              {tour.map((t) => (
                <button type="button" key={t.name} onClick={() => openTour(p.slug, t.name)}>
                  <Img src={t.scenes[0]} sizes="(max-width: 700px) 45vw, 220px" alt="" />
                  <span><b>{t.name}</b><small>{t.scenes.length} view{t.scenes.length > 1 ? 's' : ''}</small></span>
                </button>
              ))}
            </div>
          </div>
        </section>
      )}

      <Moments list={moments[p.slug]} name={p.name} />

      {spaces.length > 0 && (
        <section className="sec wrap">
          <div className="head rv">
            <p className="eyebrow">Spaces</p>
            <h2>Everything <em>around</em> your room.</h2>
          </div>
          <div className="spaces">
            {spaces.map(({ c, list }, k) => (
              <button type="button" key={c} className={`space s${k}`} style={k === spaces.length - 1 && (spaces.length + 3) % 4 ? { gridColumn: `span ${5 - ((spaces.length + 3) % 4)}` } : undefined} onClick={() => { setGcat(c); scrollTo(document.getElementById('pgallery')) }}>
                <Img src={list[0].src} sizes={k === 0 ? '(max-width: 900px) 92vw, 650px' : '(max-width: 900px) 46vw, 480px'} alt={`${c} at ${p.name}`} />
                <span><b>{SPACE_NOTE[c] || c}</b><small>{list.length} photo{list.length > 1 ? 's' : ''} →</small></span>
              </button>
            ))}
          </div>
        </section>
      )}

      <section className="sec wrap" style={{ paddingTop: 0 }}>
        <div className="head rv">
          <p className="eyebrow">Gallery · {gallery.length} photos</p>
          <h2>{p.name}, <em>in pictures.</em></h2>
        </div>
        <PhotoGallery items={gallery} id="pgallery" cat={gcat} onCat={setGcat} limit={18} />
      </section>

      <RoomTour slug={p.slug} propertyName={p.name} />

      <GuestStories list={guestVideos[p.slug]} photos={welcomePhotos[p.slug]} lead={`Real guests, in their own words, about their stay at ${p.name}.`} />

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
                <div className="pimg" style={tone(o.images[0])}>
                  <Img
                    sizes="(max-width: 700px) 82vw, (max-width: 960px) 92vw, 640px"
                    src={o.images[0]}
                    alt={`${o.name} in ${o.place}`}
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
