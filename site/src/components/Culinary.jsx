import Img from './Img'
import { diningImage, dishes, dishPhotos } from '../data/content'
import useReveal from '../useReveal'

export default function Culinary() {
  const r = useReveal()
  return (
    <section className="sec wrap" id="culinary">
      <div className="split rv" ref={r}>
        <div className="figure">
          <Img
            src={diningImage}
            sizes="(max-width: 960px) 110vw, 720px"
            alt="Regional dining table at Depleasure"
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
            {dishPhotos.map((d) => <Img key={d} src={d} sizes="(max-width: 960px) 30vw, 190px" alt="A dish from our kitchens" />)}
          </div>
        </div>
      </div>
    </section>
  )
}
