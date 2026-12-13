import { openBookChoice } from '../components/BookChoice'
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
import PropertyMap from '../components/PropertyMap'
import { LiquidButton } from '../components/ui/LiquidButton'

const openTour = (slug, room) => window.dispatchEvent(new CustomEvent('open-tour', { detail: { slug, room } }))
const ORDER = ['Exterior', 'Dining', 'Swimming pool', 'Views', 'Terrace', 'Lounges & common areas', 'Reception', 'Conference & events', 'Parking', 'Bathrooms']
const SPACE_NOTE = {
  'Dining': 'Restaurant & dining', 'Swimming pool': 'Pool & deck', 'Lounges & common areas': 'Lounges', 'Reception': 'Reception',
  'Exterior': 'Exterior', 'Views': 'Views', 'Conference & events': 'Conference & business', 'Terrace': 'Terrace', 'Parking': 'Parking', 'Bathrooms': 'Bathrooms',
}

function RoomCard({ g, p, view }) {
  const first = Math.max(0, g.variants.findIndex((v) => v.view === view))
  const [k, setK] = useState(first)
  useEffect(() => setK(first), [first])
  const r = g.variants[k] || g.variants[0]
  const size = r.size
  const features = r.features
  const tour = r.tour || g.variants.find((v) => v.tour)?.tour
  const n = r.numbers?.length
  return (
    <article className="room">
      <div className="rimg" style={tone(roomPic(p.slug, r, r.i))}>
        <Img
          key={r.i}
          sizes="(max-width: 700px) 82vw, (max-width: 960px) 92vw, 410px"
          src={roomPic(p.slug, r, r.i)}
          alt={`${r.name}${r.view ? `, ${r.view}` : ''} at ${p.name}`}
        />
        {r.view && <span className="rview">{r.view}</span>}
        {tour && (
          <button type="button" className="rtour" onClick={() => openTour(p.slug, tour)} aria-label={`Room tour: ${r.name}`}>
            <span aria-hidden="true">◉</span> Room tour
          </button>
        )}
      </div>
      <h3>{g.name}</h3>
      {size && (
        <div className="rspec">
          {size.split('·').map((x) => <span key={x}>{x.trim()}</span>)}
        </div>
      )}
      <p>{r.desc}</p>
      {g.variants.length > 1 && (
        <div className="rvars" role="group" aria-label="Choose a view">
          {g.variants.map((v, j) => (
            <button type="button" key={v.i} className={j === k ? 'on' : ''} aria-pressed={j === k} onClick={() => setK(j)}>
              {v.view || 'Standard'}{v.numbers ? <small>{v.numbers.length}</small> : null}
            </button>
          ))}
        </div>
      )}
      {features?.length > 0 && (
        <ul className="rfeat">
          {features.map((f) => <li key={f}>{f}</li>)}
        </ul>
      )}
      <div className="rmeta">
        <span className="rcount">
          {n ? <b>{n} {n === 1 ? 'room' : 'rooms'}</b> : null}
          <small>Rate on request</small>
        </span>
        <LiquidButton variant="clear" className="lq-link" type="button" onClick={() => openBookChoice({ slug: p.slug, room: `${g.name}${r.view ? ` (${r.view})` : ''}` })}>Reserve</LiquidButton>
      </div>
    </article>
  )
}

export default function PropertyPage({ property: p }) {
  const r1 = useReveal()
  const r2 = useReveal()
  const r3 = useReveal()
  const others = properties.filter((x) => x.slug !== p.slug)
  const views = [...new Set(p.rooms.map((r) => r.view).filter(Boolean))]
  const [view, setView] = useState('All')
  const [gcat, setGcat] = useState('All')
  const [tsel, setTsel] = useState(0)
  const gallery = photos[p.slug] || []
  const tour = tours[p.slug] || []
  const spaces = [...new Set(gallery.map((g) => g.cat))].filter((c) => c !== 'Rooms').sort((a, b) => ORDER.indexOf(a) - ORDER.indexOf(b)).map((c) => ({ c, list: gallery.filter((g) => g.cat === c) }))
  const tourCount = tour.reduce((a, r) => a + r.scenes.length, 0)
  useEffect(() => { setView('All'); setGcat('All'); setTsel(0) }, [p.slug])
  // Same room type in different views (e.g. Deluxe: pool view / no view) becomes one card.
  const roomTypes = []
  p.rooms.forEach((r, i) => {
    let g = roomTypes.find((x) => x.name === r.name)
    if (!g) roomTypes.push((g = { name: r.name, variants: [] }))
    g.variants.push({ ...r, i })
  })
  roomTypes.splice(0, roomTypes.length, ...roomTypes.filter((g) => view === 'All' || g.variants.some((v) => v.view === view)))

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
          {roomTypes.map((g) => <RoomCard key={g.name} g={g} p={p} view={view} />)}
        </div>
      </section>


      <PropertyAmenities slug={p.slug} name={p.name} />

      {tour.length > 0 && (
        <section className="tourfeat">
          <div className="tourfeat-bg" aria-hidden="true"><Img src={tour[tsel].scenes[0]} sizes="100vw" alt="" key={tsel} /></div>
          <div className="wrap tourfeat-in">
            <div className="tf-copy">
              <p className="eyebrow">Virtual room tour</p>
              <h2>Step <em>inside</em> before you arrive.</h2>
              <p className="lead">Walk room by room through {p.name}: {tour.length} spaces and {tourCount} views. Drag to look around, or let it play.</p>
              <ul className="tf-stats">
                <li><b>{tour.length}</b><span>Spaces</span></li>
                <li><b>{tourCount}</b><span>Views</span></li>
                <li><b>360°</b><span>Drag to look</span></li>
              </ul>
              <LiquidButton variant="gold" onClick={() => openTour(p.slug)}>Start the full tour</LiquidButton>
            </div>
            <div className="tf-stage">
              <button type="button" className="tf-view" onClick={() => openTour(p.slug, tour[tsel].name)} aria-label={`Open the tour of ${tour[tsel].name}`}>
                <Img key={tsel} src={tour[tsel].scenes[0]} sizes="(max-width: 700px) 92vw, 640px" alt="" />
                <span className="tf-corners" aria-hidden="true" />
                <span className="tf-play" aria-hidden="true"><svg viewBox="0 0 24 24" width="22" height="22"><path fill="currentColor" d="M8 5.5v13l11-6.5z" /></svg></span>
                <span className="tf-cap"><small>Now viewing</small><b>{tour[tsel].name}</b><i>{tour[tsel].scenes.length} view{tour[tsel].scenes.length > 1 ? 's' : ''} · tap to enter</i></span>
              </button>
              <div className="tf-rooms" role="tablist" aria-label="Rooms in the tour">
                {tour.map((t, i) => (
                  <button type="button" role="tab" aria-selected={i === tsel} key={t.name} className={i === tsel ? 'on' : ''}
                    onMouseEnter={() => setTsel(i)} onFocus={() => setTsel(i)} onClick={() => (i === tsel ? openTour(p.slug, t.name) : setTsel(i))}>
                    <Img src={t.scenes[0]} sizes="72px" alt="" />
                    <span><b>{t.name}</b><small>{t.scenes.length} view{t.scenes.length > 1 ? 's' : ''}</small></span>
                  </button>
                ))}
              </div>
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

      <PropertyMap p={p} />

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
