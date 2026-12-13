import { Link } from 'react-router-dom'
import { properties } from '../data/properties'
import { CONTACT_EMAIL, CONTACT_PHONES, WHATSAPP_NUMBER } from '../data/content'
import { openBookChoice } from './BookChoice'

export default function Footer() {
  return (
    <footer className="footer ft">
      <div className="wrap ft-cta">
        <div>
          <p className="eyebrow">Your next stay</p>
          <h3>By the sea or in the hills, <em>we'll</em> have your room ready.</h3>
        </div>
        <div className="ft-cta-btns">
          {WHATSAPP_NUMBER && (
            <a className="ft-btn ft-wa" href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noopener noreferrer">WhatsApp us</a>
          )}
          <button type="button" className="ft-btn ft-gold" onClick={() => openBookChoice({ slug: properties[0].slug })}>Book a stay</button>
        </div>
      </div>

      <div className="wrap ft-grid">
        <div className="ft-brand">
          <Link to="/" className="brand" aria-label="Depleasure home">
            <img src="/images/logo.webp" width="320" height="192" loading="lazy" alt="De Pleasure Hotels & Hospitality" className="ft-logo" />
          </Link>
          <p>Three stays across West Bengal: the sea at New Digha and Mandarmani, and the hills of Darjeeling.</p>
        </div>
        <div>
          <h5>Properties</h5>
          {properties.map((p) => (
            <Link key={p.slug} to={p.path} className="ft-prop">
              <b>{p.name}</b><small>{p.place}</small>
            </Link>
          ))}
        </div>
        <div>
          <h5>Explore</h5>
          <Link to="/#about">About</Link>
          <Link to="/#experiences">Experiences</Link>
          <Link to="/#culinary">Dining</Link>
          <Link to="/#events">Events</Link>
          <Link to="/#gallery">Gallery</Link>
          <Link to="/#locations">Locations</Link>
        </div>
        <div>
          <h5>Contact</h5>
          {CONTACT_PHONES.map((phone) => (
            <a key={phone.href} href={phone.href}>{phone.label}</a>
          ))}
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
          <Link to="/#contact">Send an enquiry →</Link>
        </div>
      </div>

      <div className="wrap ft-mark" aria-hidden="true">De Pleasure</div>

      <div className="wrap ft-copy">
        <span>&copy; {new Date().getFullYear()} De Pleasure Hotels &amp; Hospitality · depleasure.in</span>
        <div className="flegal">
          <Link to="/privacy">Privacy Policy</Link>
          <Link to="/terms">Terms</Link>
        </div>
      </div>
    </footer>
  )
}
