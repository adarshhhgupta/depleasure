import { useState } from 'react'
import emailjs from '@emailjs/browser'
import { properties } from '../data/properties'
import { CONTACT_EMAIL, CONTACT_PHONES, WHATSAPP_NUMBER } from '../data/content'
import useReveal from '../useReveal'
import { LiquidButton } from './ui/LiquidButton'
import { maps, directionsUrl } from '../data/maps'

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

  const wa = WHATSAPP_NUMBER && `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('Hello Depleasure, I have a question about a stay.')}`
  const I = {
    wa: <path fill="currentColor" stroke="none" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.2.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2c0 1.3.9 2.5 1.1 2.7.1.2 1.8 2.8 4.4 3.9 1.6.7 2.3.8 3.1.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3Z" />,
    phone: <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z" />,
    mail: <><rect x="2" y="4" width="20" height="16" rx="3" /><path d="m22 7-10 6L2 7" /></>,
    pin: <><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 0 1 16 0Z" /><circle cx="12" cy="10" r="3" /></>,
  }
  const Icon = ({ n }) => <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{I[n]}</svg>

  return (
    <section className="sec wrap ct" id="contact">
      <div className="ct-head rv" ref={r}>
        <p className="eyebrow">Contact</p>
        <h2>Plan your <em>stay</em> with us.</h2>
        <p className="muted">Questions about rooms, dates or a celebration? Message us, call, or send an enquiry. Our team will get back to you.</p>
      </div>

      <div className="ct-grid">
        <div className="ct-left">
          <div className="ct-quick">
            {wa && (
              <a className="ct-q ct-wa" href={wa} target="_blank" rel="noopener noreferrer">
                <span className="ct-ico"><Icon n="wa" /></span>
                <span><small>WhatsApp</small><b>Chat with us</b></span>
                <i aria-hidden="true">→</i>
              </a>
            )}
            <div className="ct-q">
              <span className="ct-ico"><Icon n="phone" /></span>
              <span><small>Call us</small>
                {CONTACT_PHONES.map((ph) => <a key={ph.href} href={ph.href}><b>{ph.label}</b></a>)}
              </span>
            </div>
            <a className="ct-q" href={`mailto:${CONTACT_EMAIL}`}>
              <span className="ct-ico"><Icon n="mail" /></span>
              <span><small>Email</small><b>{CONTACT_EMAIL}</b></span>
              <i aria-hidden="true">→</i>
            </a>
          </div>

          <div className="ct-props">
            {properties.map((p, i) => (
              <div className="ct-prop" key={p.slug}>
                <span className="ct-n">0{i + 1}</span>
                <div>
                  <b>{p.name}</b>
                  <small>{p.address}</small>
                </div>
                {maps[p.slug] && (
                  <a href={directionsUrl(maps[p.slug])} target="_blank" rel="noopener noreferrer" aria-label={`Directions to ${p.name}`}>
                    <Icon n="pin" /> Directions
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>

        <form className="cform ct-form" onSubmit={submit} noValidate aria-label="Enquiry form">
          <div className="full ct-ftitle">
            <h3>Send an enquiry</h3>
            <p>Goes straight to {CONTACT_EMAIL}</p>
          </div>
          <label>
            Your name
            <input name="name" autoComplete="name" placeholder="Full name" required />
          </label>
          <label>
            Phone or email
            <input name="contact" placeholder="So we can reply" required />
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
            <textarea name="note" rows="4" placeholder="Dates, number of guests, occasion, special requests" />
          </label>
          <input type="text" name="website" tabIndex="-1" autoComplete="off" aria-hidden="true" className="hp" />
          <div className="full ct-send">
            <LiquidButton type="submit" variant="gold" disabled={sending} aria-busy={sending}>{sending ? 'Sending…' : 'Send enquiry →'}</LiquidButton>
            <small>We only use your details to reply to you.</small>
          </div>
          {msg && (
            <p className={`ct-msg full ${isError ? 'err' : ''}`} role="status" aria-live="polite">
              {msg}
            </p>
          )}
        </form>
      </div>
    </section>
  )
}
