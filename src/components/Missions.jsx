import { useEffect, useRef, useState } from 'react'
import { ArrowRight, CalendarDays, MapPin } from 'lucide-react'
import { gsap, prefersReducedMotion, scrollToTarget } from '../lib/motion'
import { missions } from '../data/site'

export default function Missions() {
  const root = useRef(null)
  const track = useRef(null)
  const [isStatic] = useState(prefersReducedMotion)

  useEffect(() => {
    if (isStatic) return
    const ctx = gsap.context(() => {
      const distance = () => track.current.scrollWidth - window.innerWidth
      // Una sola línea de tiempo para el riel, la barra de progreso y la palabra de fondo:
      // un único ScrollTrigger = menos cálculos por frame.
      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: root.current,
          start: 'top top',
          end: () => `+=${distance()}`,
          pin: true,
          // scrub directo: el riel va pegado al dedo/rueda (Lenis ya suaviza en escritorio)
          scrub: true,
          invalidateOnRefresh: true,
          anticipatePin: 1,
          fastScrollEnd: true,
        },
      })
      tl.to(track.current, { x: () => -distance(), force3D: true }, 0)
        .fromTo('.ms-progress-bar', { scaleX: 0 }, { scaleX: 1 }, 0)
        .to('.ms-bigword', { xPercent: -30, force3D: true }, 0)

      // Parallax interno de cada foto: solo en pantallas grandes (en móvil cuesta más de lo que luce)
      if (window.matchMedia('(min-width: 768px) and (pointer: fine)').matches) {
        gsap.utils.toArray('.ms-card img').forEach((im) => {
          gsap.fromTo(
            im,
            { xPercent: -10 },
            {
              xPercent: 10,
              ease: 'none',
              force3D: true,
              scrollTrigger: { trigger: im.closest('.ms-card'), containerAnimation: tl, start: 'left right', end: 'right left', scrub: true },
            },
          )
        })
      }
    }, root)
    return () => ctx.revert()
  }, [isStatic])

  return (
    <section className={`missions ${isStatic ? 'is-static' : ''}`} id="misiones" ref={root} aria-labelledby="ms-title">
      <span className="ms-bigword" aria-hidden="true">
        Misiones · Misiones ·
      </span>
      <div className="ms-track" ref={track}>
        <div className="ms-intro">
          <p className="eyebrow">
            <span className="num">04</span> Viajes con propósito
          </p>
          <h2 id="ms-title" className="h2">
            Pueblitos mágicos donde ya dejamos <em>huella</em>
          </h2>
          <p>
            Cada misión es un viaje: horas de carretera, cajas que pesan y corazones que se aligeran. Desliza para
            recorrerlas con nosotros.
          </p>
          <p className="ms-hint">
            Sigue bajando <ArrowRight size={16} />
          </p>
        </div>

        {missions.map((m, i) => (
          <article className="ms-card" key={m.id}>
            <div className="ms-photo">
              <img src={m.image} alt={`Misión en ${m.place}`} loading="lazy" />
            </div>
            <span className="ms-index">{String(i + 1).padStart(2, '0')}</span>
            <div className="ms-info">
              <p className="ms-meta">
                <span>
                  <MapPin size={14} /> {m.place}, {m.district}
                </span>
                <span>
                  <CalendarDays size={14} /> {m.date}
                </span>
              </p>
              <h3>{m.title}</h3>
              <p className="ms-text">{m.text}</p>
              <dl className="ms-numbers">
                {m.numbers.map(([n, l]) => (
                  <div key={l}>
                    <dt>{n}</dt>
                    <dd>{l}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </article>
        ))}

        <div className="ms-outro">
          <p className="script">La próxima historia</p>
          <h3>
            puede tener <em>tu nombre</em>.
          </h3>
          <button className="btn btn-primary btn-lg" onClick={() => scrollToTarget('#voluntario')}>
            Quiero ser parte <ArrowRight size={18} />
          </button>
        </div>
      </div>
      <div className="ms-progress" aria-hidden="true">
        <span className="ms-progress-bar" />
      </div>
    </section>
  )
}
