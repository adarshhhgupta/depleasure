import { useEffect, useState } from 'react'
import { properties } from '../data/properties'
import { WHATSAPP_NUMBER } from '../data/content'

export default function BookingBar({ defaultProperty }) {
  const today = new Date().toISOString().split('T')[0]
  const [selected, setSelected] = useState(defaultProperty || properties[0].slug)
  const [msg, setMsg] = useState('')
  const [isError, setIsError] = useState(false)

  useEffect(() => {
    if (defaultProperty) {
      setSelected(defaultProperty)
    }
  }, [defaultProperty])

  const submit = (e) => {
    e.preventDefault()
    const f = e.target
    const arrive = f.arrive.value
    const depart = f.depart.value
    const guests = f.guests.value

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

    const p = properties.find((x) => x.slug === selected) || properties[0]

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

  return (
    <div className="bookbar wrap" id="book">
      <form onSubmit={submit} aria-label="Check room availability">
        <label>
          Destination
          <select
            name="property"
            value={selected}
            onChange={(e) => setSelected(e.target.value)}
          >
            {properties.map((p) => (
              <option key={p.slug} value={p.slug}>
                {p.name} · {p.place}
              </option>
            ))}
          </select>
        </label>
        <label>
          Arrival
          <input type="date" name="arrive" min={today} />
        </label>
        <label>
          Departure
          <input type="date" name="depart" min={today} />
        </label>
        <label>
          Guests
          <select name="guests" defaultValue="2 adults">
            <option value="1 adult">1 adult</option>
            <option value="2 adults">2 adults</option>
            <option value="3 adults">3 adults</option>
            <option value="4 adults">4 adults</option>
            <option value="Family / group">Family / group</option>
          </select>
        </label>
        <button type="submit">Check availability</button>
      </form>
      {msg && (
        <p className={`bookmsg ${isError ? 'err' : ''}`} role="status" aria-live="polite">
          {msg}
        </p>
      )}
    </div>
  )
}
