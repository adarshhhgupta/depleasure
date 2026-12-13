import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Plane, Car, Bus, BusFront, TrainFront, Coffee, ChefHat, Waves, Umbrella, Sofa, AirVent, Refrigerator, Wine, Bath, ShowerHead,
  Wind, Utensils, UtensilsCrossed, Laptop, Link as LinkIcon, GlassWater, Sparkles, Smile, RectangleVertical, ArrowUpDown, Newspaper,
  BatteryCharging, BellRing, AlarmSmoke, Cigarette, PartyPopper, Briefcase, Presentation, Copy, ConciergeBell, Luggage, Accessibility,
  Stethoscope, Tv, Cctv, FireExtinguisher, Cross, Printer, Siren, Music, ShieldCheck, Soup, Armchair, Wifi, Network, SquareParking,
  BedSingle, IceCreamCone, ToyBrick, Flame, Shirt, UserCheck, TreePalm, DoorOpen, Check, X,
} from 'lucide-react'
import { amenities, amenityCount } from '../data/amenities'
import { properties } from '../data/properties'

const ICONS = {
  Plane, Car, Bus, BusFront, TrainFront, Coffee, ChefHat, Waves, Umbrella, Sofa, AirVent, Refrigerator, Wine, Bath, ShowerHead, Wind,
  Utensils, UtensilsCrossed, Laptop, Link: LinkIcon, GlassWater, Sparkles, Smile, RectangleVertical, ArrowUpDown, Newspaper, BatteryCharging,
  BellRing, AlarmSmoke, Cigarette, PartyPopper, Briefcase, Presentation, Copy, ConciergeBell, Luggage, Accessibility, Stethoscope, Tv, Cctv,
  FireExtinguisher, Cross, Printer, Siren, Music, ShieldCheck, Soup, Armchair, Wifi, Network, SquareParking, BedSingle, IceCreamCone,
  ToyBrick, Flame, Shirt, UserCheck, TreePalm, DoorOpen,
}
const Ic = ({ n, size = 20 }) => { const C = ICONS[n] || Check; return <C size={size} strokeWidth={1.6} aria-hidden="true" /> }

// Full amenities section for one property page.
export function PropertyAmenities({ slug, name }) {
  const a = amenities[slug]
  const [tab, setTab] = useState('All')
  const [open, setOpen] = useState(false)
  if (!a) return null
  const groups = tab === 'All' ? a.groups : a.groups.filter(([g]) => g === tab)
  const clip = tab === 'All' && !open
  return (
    <section className="sec wrap amen" id="amenities">
      <div className="head rv in">
        <p className="eyebrow">Amenities · {amenityCount(slug)} in all</p>
        <h2>Everything you’ll <em>need</em>, and a little more.</h2>
      </div>
      <div className="amen-hl">
        {a.highlights.map(([t, i, n]) => (
          <div key={t} className="ahl"><span className="aic big"><Ic n={i} size={26} /></span><b>{t}</b>{n && <small>{n}</small>}</div>
        ))}
      </div>
      <div className="rfilter amen-tabs" role="tablist" aria-label={`${name} amenity categories`}>
        {['All', ...a.groups.map(([g]) => g)].map((g) => (
          <button key={g} type="button" role="tab" aria-selected={tab === g} className={tab === g ? 'on' : ''} onClick={() => { setTab(g); setOpen(false) }}>{g}</button>
        ))}
      </div>
      <div className={`amen-groups ${clip ? 'clip' : ''}`}>
        {groups.map(([g, list]) => (
          <div key={g} className="agroup">
            <h3>{g}</h3>
            <ul>
              {list.map(([t, i, n]) => (
                <li key={t}><span className="aic"><Ic n={i} size={18} /></span><span><b>{t}</b>{n && <small>{n}</small>}</span></li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      {clip && <div className="pmore"><button type="button" className="btn-outline" onClick={() => setOpen(true)}>Show all {amenityCount(slug)} amenities</button></div>}
      {a.unavailable.length > 0 && (open || tab !== 'All') && (
        <p className="amen-no"><X size={14} aria-hidden="true" /> Not available at this property: {a.unavailable.join(', ')}.</p>
      )}
    </section>
  )
}

// Home page: highlights of all three properties side by side.
export function AmenitiesOverview() {
  return (
    <section className="sec wrap amen-ov" id="amenities">
      <div className="head rv in">
        <p className="eyebrow">Amenities</p>
        <h2>What’s <em>waiting</em> at each stay.</h2>
      </div>
      <div className="amen-cards">
        {properties.map((p) => {
          const a = amenities[p.slug]
          if (!a) return null
          return (
            <article key={p.slug} className="acard">
              <div className="acard-top">
                <img src={p.images[0].replace(`/images/p/${p.slug}/`, `/images/p/${p.slug}/t/`)} alt="" loading="lazy" />
                <div><small>{p.place}</small><h3>{p.name}</h3></div>
              </div>
              <ul>
                {a.highlights.map(([t, i, n]) => (
                  <li key={t}><span className="aic"><Ic n={i} size={18} /></span><span><b>{t}</b>{n && <small>{n}</small>}</span></li>
                ))}
              </ul>
              <Link to={`${p.path}#amenities`} className="btn-outline">All {amenityCount(p.slug)} amenities →</Link>
            </article>
          )
        })}
      </div>
    </section>
  )
}
