import { useCallback, useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { tours } from '../data/photos'
import { preload, srcSet } from './Img'

const SIZES = '(max-width: 700px) 100vw, 124vw'

// Immersive room-by-room photo tour.
// Open from anywhere with: window.dispatchEvent(new CustomEvent('open-tour', { detail: { slug, room } }))
export default function RoomTour({ slug, propertyName }) {
  const rooms = tours[slug] || []
  const [open, setOpen] = useState(false)
  const [ri, setRi] = useState(0)
  const [si, setSi] = useState(0)
  const [prev, setPrev] = useState(null)
  const [playing, setPlaying] = useState(true)
  const [pan, setPan] = useState({ x: 0, y: 0 })
  const drag = useRef(null)
  const idle = useRef(0)
  const stage = useRef(null)
  const room = rooms[ri]
  const scene = room?.scenes[si]

  useEffect(() => {
    const on = (e) => {
      if (e.detail?.slug && e.detail.slug !== slug) return
      const k = rooms.findIndex((r) => r.name === e.detail?.room)
      setRi(k < 0 ? 0 : k); setSi(0); setPrev(null); setPlaying(true); setOpen(true)
    }
    window.addEventListener('open-tour', on)
    return () => window.removeEventListener('open-tour', on)
  }, [slug, rooms])

  useEffect(() => {
    document.documentElement.classList.toggle('sheet-open', open)
    if (!open && document.fullscreenElement) document.exitFullscreen?.()
    return () => document.documentElement.classList.remove('sheet-open')
  }, [open])

  const go = useCallback((dir) => {
    if (!room) return
    setPrev(scene)
    let s = si + dir, r = ri
    if (s >= room.scenes.length) { r = (ri + 1) % rooms.length; s = 0 }
    if (s < 0) { r = (ri - 1 + rooms.length) % rooms.length; s = rooms[r].scenes.length - 1 }
    setRi(r); setSi(s); setPan({ x: 0, y: 0 })
  }, [room, rooms, ri, si, scene])

  const pickRoom = (k) => { setPrev(scene); setRi(k); setSi(0); setPan({ x: 0, y: 0 }) }
  const pickScene = (k) => { if (k === si) return; setPrev(scene); setSi(k); setPan({ x: 0, y: 0 }) }

  // auto walk-through
  useEffect(() => {
    if (!open || !playing) return
    const t = setTimeout(() => go(1), 6500)
    return () => clearTimeout(t)
  }, [open, playing, ri, si, go])

  useEffect(() => {
    if (!prev) return
    const t = setTimeout(() => setPrev(null), 1100)
    return () => clearTimeout(t)
  }, [prev])

  useEffect(() => {
    if (!open) return
    const k = (e) => {
      if (e.key === 'Escape') setOpen(false)
      if (e.key === 'ArrowRight') { setPlaying(false); go(1) }
      if (e.key === 'ArrowLeft') { setPlaying(false); go(-1) }
      if (e.key === ' ') { e.preventDefault(); setPlaying((p) => !p) }
    }
    window.addEventListener('keydown', k)
    return () => window.removeEventListener('keydown', k)
  }, [open, go])

  // preload the next scene
  useEffect(() => {
    if (!open || !room) return
    const n = room.scenes[si + 1] || rooms[(ri + 1) % rooms.length]?.scenes[0]
    if (n) preload(n, SIZES)
  }, [open, room, rooms, ri, si])

  // drag / pointer to look around
  const clamp = (v) => Math.max(-1, Math.min(1, v))
  const onDown = (e) => { drag.current = { x: e.clientX, y: e.clientY, p: pan }; setPlaying(false) }
  const onMove = (e) => {
    const el = stage.current
    if (!el) return
    const r = el.getBoundingClientRect()
    if (drag.current) {
      const d = drag.current
      setPan({ x: clamp(d.p.x - ((e.clientX - d.x) / r.width) * 2.2), y: clamp(d.p.y - ((e.clientY - d.y) / r.height) * 2.2) })
    } else if (e.pointerType === 'mouse') {
      idle.current = Date.now()
      setPan({ x: clamp(((e.clientX - r.left) / r.width) * 2 - 1), y: clamp(((e.clientY - r.top) / r.height) * 2 - 1) })
    }
  }
  const onUp = (e) => {
    const d = drag.current; drag.current = null
    if (d && Math.abs(e.clientX - d.x) > 70 && Math.abs(e.clientY - d.y) < 60 && e.pointerType !== 'mouse') go(e.clientX < d.x ? 1 : -1)
  }

  const full = () => {
    const el = document.querySelector('.tour')
    if (document.fullscreenElement) document.exitFullscreen?.()
    else el?.requestFullscreen?.().catch(() => {})
  }

  if (!open || !room) return null
  const style = {
    '--tx': `${-pan.x * 3}%`, '--ty': `${-pan.y * 2}%`, '--ox': `${50 + pan.x * 50}%`, '--oy': `${50 + pan.y * 40}%`,
    '--ry': `${pan.x * 7}deg`, '--rx': `${-pan.y * 4}deg`,
  }
  const thumb = (s) => s.replace(`/images/p/${slug}/`, `/images/p/${slug}/t/`)
  const total = rooms.reduce((a, r) => a + r.scenes.length, 0)
  const pos = rooms.slice(0, ri).reduce((a, r) => a + r.scenes.length, 0) + si + 1

  return createPortal(
    <div className="tour" data-lenis-prevent role="dialog" aria-modal="true" aria-label={`${propertyName} room tour`}>
      <div className="tour-stage" ref={stage} style={style}
        onPointerDown={onDown} onPointerMove={onMove} onPointerUp={onUp} onPointerLeave={() => { drag.current = null }}>
        {prev && <img key={'p' + prev} className="tour-img out" src={prev} srcSet={srcSet(prev)} sizes={SIZES} alt="" draggable="false" />}
        <img key={scene} className={`tour-img in ${playing ? 'drift' : ''}`} src={scene} srcSet={srcSet(scene)} sizes={SIZES} style={{ background: `url(${thumb(scene)}) center/cover` }} alt={`${room.name}, view ${si + 1}`} draggable="false" />
        <div className="tour-vignette" />
        <button type="button" className="tour-hot" onClick={(e) => { e.stopPropagation(); setPlaying(false); go(1) }} onPointerDown={(e) => e.stopPropagation()}
          aria-label="Walk to the next view">
          <span className="ring" /><span className="lbl">{si + 1 < room.scenes.length ? 'Next view' : `Next: ${rooms[(ri + 1) % rooms.length].name}`}</span>
        </button>
      </div>

      <header className="tour-top">
        <div>
          <span className="tour-prop">{propertyName} · Room tour</span>
          <h3>{room.name}</h3>
          {room.spec && <span className="tour-spec">{room.spec}</span>}
        </div>
        <div className="tour-ctl">
          <span className="tour-count">{pos} / {total}</span>
          <button type="button" onClick={() => setPlaying((p) => !p)} aria-label={playing ? 'Pause tour' : 'Play tour'}>{playing ? '❚❚' : '▶'}</button>
          <button type="button" onClick={full} aria-label="Full screen">⤢</button>
          <button type="button" onClick={() => setOpen(false)} aria-label="Close tour">✕</button>
        </div>
      </header>

      <button type="button" className="tour-nav l" onClick={() => { setPlaying(false); go(-1) }} aria-label="Previous view">‹</button>
      <button type="button" className="tour-nav r" onClick={() => { setPlaying(false); go(1) }} aria-label="Next view">›</button>

      <footer className="tour-bottom">
        <div className="tour-scenes" aria-label="Views in this room">
          {room.scenes.map((s, k) => (
            <button type="button" key={s} className={k === si ? 'on' : ''} onClick={() => { setPlaying(false); pickScene(k) }} aria-label={`View ${k + 1}`}>
              <img src={thumb(s)} alt="" loading="lazy" />
            </button>
          ))}
        </div>
        <div className="tour-rooms" role="tablist" aria-label="Rooms">
          {rooms.map((r, k) => (
            <button type="button" role="tab" key={r.name} aria-selected={k === ri} className={k === ri ? 'on' : ''} onClick={() => { setPlaying(false); pickRoom(k) }}>
              {r.name}<small>{r.scenes.length}</small>
            </button>
          ))}
        </div>
        <p className="tour-hint">Drag or move to look around · ← → to walk · Space to pause</p>
      </footer>
    </div>,
    document.body
  )
}
