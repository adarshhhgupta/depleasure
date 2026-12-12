import { properties } from '../data/properties'
import { photos } from '../data/photos'
import PhotoGallery from './PhotoGallery'
import useReveal from '../useReveal'

// Curated picks per property for the home page (file names in /images/p/<slug>/)
const PICKS = {
  'aqua-vista': ['facade-01', 'pool-01', 'lounge-01', 'rooms-02', 'dining-06', 'pool-11', 'conference-02', 'reception-02', 'rooms-15', 'dining-01'],
  'balukona-beach-resort': ['facade-03', 'pool-01', 'terrace-01', 'dining-02', 'rooms-12', 'view-01', 'lounge-06', 'facade-04', 'rooms-08'],
  'norling-retreat': ['facade-01', 'dining-01', 'rooms-12', 'lounge-05', 'reception-01', 'rooms-05', 'dining-02', 'rooms-14', 'facade-03'],
}

function pick() {
  const items = []
  const lists = properties.map((p) => PICKS[p.slug].map((n) => {
    const ph = (photos[p.slug] || []).find((x) => x.src.endsWith(`/${n}.webp`))
    return ph && { ...ph, property: p.name, label: `${p.name} · ${ph.room || ph.cat}` }
  }).filter(Boolean))
  // interleave so the grid mixes properties
  for (let i = 0; i < 12; i++) lists.forEach((l) => l[i] && items.push(l[i]))
  return items
}
const items = pick()

export default function Gallery() {
  const r = useReveal()
  return (
    <section className="sec wrap" id="gallery" style={{ paddingTop: 0 }}>
      <div className="head rv" ref={r}>
        <p className="eyebrow">Gallery</p>
        <h2>A look <em>around.</em></h2>
      </div>
      <PhotoGallery items={items} filterKey="property" limit={12} />
    </section>
  )
}
