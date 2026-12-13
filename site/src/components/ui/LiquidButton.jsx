// Liquid-glass button. Ported from the 21st.dev "liquid-glass-button" prompt to this
// project's setup (plain JSX + CSS, no Tailwind / shadcn / Radix / cva).
//
// Usage:  <LiquidButton variant="gold">Text</LiquidButton>
//         <LiquidButton as={Link} to="/#book" variant="clear">Text</LiquidButton>
// Render <GlassFilter /> once (already in App.jsx). It defines the #container-glass
// refraction filter used by the glass layer.
export function LiquidButton({ as: Comp = 'button', variant = 'gold', className = '', children, ...props }) {
  return (
    <Comp data-slot="button" className={`lq lq-${variant} ${className}`.trim()} {...props}>
      <span className="lq-shadow" aria-hidden="true" />
      <span className="lq-glass" aria-hidden="true" />
      <span className="lq-label">{children}</span>
    </Comp>
  )
}

export function GlassFilter() {
  return (
    <svg className="lq-hidden" aria-hidden="true" focusable="false">
      <defs>
        <filter id="container-glass" x="0%" y="0%" width="100%" height="100%" colorInterpolationFilters="sRGB">
          <feTurbulence type="fractalNoise" baseFrequency="0.05 0.05" numOctaves="1" seed="1" result="turbulence" />
          <feGaussianBlur in="turbulence" stdDeviation="2" result="blurredNoise" />
          <feDisplacementMap in="SourceGraphic" in2="blurredNoise" scale="70" xChannelSelector="R" yChannelSelector="B" result="displaced" />
          <feGaussianBlur in="displaced" stdDeviation="4" result="finalBlur" />
          <feComposite in="finalBlur" in2="finalBlur" operator="over" />
        </filter>
      </defs>
    </svg>
  )
}
