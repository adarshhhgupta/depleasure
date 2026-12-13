import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { properties } from '../data/properties'
import { CONTACT_EMAIL, CONTACT_PHONES } from '../data/content'
import { booking, SITES, listingUrl, whatsappUrl } from '../data/booking'

// Open from anywhere:  openBookChoice({ slug, room, arrive, depart, guests })
export const openBookChoice = (detail) => window.dispatchEvent(new CustomEvent('book-choice', { detail }))

const nice = (v) => (v ? new Date(`${v}T00:00:00`).toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' }) : '')

export default function BookChoice() {
  const [req, setReq] = useState(null)

  useEffect(() => {
    const on = (e) => setReq(e.detail || {})
    window.addEventListener('book-choice', on)
    return () => window.removeEventListener('book-choice', on)
  }, [])

  useEffect(() => {
    if (!req) return
    document.documentElement.classList.add('sheet-open')
    const key = (e) => e.key === 'Escape' && setReq(null)
    window.addEventListener('keydown', key)
    return () => { window.removeEventListener('keydown', key); document.documentElement.classList.remove('sheet-open') }
  }, [req])

  if (!req) return null
  const p = properties.find((x) => x.slug === req.slug) || properties[0]
  const { room, arrive, depart, guests = '2 adults' } = req
  const adults = parseInt(guests, 10) || 2
  const when = arrive && depart ? `${nice(arrive)} to ${nice(depart)}` : ''

  const text = [
    `Hello Depleasure, I'd like to book a stay at ${p.name}, ${p.place}.`,
    room && `Room: ${room}`,
    when ? `Dates: ${when}` : 'Dates: flexible, please share availability',
    `Guests: ${guests}`,
    'Please share the best available rate. Thank you!',
  ].filter(Boolean).join('\n')

  const wa = whatsappUrl(p.slug, text)
  const sites = SITES.map((s) => ({ ...s, url: listingUrl(s.key, booking[p.slug]?.links?.[s.key], { arrive, depart, adults }) })).filter((s) => s.url)
  const mail = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(`Booking enquiry: ${p.name}`)}&body=${encodeURIComponent(text)}`

  return createPortal(
    <div className="bc" role="dialog" aria-modal="true" aria-label="Choose how to book">
      <div className="bc-back" onClick={() => setReq(null)} />
      <div className="bc-panel">
        <button type="button" className="bc-x" aria-label="Close" onClick={() => setReq(null)}>✕</button>
        <p className="eyebrow">Book your stay</p>
        <h3>{p.name}<small>{p.place}</small></h3>
        <ul className="bc-sum">
          {room && <li><span>Room</span><b>{room}</b></li>}
          <li><span>Dates</span><b>{when || 'Flexible'}</b></li>
          <li><span>Guests</span><b>{guests}</b></li>
        </ul>

        {wa ? (
          <a className="bc-wa" href={wa} target="_blank" rel="noopener noreferrer">
            <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.2.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2c0 1.3.9 2.5 1.1 2.7.1.2 1.8 2.8 4.4 3.9 1.6.7 2.3.8 3.1.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3Z"/></svg>
            <span><b>Chat on WhatsApp</b><small>Fastest reply · best direct rate · your details are pre-filled</small></span>
            <i aria-hidden="true">→</i>
          </a>
        ) : (
          <div className="bc-direct">
            <a className="bc-wa" href={mail}>
              <span><b>Email your booking request</b><small>{CONTACT_EMAIL}</small></span>
              <i aria-hidden="true">→</i>
            </a>
            <p className="bc-call">Or call {CONTACT_PHONES.map((ph, i) => <a key={ph.href} href={ph.href}>{ph.label}{i < CONTACT_PHONES.length - 1 ? ' / ' : ''}</a>)}</p>
          </div>
        )}

        {sites.length > 0 && (
          <>
            <p className="bc-or"><span>or see live prices on</span></p>
            <div className="bc-sites">
              {sites.map((s) => (
                <a key={s.key} className={`bc-site bc-${s.key}`} href={s.url} target="_blank" rel="noopener noreferrer">
                  <b>{s.name}</b><small>{s.reviews ? 'Read guest reviews' : when ? 'Opens with your dates' : 'Opens the listing'}</small>
                </a>
              ))}
            </div>
          </>
        )}
        <p className="bc-note">Booking direct with us usually gets you the best rate.</p>
      </div>
    </div>,
    document.body
  )
}
