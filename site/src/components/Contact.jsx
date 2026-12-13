import { useState } from 'react'
import emailjs from '@emailjs/browser'
import { properties } from '../data/properties'
import { CONTACT_EMAIL, CONTACT_PHONES, WHATSAPP_NUMBER } from '../data/content'
import useReveal from '../useReveal'
import { LiquidButton } from './ui/LiquidButton'

// EmailJS keys come from site/.env (see .env.example). Enquiries go to CONTACT_EMAIL.
const EJS = {
  service: import.meta.env.VITE_EMAILJS_SERVICE_ID,
  template: import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
  key: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
}
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export default function Contact() {
  const r = useReveal()
  const [msg, setMsg] = useState('')
  const [isError, setIsError] = useState(false)

  const [sending, setSending] = useState(false)

  const submit = async (e) => {
    e.preventDefault()
    const f = e.target
    if (f.website.value) return // spam trap: real visitors never fill this hidden field
    const name = f.name.value.trim()
    const contact = f.contact.value.trim()

    if (!name || !contact) {
      setIsError(true)
      setMsg('Please add your name and how we can reach you.')
      return
    }
    if (!EJS.service || !EJS.template || !EJS.key) {
      setIsError(true)
      setMsg(`Online enquiries aren't set up yet. Please email ${CONTACT_EMAIL} or call ${CONTACT_PHONES[0].label}.`)
      return
    }

    setSending(true)
    setIsError(false)
    setMsg('Sending your enquiry…')
    const property = f.property.value
    const note = f.note.value.trim() || '(no message)'
    const submittedAt = new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })
    const replyTo = EMAIL_RE.test(contact) ? contact : CONTACT_EMAIL
    try {
      await emailjs.send(
        EJS.service,
        EJS.template,
        {
          // Custom template variables
          to_email: CONTACT_EMAIL,
          from_name: name,
          contact,
          reply_to: replyTo,
          property,
          submitted_at: submittedAt,
          page: window.location.href,
          // Default EmailJS "Contact Us" template variables
          title: `${property} enquiry from ${name}`,
          name: `${name} (${contact})`,
          time: submittedAt,
          email: replyTo,
          message: `Property: ${property}\nContact: ${contact}\n\n${note}`,
        },
        { publicKey: EJS.key }
      )
      setMsg(`Thank you, ${name}. Your enquiry has been sent — our team will get back to you shortly.`)
      f.reset()
    } catch (err) {
      console.error('EmailJS error', err)
      setIsError(true)
      setMsg(`Sorry, your enquiry couldn't be sent. Please email ${CONTACT_EMAIL} or call ${CONTACT_PHONES[0].label}.`)
    } finally {
      setSending(false)
    }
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
          <input type="text" name="website" tabIndex="-1" autoComplete="off" aria-hidden="true" className="hp" />
          <LiquidButton type="submit" variant="gold" disabled={sending} aria-busy={sending}>{sending ? 'Sending…' : 'Send enquiry'}</LiquidButton>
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
