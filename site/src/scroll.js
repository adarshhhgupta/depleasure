import Lenis from 'lenis'

// One loop drives everything tied to scrolling: eased wheel scrolling on desktop
// (touch devices keep their native feel) and the --p progress variables used in CSS.
const DRIVEN = '[data-scroll], .hero, .phero, .band, .figure'
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)')

let lenis = null
let items = []
let maxScroll = 0
const listeners = new Set()

const modeOf = (el) => el.dataset.scroll || (el.matches('.hero, .phero') ? 'exit' : 'view')

function measure() {
  items = [...document.querySelectorAll(DRIVEN)].map((el) => ({ el, mode: modeOf(el), p: null }))
  maxScroll = document.documentElement.scrollHeight - window.innerHeight
}

// Phones and tablets: their layouts are static, so skip the per-frame scroll effects entirely.
const compact = window.matchMedia('(max-width: 960px)')

function update() {
  if (compact.matches) { listeners.forEach((fn) => fn(window.scrollY, maxScroll)); return }
  const vh = window.innerHeight
  const y = window.scrollY
  // Read every position first, then write, so the browser lays out once per frame.
  const rects = items.map((it) => it.el.getBoundingClientRect())
  items.forEach((it, i) => {
    const r = rects[i]
    if (r.bottom < -vh * 0.5 || r.top > vh * 1.5) return
    let p
    if (it.mode === 'exit') p = -r.top / r.height
    else if (it.mode === 'sticky') p = -r.top / Math.max(1, r.height - vh)
    else p = (vh - r.top) / (vh + r.height)
    p = Math.min(1, Math.max(0, p)).toFixed(4)
    if (p !== it.p) { it.p = p; it.el.style.setProperty('--p', p) }
  })
  listeners.forEach((fn) => fn(y, maxScroll))
}

// Older or low-power laptops: keep the browser's own scrolling and drop the heavy glass.
const lowEnd = (navigator.hardwareConcurrency || 8) <= 4 || (navigator.deviceMemory || 8) <= 4

export function startScroll() {
  if (lowEnd) document.documentElement.classList.add('lite')
  if (finePointer.matches && !reduced.matches && !lowEnd) lenis = new Lenis({ lerp: 0.14, wheelMultiplier: 1 })

  let raf = 0
  let lastY = -1
  const frame = (t) => {
    raf = 0
    lenis?.raf(t)
    if (window.scrollY !== lastY) { lastY = window.scrollY; update() }
    if (lenis) raf = requestAnimationFrame(frame)
  }
  const request = () => { if (!raf) raf = requestAnimationFrame(frame) }
  const remeasure = () => { measure(); lastY = -1; request() }

  // Page height changes when routes, filters or "show all" change the content.
  const ro = new ResizeObserver(remeasure)
  ro.observe(document.body)
  window.addEventListener('resize', remeasure)
  window.addEventListener('scroll', request, { passive: true })

  // Hold the page still while a menu, sheet, lightbox or tour is open.
  const root = document.documentElement
  const locked = () => root.classList.contains('sheet-open') || root.classList.contains('menu-open')
  let was = false
  const mo = new MutationObserver(() => {
    const now = locked()
    if (now === was) return
    was = now
    if (now) lenis?.stop()
    else lenis?.start()
  })
  mo.observe(root, { attributes: true, attributeFilter: ['class'] })
  remeasure()

  return () => {
    cancelAnimationFrame(raf)
    ro.disconnect()
    mo.disconnect()
    window.removeEventListener('resize', remeasure)
    window.removeEventListener('scroll', request)
    lenis?.destroy()
    lenis = null
  }
}

// Call after a route change: the driven elements are new ones.
export function refreshScroll() {
  measure()
  update()
}

// fn(scrollY, maxScroll) runs at most once per frame, only while scrolling.
export function onScroll(fn) {
  listeners.add(fn)
  fn(window.scrollY, maxScroll)
  return () => listeners.delete(fn)
}

// target: a number or an element.
export function scrollTo(target, { instant = false } = {}) {
  if (lenis) {
    lenis.scrollTo(target, { immediate: instant, force: true, duration: 1.5, easing: (t) => 1 - Math.pow(1 - t, 4) })
    return
  }
  const behavior = instant || reduced.matches ? 'instant' : 'smooth'
  if (typeof target === 'number') window.scrollTo({ top: target, behavior })
  else target?.scrollIntoView({ behavior, block: 'start' })
}
