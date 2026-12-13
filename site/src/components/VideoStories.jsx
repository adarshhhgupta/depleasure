import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'

const mmss = (s) => `${Math.floor(s / 60)}:${String(Math.round(s % 60)).padStart(2, '0')}`
const calm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches || navigator.connection?.saveData

// Open the full player from anywhere: window.dispatchEvent(new CustomEvent('open-video', { detail: { list, index } }))
export const playVideo = (list, index) => window.dispatchEvent(new CustomEvent('open-video', { detail: { list, index } }))

export function VideoModal() {
  const [st, setSt] = useState(null)
  const vid = useRef(null)
  const touch = useRef(null)
  useEffect(() => {
    const on = (e) => setSt(e.detail)
    window.addEventListener('open-video', on)
    return () => window.removeEventListener('open-video', on)
  }, [])
  const go = (d) => setSt((s) => ({ ...s, index: (s.index + d + s.list.length) % s.list.length }))
  useEffect(() => {
    if (!st) return
    document.documentElement.classList.add('sheet-open')
    const k = (e) => {
      if (e.key === 'Escape') setSt(null)
      if (e.key === 'ArrowRight') go(1)
      if (e.key === 'ArrowLeft') go(-1)
    }
    window.addEventListener('keydown', k)
    return () => { window.removeEventListener('keydown', k); document.documentElement.classList.remove('sheet-open') }
  }, [st])
  if (!st) return null
  const it = st.list[st.index]
  return createPortal(
    <div className="vmodal" role="dialog" aria-modal="true" aria-label={it.title} onClick={() => setSt(null)}
      onTouchStart={(e) => { touch.current = e.touches[0].clientX }}
      onTouchEnd={(e) => { const d = e.changedTouches[0].clientX - (touch.current ?? 0); if (Math.abs(d) > 60) go(d < 0 ? 1 : -1) }}>
      <div className={`vm-frame ${it.o}`} onClick={(e) => e.stopPropagation()}>
        <video key={it.src} ref={vid} src={it.src} poster={it.poster} controls autoPlay playsInline preload="auto" />
      </div>
      <div className="vm-cap" onClick={(e) => e.stopPropagation()}>
        <span>{it.tag}</span><b>{it.title}</b><small>{st.index + 1} / {st.list.length}</small>
      </div>
      {st.list.length > 1 && <>
        <button type="button" className="lb-nav l" aria-label="Previous video" onClick={(e) => { e.stopPropagation(); go(-1) }}>‹</button>
        <button type="button" className="lb-nav r" aria-label="Next video" onClick={(e) => { e.stopPropagation(); go(1) }}>›</button>
      </>}
      <button type="button" className="lightbox-close" aria-label="Close" onClick={() => setSt(null)}>✕</button>
    </div>,
    document.body
  )
}

// A poster card. With `live`, its silent loop plays while on screen; otherwise on hover.
export function VideoCard({ it, onOpen, live, className = '' }) {
  const ref = useRef(null)
  const vref = useRef(null)
  const [on, setOn] = useState(false)
  const [started, setStarted] = useState(false)
  useEffect(() => { if (on) setStarted(true) }, [on])
  useEffect(() => {
    if (!live || !it.loop || calm()) return
    const io = new IntersectionObserver(([e]) => setOn(e.isIntersecting), { threshold: 0.35 })
    io.observe(ref.current)
    return () => io.disconnect()
  }, [live, it.loop])
  useEffect(() => {
    const v = vref.current
    if (!v) return
    if (on) v.play().catch(() => {})
    else v.pause()
  }, [on])
  const hover = (x) => { if (!live && it.loop && !calm() && window.matchMedia('(hover: hover)').matches) setOn(x) }
  return (
    <button type="button" ref={ref} className={`vcard ${it.o} ${className}`} onClick={onOpen}
      onMouseEnter={() => hover(true)} onMouseLeave={() => hover(false)} aria-label={`Play video: ${it.title}`}>
      <img src={it.poster} alt="" loading="lazy" />
      {it.loop && started && (
        <video ref={vref} src={it.loop} muted loop playsInline preload="none" className={on ? 'on' : ''} aria-hidden="true" />
      )}
      <span className="vshade" />
      <span className="vplay" aria-hidden="true"><svg viewBox="0 0 24 24" width="20" height="20"><path d="M8 5.5v13l11-6.5z" fill="currentColor" /></svg></span>
      <span className="vmeta"><small>{it.tag} · {mmss(it.dur)}</small><b>{it.title}</b></span>
    </button>
  )
}

// Horizontal reel of guest video reviews.
export function GuestStories({ list, eyebrow = 'Guest stories', title, lead, photos = [], id }) {
  const row = useRef(null)
  if (!list?.length) return null
  const nudge = (d) => row.current?.scrollBy({ left: d * row.current.clientWidth * 0.8, behavior: 'smooth' })
  return (
    <section className="stories" id={id}>
      <div className="wrap stories-head">
        <div>
          <p className="eyebrow">{eyebrow}</p>
          <h2>{title || <>In our guests’ <em>own words.</em></>}</h2>
          {lead && <p className="lead">{lead}</p>}
        </div>
        <div className="stories-nav">
          <button type="button" className="lb-nav" aria-label="Scroll back" onClick={() => nudge(-1)}>‹</button>
          <button type="button" className="lb-nav" aria-label="Scroll forward" onClick={() => nudge(1)}>›</button>
        </div>
      </div>
      <div className="reel" ref={row}>
        {list.map((it, n) => <VideoCard key={it.src} it={it} onOpen={() => playVideo(list, n)} />)}
        {photos.map((src) => (
          <figure key={src} className="vcard p photo"><img src={src} alt="Guests welcomed at Norling Retreat" loading="lazy" /><span className="vshade" /><span className="vmeta"><small>Welcome</small><b>Guests welcomed with a khada</b></span></figure>
        ))}
      </div>
    </section>
  )
}

// Bento grid of moments (activities, dining, rooms) with live silent previews.
export function Moments({ list, name }) {
  const tags = ['All', ...new Set((list || []).map((m) => m.tag))]
  const [tag, setTag] = useState('All')
  if (!list?.length) return null
  const shown = list.filter((m) => tag === 'All' || m.tag === tag)
  return (
    <section className="sec wrap moments">
      <div className="head rv in">
        <p className="eyebrow">Moments at {name}</p>
        <h2>{list.some((m) => ['Live music', 'Evenings'].includes(m.tag)) ? <>Evenings worth <em>staying in</em> for.</> : <>See it for <em>yourself.</em></>}</h2>
      </div>
      {tags.length > 2 && (
        <div className="rfilter" role="group" aria-label="Filter videos">
          {tags.map((t) => <button key={t} type="button" className={tag === t ? 'on' : ''} aria-pressed={tag === t} onClick={() => setTag(t)}>{t}</button>)}
        </div>
      )}
      <div className="bento">
        {shown.map((it, n) => <VideoCard key={it.src} it={it} live className={n === 0 ? 'big' : ''} onOpen={() => playVideo(shown, n)} />)}
      </div>
    </section>
  )
}
