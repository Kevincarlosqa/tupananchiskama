import { Heart } from 'lucide-react'
import { scrollToTarget } from '../lib/motion'
import { donors } from '../data/site'

function Row({ items, reverse }) {
  return (
    <div className={`donor-row ${reverse ? 'reverse' : ''}`}>
      {[0, 1].map((k) => (
        <div className="donor-group" key={k} aria-hidden={k === 1}>
          {items.map((d) => (
            <span className="donor" key={d}>
              <Heart size={14} fill="currentColor" /> {d}
            </span>
          ))}
        </div>
      ))}
    </div>
  )
}

export default function Donors() {
  const half = Math.ceil(donors.length / 2)
  return (
    <section className="donors section" aria-labelledby="donors-title">
      <div className="container center">
        <p className="eyebrow center">
          <span className="num">12</span> Muro de corazones
        </p>
        <h2 id="donors-title" className="h2">
          Gracias a <em>ustedes</em>, esto es posible
        </h2>
        <p className="lead">Cada persona que donó, compartió o caminó con nosotros tiene un lugar aquí.</p>
      </div>
      <div className="donor-wall">
        <Row items={donors.slice(0, half)} />
        <Row items={donors.slice(half)} reverse />
      </div>
      <div className="container center">
        <button className="donor-you" onClick={() => scrollToTarget('#yape')}>
          <Heart size={16} fill="currentColor" /> Tu nombre puede estar aquí
        </button>
      </div>
    </section>
  )
}
