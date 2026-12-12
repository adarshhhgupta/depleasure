import { diningImage, dishes, dishPhotos } from '../data/content'
import useReveal from '../useReveal'

export default function Culinary() {
  const r = useReveal()
  return (
    <section className="sec wrap" id="culinary">
      <div className="split rv" ref={r}>
        <div className="figure">
          <img
            src={diningImage}
            alt="Regional dining table at Depleasure"
            loading="lazy"
            onError={(e) => {
              e.currentTarget.style.visibility = 'hidden'
            }}
          />
          <span className="figure-cap">Aqua Vista · Restaurant</span>
        </div>
        <div>
          <p className="eyebrow">Dining</p>
          <h2>
            Tables set with <em>local</em> flavour.
          </h2>
          <p className="muted">
            Menus built around regional produce and the way each place eats. Dining facilities differ by property — confirm details with each hotel.
          </p>
          <ul className="list">
            {dishes.map(([t, d]) => (
              <li key={t}>
                <b>{t}</b>
                <span>{d}</span>
              </li>
            ))}
          </ul>
          <div className="dishes">
            {dishPhotos.map((d) => <img key={d} src={d} alt="A dish from our kitchens" loading="lazy" />)}
          </div>
        </div>
      </div>
    </section>
  )
}
