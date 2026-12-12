import { useEffect, useRef, useState } from 'react'
import meta from '../data/imageMeta'

const inDir = (src, d) => src.replace(/\/([^/]+)$/, `/${d}/$1`)
const full = (src) => src.replace('/t/', '/')

// Average colour of a photo, used behind it while it loads.
export const tone = (src) => ({ backgroundColor: meta[full(src)]?.[3] })
export const blurOf = (src) => meta[src]?.[4]

// Every size we have of a photo, so the browser can pick the smallest sharp one.
export function srcSet(src) {
  const f = full(src)
  const m = meta[f]
  if (!m) return undefined
  const [w, , t] = m
  const set = [[inDir(f, 's'), Math.min(480, w)], [inDir(f, 't'), t]]
  if (w > 1400) set.push([inDir(f, 'm'), 1280])
  set.push([f, w])
  return set.sort((a, b) => a[1] - b[1]).map(([u, n]) => `${u} ${n}w`).join(', ')
}

// Fetch a photo ahead of time, at the size it is about to be shown.
export function preload(src, sizes) {
  const im = new Image()
  im.sizes = sizes
  im.srcset = srcSet(src) || src
  return im
}

function useLoaded(onReady) {
  const ref = useRef(null)
  const [ok, setOk] = useState(false)
  const done = () => { setOk(true); onReady?.() }
  useEffect(() => { if (ref.current?.complete && ref.current.naturalWidth) done() }, [])
  return [ref, ok, done]
}

// Lazy responsive photo that fades in once it has loaded.
export default function Img({ src, sizes = '100vw', className = '', ...rest }) {
  const [ref, ok, done] = useLoaded()
  return (
    <img
      ref={ref}
      loading="lazy"
      decoding="async"
      sizes={sizes}
      srcSet={srcSet(src)}
      src={src}
      className={`im ${ok ? 'ld' : ''} ${className}`}
      onLoad={done}
      onError={(e) => { e.currentTarget.style.visibility = 'hidden' }}
      {...rest}
    />
  )
}

// Full-screen photo: a portrait crop on phones, landscape sizes elsewhere.
// The first one on a page is also preloaded from index.html: keep the two in step.
export function HeroImg({ src, alt = '', priority, onReady }) {
  const [ref, , done] = useLoaded(onReady)
  const v = (s) => inDir(src, 'h').replace('.webp', `-${s}.webp`)
  return (
    <picture>
      <source media="(max-width: 700px)" srcSet={v('p')} />
      <img
        ref={ref}
        className="hero-img"
        sizes="max(100vw, 152vh)"
        srcSet={[960, 1440, 1920].map((w) => `${v(w)} ${w}w`).join(', ')}
        src={v(1440)}
        alt={alt}
        decoding={priority ? 'sync' : 'async'}
        {...{ fetchpriority: priority ? 'high' : 'low' }}
        onLoad={done}
        draggable="false"
      />
    </picture>
  )
}
