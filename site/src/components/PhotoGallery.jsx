import { useEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'

// Filterable masonry gallery with a full-screen lightbox.
// items: [{ src, thumb, w, h, cat, room?, label? }]
export default function PhotoGallery({ items, filterKey = 'cat', limit = 24, id, cat, onCat }) {
  const cats = useMemo(() => ['All', ...new Set(items.map((i) => i[filterKey]))], [items, filterKey])
  const [own, setOwn] = useState('All')
  const active = cat ?? own
  const setActive = onCat ?? setOwn
  const [more, setMore] = useState(false)
  const [lb, setLb] = useState(-1)
  const touch = useRef(null)
  const list = items.filter((i) => active === 'All' || i[filterKey] === active)
  const shown = more ? list : list.slice(0, limit)

  useEffect(() => setMore(false), [active])
  useEffect(() => {
    if (lb < 0) return
    document.documentElement.classList.add('sheet-open')
    const k = (e) => {
      if (e.key === 'Escape') setLb(-1)
      if (e.key === 'ArrowRight') setLb((n) => (n + 1) % list.length)
      if (e.key === 'ArrowLeft') setLb((n) => (n - 1 + list.length) % list.length)
    }
    window.addEventListener('keydown', k)
    return () => { window.removeEventListener('keydown', k); document.documentElement.classList.remove('sheet-open') }
  }, [lb, list.length])

  const it = list[lb]
  return (
    <div className="pgal" id={id}>
      {cats.length > 2 && (
        <div className="rfilter pfilter" role="group" aria-label="Filter photos">
          {cats.map((c) => (
            <button key={c} type="button" className={active === c ? 'on' : ''} aria-pressed={active === c} onClick={() => setActive(c)}>
              {c}<small>{c === 'All' ? items.length : items.filter((i) => i[filterKey] === c).length}</small>
            </button>
          ))}
        </div>
      )}
      <div className="masonry">
        {shown.map((p, n) => (
          <button type="button" key={p.src} className="mi" onClick={() => setLb(n)} aria-label={`Open photo: ${p.label || p.room || p.cat}`}>
            <img src={p.thumb} alt={p.label || p.room || p.cat} loading="lazy" width={p.w} height={p.h} />
            <span className="gcap">{p.label || p.room || p.cat}</span>
          </button>
        ))}
      </div>
      {list.length > limit && !more && (
        <div className="pmore"><button type="button" className="btn-outline" onClick={() => setMore(true)}>Show all {list.length} photos</button></div>
      )}
      {it && createPortal(
        <div className="lightbox lb2" role="dialog" aria-modal="true" aria-label="Photo viewer" onClick={() => setLb(-1)}
          onTouchStart={(e) => { touch.current = e.touches[0].clientX }}
          onTouchEnd={(e) => {
            const d = e.changedTouches[0].clientX - (touch.current ?? 0)
            if (Math.abs(d) > 50) setLb((n) => (n + (d < 0 ? 1 : -1) + list.length) % list.length)
          }}>
          <img key={it.src} src={it.src} alt={it.label || it.room || it.cat} onClick={(e) => e.stopPropagation()} />
          <span className="lightbox-cap">{[it.label || it.room, it.cat].filter(Boolean).join(' · ')} — {lb + 1} / {list.length}</span>
          <button type="button" className="lb-nav l" aria-label="Previous photo" onClick={(e) => { e.stopPropagation(); setLb((n) => (n - 1 + list.length) % list.length) }}>‹</button>
          <button type="button" className="lb-nav r" aria-label="Next photo" onClick={(e) => { e.stopPropagation(); setLb((n) => (n + 1) % list.length) }}>›</button>
          <button type="button" className="lightbox-close" aria-label="Close" onClick={() => setLb(-1)}>✕</button>
        </div>,
        document.body
      )}
    </div>
  )
}
