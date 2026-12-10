import { useEffect, useState } from 'react'
import { properties } from '../data/properties'
import useReveal from '../useReveal'

export default function Gallery() {
  const r = useReveal()
  const [open, setOpen] = useState(null)
  const [lbError, setLbError] = useState(false)

  const items = properties.flatMap((p) =>
    p.images.slice(1).map((src, i) => ({
      src,
      alt: `${p.name} (${p.place}) — View ${i + 1}`,
      caption: `${p.name} · ${p.place}`,
    }))
  )

  useEffect(() => {
    if (!open) return
    setLbError(false)
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(null)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <section className="sec wrap" id="gallery" style={{ paddingTop: 0 }}>
      <div className="head rv">
        <p className="eyebrow">Gallery</p>
        <h2>
          A look <em>around.</em>
        </h2>
      </div>
      <div className="grid rv" ref={r}>
        {items.map((it, n) => (
          <button
            type="button"
            key={it.alt}
            className={`gi g${n}`}
            onClick={() => setOpen(it)}
            aria-label={`Open ${it.alt}`}
          >
            <img
              src={it.src}
              alt={it.alt}
              loading="lazy"
              onError={(e) => {
                e.currentTarget.style.visibility = 'hidden'
              }}
            />
            <span className="gcap">{it.caption}</span>
          </button>
        ))}
      </div>
      {open && (
        <div
          className="lightbox"
          onClick={() => setOpen(null)}
          role="dialog"
          aria-modal="true"
          aria-label={open.alt}
        >
          {!lbError ? (
            <img
              src={open.src}
              alt={open.alt}
              onClick={(e) => e.stopPropagation()}
              onError={() => setLbError(true)}
            />
          ) : (
            <div className="lightbox-fallback" onClick={(e) => e.stopPropagation()}>
              {open.caption}
            </div>
          )}
          <span className="lightbox-cap">{open.alt}</span>
          <button
            type="button"
            className="lightbox-close"
            aria-label="Close gallery preview"
            onClick={() => setOpen(null)}
          >
            ✕
          </button>
        </div>
      )}
    </section>
  )
}
