import useReveal from '../useReveal'
export default function About() {
  const r = useReveal()
  return (
    <section className="sec wrap" id="about">
      <div className="split rv" ref={r}>
        <div>
          <p className="eyebrow">About Depleasure</p>
          <h2>One group, <em>three</em> distinct places.</h2>
        </div>
        <div>
          <p className="muted">Depleasure Hotels &amp; Hospitality operates three stays across eastern India: a coastal hotel in New Digha, a beach resort in Mandarmani and a hill retreat in Darjeeling.</p>
          <p className="muted">Each property keeps its own character, with the same attention to comfort, service and honest hospitality.</p>
          <div className="stats"><div><b>3</b><span>Properties</span></div><div><b>2</b><span>Coasts &amp; hills</span></div><div><b>1</b><span>Team</span></div></div>
        </div>
      </div>
    </section>
  )
}
