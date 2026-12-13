import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { Link } from 'react-router-dom'
import { maps, embedUrl, directionsUrl } from '../data/maps'
import { properties } from '../data/properties'

const Pin = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 0 1 16 0Z" /><circle cx="12" cy="10" r="3" /></svg>
)

// A live Google map of one property's exact pin, with a full-screen view.
// The map only takes the mouse/finger after a click, so scrolling past it stays smooth.
function MapBox({ p, extra }) {
  const m = maps[p.slug]
  const [live, setLive] = useState(false)
  const [big, setBig] = useState(false)

  useEffect(() => setLive(false), [p.slug])
  useEffect(() => {
    if (!big) return
    document.documentElement.classList.add('sheet-open')
    const key = (e) => e.key === 'Escape' && setBig(false)
    window.addEventListener('keydown', key)
    return () => { window.removeEventListener('keydown', key); document.documentElement.classList.remove('sheet-open') }
  }, [big])

  if (!m) return null
  const title = `${p.name} on Google Maps`

  return (
    <div className="pmap-frame">
      <iframe key={p.slug} title={title} src={embedUrl(m)} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
      {!live && (
        <button type="button" className="pmap-cover" onClick={() => setLive(true)} aria-label="Use the map">
          <span>Click to explore the map</span>
        </button>
      )}
      <div className="pmap-card">
        <span className="pmap-ico"><Pin /></span>
        <div><b>{p.name}</b><small>{p.address}</small></div>
      </div>
      <div className="pmap-actions">
        <button type="button" onClick={() => setBig(true)}>
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" /></svg>
          Enlarge map
        </button>
        <a href={directionsUrl(m)} target="_blank" rel="noopener noreferrer" className="pmap-go">
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m3 11 19-9-9 19-2-8-8-2Z" /></svg>
          Get directions
        </a>
        <a href={m.url} target="_blank" rel="noopener noreferrer">Open in Google Maps ↗</a>
        {extra}
      </div>

      {big && createPortal(
        <div className="pmap-modal" role="dialog" aria-modal="true" aria-label={title}>
          <iframe title={`${title}, full screen`} src={embedUrl(m, 17)} allowFullScreen />
          <div className="pmap-mbar">
            <div><b>{p.name}</b><small>{p.place}</small></div>
            <a href={directionsUrl(m)} target="_blank" rel="noopener noreferrer" className="pmap-go">Get directions</a>
            <button type="button" className="pmap-x" onClick={() => setBig(false)} aria-label="Close map">✕</button>
          </div>
        </div>,
        document.body
      )}
    </div>
  )
}

// Property page: the location of this one property.
export default function PropertyMap({ p }) {
  return (
    <section className="sec wrap pmap" id="location">
      <div className="pmap-head">
        <div>
          <p className="eyebrow">Location</p>
          <h2>Find <em>us</em> in {p.place}.</h2>
        </div>
        <p className="muted">{p.address}</p>
      </div>
      <MapBox p={p} />
    </section>
  )
}

// Home page: all three properties, one map, a tab for each.
export function Locations() {
  const [slug, setSlug] = useState(properties[0].slug)
  const p = properties.find((x) => x.slug === slug)
  return (
    <section className="sec wrap pmap" id="locations">
      <div className="pmap-head">
        <div>
          <p className="eyebrow">Locations</p>
          <h2>Find <em>us</em> by the sea and in the hills.</h2>
        </div>
        <p className="muted">New Digha and Mandarmani on the Bay of Bengal, and Darjeeling in the hills. Pick a stay to see exactly where it is.</p>
      </div>
      <div className="loc-tabs" role="tablist" aria-label="Choose a property">
        {properties.map((x, i) => (
          <button key={x.slug} type="button" role="tab" aria-selected={x.slug === slug} className={x.slug === slug ? 'on' : ''} onClick={() => setSlug(x.slug)}>
            <span>0{i + 1}</span>
            <b>{x.name}</b>
            <small>{x.place}</small>
          </button>
        ))}
      </div>
      <MapBox p={p} extra={<Link to={p.path} className="loc-view">View property →</Link>} />
    </section>
  )
}
