import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { useLocation } from 'react-router-dom'
import { properties } from '../data/properties'
import { WHATSAPP_NUMBER } from '../data/content'
import { LiquidButton } from './ui/LiquidButton'

const MOBILE = '(max-width: 700px)'
const fmt = (v) =>
  v ? new Date(`${v}T00:00:00`).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' }) : ''

export default function BookingBar({ defaultProperty }) {
  const today = new Date().toISOString().split('T')[0]
  const location = useLocation()
  const [selected, setSelected] = useState(defaultProperty || properties[0].slug)
  const [arrive, setArrive] = useState('')
  const [depart, setDepart] = useState('')
  const [guests, setGuests] = useState('2 adults')
  const [msg, setMsg] = useState('')
  const [isError, setIsError] = useState(false)
  const [sheet, setSheet] = useState(false)

  useEffect(() => {
    if (defaultProperty) setSelected(defaultProperty)
  }, [defaultProperty])

  // On phones, "Check availability" / "Reserve" links and the bottom dock open the sheet.
  useEffect(() => {
    if (location.hash === '#book' && window.matchMedia(MOBILE).matches) setSheet(true)
  }, [location.key, location.hash])

  useEffect(() => {
    const open = () => setSheet(true)
    window.addEventListener('open-booking', open)
    return () => window.removeEventListener('open-booking', open)
  }, [])

  useEffect(() => {
    document.documentElement.classList.toggle('sheet-open', sheet)
    if (!sheet) return
    const onKey = (e) => e.key === 'Escape' && setSheet(false)
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.documentElement.classList.remove('sheet-open')
    }
  }, [sheet])

  const p = properties.find((x) => x.slug === selected) || properties[0]

  const submit = (e) => {
    e.preventDefault()
    if (!arrive || !depart) {
      setIsError(true)
      setMsg('Please choose your arrival and departure dates.')
      return
    }
    if (depart <= arrive) {
      setIsError(true)
      setMsg('Departure date must be after arrival date.')
      return
    }

    // TODO: Connect real booking engine, WhatsApp, or email hand-off here.
    // Example WhatsApp hand-off when WHATSAPP_NUMBER is confirmed in data/content.js:
    // if (WHATSAPP_NUMBER) {
    //   const text = encodeURIComponent(`Availability request for ${p.name}: ${arrive} to ${depart}, ${guests}`)
    //   window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${text}`, '_blank', 'noopener,noreferrer')
    // }

    setIsError(false)
    setMsg(
      `Availability check noted for ${p.name} (${arrive} to ${depart}, ${guests}). Direct booking hand-off to be connected${WHATSAPP_NUMBER ? '' : ' once hotel phone/booking engine is confirmed'}.`
    )
  }

  const status = msg && (
    <p className={`bookmsg ${isError ? 'err' : ''}`} role="status" aria-live="polite">
      {msg}
    </p>
  )

  const form = (
    <form onSubmit={submit} aria-label="Check room availability">
      <label className="f-dest">
        Destination
        <select name="property" value={selected} onChange={(e) => setSelected(e.target.value)}>
          {properties.map((x) => (
            <option key={x.slug} value={x.slug}>
              {x.name} · {x.place}
            </option>
          ))}
        </select>
      </label>
      <label className="f-date">
        Arrival
        <span className={`dateval ${arrive ? '' : 'empty'}`}>{fmt(arrive) || 'Add date'}</span>
        <input type="date" onClick={(e) => e.currentTarget.showPicker?.()} name="arrive" min={today} value={arrive} onChange={(e) => setArrive(e.target.value)} />
      </label>
      <label className="f-date">
        Departure
        <span className={`dateval ${depart ? '' : 'empty'}`}>{fmt(depart) || 'Add date'}</span>
        <input type="date" onClick={(e) => e.currentTarget.showPicker?.()} name="depart" min={arrive || today} value={depart} onChange={(e) => setDepart(e.target.value)} />
      </label>
      <label className="f-guests">
        Guests
        <select name="guests" value={guests} onChange={(e) => setGuests(e.target.value)}>
          <option value="1 adult">1 adult</option>
          <option value="2 adults">2 adults</option>
          <option value="3 adults">3 adults</option>
          <option value="4 adults">4 adults</option>
          <option value="Family / group">Family / group</option>
        </select>
      </label>
      <LiquidButton type="submit" variant="gold">Check availability</LiquidButton>
    </form>
  )

  const dates = arrive && depart ? `${fmt(arrive)} – ${fmt(depart)}` : 'Add dates'

  return (
    <div className="bookbar wrap" id="book">
      {/* Desktop / tablet: inline bar */}
      <div className="book-inline">
        {form}
        {status}
      </div>

      {/* Phones: compact search pill that opens a bottom sheet */}
      <button type="button" className="book-trigger" onClick={() => setSheet(true)} aria-haspopup="dialog">
        <span className="bt-text">
          <b>{p.name} · {p.place}</b>
          <small>{dates} · {guests}</small>
        </span>
        <span className="bt-go" aria-hidden="true">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
        </span>
      </button>

      {createPortal(
        <div className={`book-sheet ${sheet ? 'open' : ''}`} aria-hidden={!sheet}>
          <div className="bs-backdrop" onClick={() => setSheet(false)} />
          <div className="bs-panel" role="dialog" aria-modal="true" aria-label="Check availability">
            <div className="bs-grab" aria-hidden="true" />
            <div className="bs-head">
              <h3>Check availability</h3>
              <button type="button" className="bs-close" aria-label="Close" onClick={() => setSheet(false)}>✕</button>
            </div>
            {form}
            {status}
            <p className="bs-note">Best available rate when you book direct.</p>
          </div>
        </div>,
        document.body
      )}
    </div>
  )
}
