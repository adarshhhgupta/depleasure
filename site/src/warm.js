// Once a page has settled, fetch the rest of its photos quietly in the background,
// top to bottom, so they are already there when the visitor scrolls down to them.
// Skipped when the visitor asked to save data or is on a very slow connection.
let timer = 0

export function warmImages() {
  clearTimeout(timer)
  const c = navigator.connection
  if (c && (c.saveData || /(^|-)2g$/.test(c.effectiveType || ''))) return
  const start = () => {
    const step = () => {
      const small = window.innerWidth <= 700
      const next = [...document.querySelectorAll('img[loading="lazy"]')].slice(0, small ? 3 : 6)
      if (!next.length) return
      next.forEach((im) => { im.loading = 'eager' })
      timer = setTimeout(step, small ? 700 : 350)
    }
    timer = setTimeout(step, 1200)
  }
  if (document.readyState === 'complete') start()
  else window.addEventListener('load', start, { once: true })
}
