import { useState } from 'react'
import { properties } from '../data/properties'
import { CONTACT_EMAIL, CONTACT_PHONES, WHATSAPP_NUMBER } from '../data/content'
import useReveal from '../useReveal'

export default function Contact() {
  const r = useReveal()
  const [msg, setMsg] = useState('')
  const [isError, setIsError] = useState(false)

  const submit = (e) => {
    e.preventDefault()
    const f = e.target
    const name = f.name.value.trim()
    const contact = f.contact.value.trim()

    if (!name || !contact) {
      setIsError(true)
      setMsg('Please add your name and how we can reach you.')
      return
    }

    // TODO: Connect enquiry form submission to backend email / CRM endpoint if needed.
    setIsError(false)
    setMsg(`Thank you, ${name}. For immediate assistance, you can also email ${CONTACT_EMAIL} or call ${CONTACT_PHONES[0].label}.`)
    f.reset()
  }

  return (
    <section className="sec wrap" id="contact">
      <div className="split rv" ref={r}>
        <div>
          <p className="eyebrow">Contact</p>
          <h2>
            Plan your <em>stay</em> with us.
          </h2>
          <dl className="addr">
            {properties.map((p) => (
              <div key={p.slug}>
                <dt>{p.name}</dt>
                <dd>{p.address}</dd>
              </div>
            ))}
            <div>
              <dt>Phone</dt>
              <dd className="addr-links">
                {CONTACT_PHONES.map((phone, idx) => (
                  <span key={phone.href}>
                    {idx > 0 && ' · '}
                    <a href={phone.href}>{phone.label}</a>
                  </span>
                ))}
              </dd>
            </div>
            <div>
              <dt>Email</dt>
              <dd className="addr-links">
                <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
              </dd>
              {WHATSAPP_NUMBER && (
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline"
                  style={{ marginTop: 12 }}
                >
                  Message on WhatsApp
                </a>
              )}
            </div>
          </dl>
        </div>
        <form className="cform" onSubmit={submit} noValidate aria-label="Enquiry form">
          <label>
            Name
            <input name="name" autoComplete="name" required />
          </label>
          <label>
            Phone or email
            <input name="contact" required />
          </label>
          <label className="full">
            Property
            <select name="property">
              {properties.map((p) => (
                <option key={p.slug} value={p.name}>
                  {p.name} ({p.place})
                </option>
              ))}
            </select>
          </label>
          <label className="full">
            Message
            <textarea name="note" rows="4" placeholder="Dates, occasion, special requests" />
          </label>
          <button type="submit" className="btn">Send enquiry</button>
          {msg && (
            <p className={`bookmsg full ${isError ? 'err' : ''}`} role="status" aria-live="polite">
              {msg}
            </p>
          )}
        </form>
      </div>
    </section>
  )
}
