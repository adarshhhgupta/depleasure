import { useEffect } from 'react'
import { Link } from 'react-router-dom'

// TODO: confirm with hotel — replace placeholder terms text with final booking, cancellation, and stay terms before launch.
export default function TermsPage() {
  useEffect(() => {
    document.title = 'Terms & Conditions — Depleasure Hotels & Hospitality'
  }, [])

  return (
    <section className="sec wrap legal-page">
      <p className="eyebrow">Legal · Placeholder</p>
      <h1>
        Terms &amp; <em>Conditions</em>
      </h1>
      <div className="legal-box">
        <p>
          This is a placeholder terms page for <strong>De Pleasure Hotels &amp; Hospitality</strong> (Aqua Vista, Balukona Beach Resort, and Norling Retreat). Check-in/check-out timings, reservation policies, cancellation rules, and property-specific guidelines are to be confirmed before launch.
        </p>
        <p className="muted">
          All room rates and offer inclusions shown on this preview site are marked as &ldquo;Rate on request&rdquo; or &ldquo;Sample offer&rdquo; until confirmed by the respective hotel.
        </p>
      </div>
      <div className="row">
        <Link to="/" className="btn-outline">
          Return home
        </Link>
      </div>
    </section>
  )
}
