import { useEffect } from 'react'
import { Link } from 'react-router-dom'

// TODO: confirm with hotel — replace placeholder policy text with final legal copy before launch.
export default function PrivacyPage() {
  useEffect(() => {
    document.title = 'Privacy Policy — Depleasure Hotels & Hospitality'
  }, [])

  return (
    <section className="sec wrap legal-page">
      <p className="eyebrow">Legal · Placeholder</p>
      <h1>
        Privacy <em>Policy</em>
      </h1>
      <div className="legal-box">
        <p>
          This is a placeholder privacy policy for <strong>De Pleasure Hotels &amp; Hospitality</strong> (depleasure.in and depleasure.co.in). Final privacy terms covering guest enquiries, booking data, and contact details are to be confirmed prior to public launch.
        </p>
        <p className="muted">
          No online payments or booking submissions are currently processed by this preview site.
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
