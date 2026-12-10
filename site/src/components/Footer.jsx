import { Link } from 'react-router-dom'
import { properties } from '../data/properties'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap fgrid">
        <div>
          <Link to="/" className="brand">
            <img
              src="/images/logo.png"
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
          <Link to="/#offers">Offers</Link>
        </div>
        <div>
          <h5>Contact</h5>
          <Link to="/#contact">Enquiries</Link>
          <span>depleasure.in</span>
          <span>depleasure.co.in</span>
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
