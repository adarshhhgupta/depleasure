import { Link } from 'react-router-dom'
import { properties } from '../data/properties'
import { CONTACT_EMAIL, CONTACT_PHONES } from '../data/content'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap fgrid">
        <div>
          <Link to="/" className="brand">
            <img
              src="/images/logo.webp"
              width="320"
              height="192"
              loading="lazy"
              alt="De Pleasure Hotels & Hospitality"
              className="brand-logo footer-logo"
            />
          </Link>
          <p>Three hotels across the coast and hills of West Bengal.</p>
        </div>
        <div>
          <h5>Properties</h5>
          {properties.map((p) => (
            <Link key={p.slug} to={p.path}>
              {p.name}
            </Link>
          ))}
        </div>
        <div>
          <h5>Explore</h5>
          <Link to="/#experiences">Experiences</Link>
          <Link to="/#culinary">Dining</Link>
          <Link to="/#events">Events</Link>
          <Link to="/#locations">Locations</Link>
        </div>
        <div>
          <h5>Contact</h5>
          <Link to="/#contact">Enquiries</Link>
          {CONTACT_PHONES.map((phone) => (
            <a key={phone.href} href={phone.href}>
              {phone.label}
            </a>
          ))}
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
          <span>depleasure.in · depleasure.co.in</span>
        </div>
      </div>
      <div className="wrap fcopy">
        <span>&copy; {new Date().getFullYear()} Depleasure Hotels &amp; Hospitality</span>
        <span>Operated by De Pleasure Hotels &amp; Hospitality</span>
        <div className="flegal">
          <Link to="/privacy">Privacy Policy</Link>
          <Link to="/terms">Terms</Link>
        </div>
      </div>
    </footer>
  )
}
