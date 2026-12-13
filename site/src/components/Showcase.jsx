import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'

// Cinematic property film: plays silently on its own while on screen, with
// sound, pause and full-screen controls on the side. Streams HLS (short segments)
// natively in Safari and through hls.js (loaded only when needed) elsewhere.
const I = {
  muted: <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M11 5 6 9H3v6h3l5 4z" /><path d="m22 9-6 6m0-6 6 6" /></svg>,
  sound: <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M11 5 6 9H3v6h3l5 4z" /><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13" /></svg>,
  pause: <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><rect x="6" y="5" width="4" height="14" rx="1" /><rect x="14" y="5" width="4" height="14" rx="1" /></svg>,
  play: <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M8 5.5v13l11-6.5z" /></svg>,
  full: <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" /></svg>,
}

export default function Showcase({ src, poster, eyebrow, title, text, link, linkLabel = 'Explore the property' }) {
  const box = useRef(null)
  const vid = useRef(null)
  const hls = useRef(null)
  const [near, setNear] = useState(false)
  const [visible, setVisible] = useState(false)
  const [muted, setMuted] = useState(true)
  const [paused, setPaused] = useState(false)
  const [prog, setProg] = useState(0)
  const calm = typeof window !== 'undefined' && (window.matchMedia('(prefers-reduced-motion: reduce)').matches || navigator.connection?.saveData)

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) setNear(true) }, { rootMargin: '600px 0px' })
    const iv = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.25 })
    io.observe(box.current); iv.observe(box.current)
    return () => { io.disconnect(); iv.disconnect() }
  }, [])

  // attach the stream once the section is close to the screen
  useEffect(() => {
    const v = vid.current
    if (!near || !v) return
    let dead = false
    if (v.canPlayType('application/vnd.apple.mpegurl')) v.src = src
    else import('hls.js').then(({ default: Hls }) => {
      if (dead) return
      if (Hls.isSupported()) { hls.current = new Hls({ capLevelToPlayerSize: true, maxBufferLength: 20 }); hls.current.loadSource(src); hls.current.attachMedia(v) }
      else v.src = src
    })
    return () => { dead = true; hls.current?.destroy(); hls.current = null }
  }, [near, src])

  // play while on screen (unless the visitor paused it or prefers less motion)
  useEffect(() => {
    const v = vid.current
    if (!v || !near) return
    if (visible && !paused && !calm) v.play().catch(() => setPaused(true))
    else v.pause()
  }, [visible, paused, near, calm])

  useEffect(() => { if (calm) setPaused(true) }, [calm])

  const toggleSound = () => {
    const v = vid.current
    const m = !muted
    v.muted = m; setMuted(m)
    if (!m) { if (v.currentTime > v.duration - 2) v.currentTime = 0; setPaused(false) }
  }
  const full = () => {
    const v = vid.current
    if (v.webkitEnterFullscreen && !v.requestFullscreen) return v.webkitEnterFullscreen()
    ;(document.fullscreenElement ? document.exitFullscreen() : box.current.requestFullscreen?.())?.catch?.(() => {})
  }
  const seek = (e) => {
    const v = vid.current; const r = e.currentTarget.getBoundingClientRect()
    if (v.duration) v.currentTime = ((e.clientX - r.left) / r.width) * v.duration
  }

  return (
    <section className="showcase" ref={box} aria-label={title?.toString() || 'Property film'}>
      <video ref={vid} poster={poster} muted={muted} loop playsInline preload="none"
        onTimeUpdate={(e) => setProg(e.target.currentTime / (e.target.duration || 1))} aria-label="Property film" />
      <div className="sc-shade" />
      <div className="wrap sc-copy">
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h2>{title}</h2>
        {text && <p className="lead">{text}</p>}
        {link && <Link to={link} className="btn-ghost sc-link">{linkLabel} →</Link>}
      </div>
      <div className="sc-ctl" role="group" aria-label="Video controls">
        <button type="button" onClick={toggleSound} aria-label={muted ? 'Turn sound on' : 'Mute'} aria-pressed={!muted} className={muted ? '' : 'on'}>
          {muted ? I.muted : I.sound}<span>{muted ? 'Sound off' : 'Sound on'}</span>
        </button>
        <button type="button" onClick={() => setPaused((p) => !p)} aria-label={paused ? 'Play' : 'Pause'}>{paused ? I.play : I.pause}</button>
        <button type="button" onClick={full} aria-label="Full screen">{I.full}</button>
      </div>
      <div className="sc-bar" onClick={seek} role="presentation"><i style={{ transform: `scaleX(${prog})` }} /></div>
    </section>
  )
}
