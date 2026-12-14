import { useEffect, useRef } from 'react'
import { gsap, prefersReducedMotion } from '../lib/motion'

const text =
  'Hay sueños que nacen del corazón, de las experiencias que nos marcan, de las sonrisas que nos enseñan que dar un poquito de nosotros puede significarlo todo para alguien más.'
const highlight = new Set(['corazón,', 'sonrisas', 'todo'])

export default function Manifesto() {
  const root = useRef(null)

  useEffect(() => {
    if (prefersReducedMotion()) return
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.mf-word',
        { opacity: 0.14 },
        {
          opacity: 1,
          stagger: 0.1,
          ease: 'none',
          scrollTrigger: { trigger: '.mf-text', start: 'top 80%', end: 'bottom 45%', scrub: true },
        },
      )
      gsap.from('.mf-side > *', {
        y: 40,
        opacity: 0,
        stagger: 0.12,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.mf-side', start: 'top 85%' },
      })
      gsap.to('.mf-quote-mark', {
        yPercent: -60,
        rotate: -8,
        ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: true },
      })
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section className="manifesto section" id="nosotros" ref={root}>
      <span className="mf-quote-mark" aria-hidden="true">“</span>
      <div className="container">
        <p className="eyebrow">
          <span className="num">01</span> Nuestra razón de ser
        </p>
        <p className="mf-text">
          {text.split(' ').map((w, i) => (
            <span key={i} className={`mf-word ${highlight.has(w) ? 'hl' : ''}`}>
              {w}{' '}
            </span>
          ))}
        </p>
        <div className="mf-side">
          <p>
            <b>Tupananchiskama – Corazones en Acción</b> nace del deseo de compartir, acompañar y llevar esperanza a
            quienes más lo necesitan. Nace de cada experiencia vivida, de cada pueblito mágico visitado, de cada mano
            extendida y de cada sonrisa que nos recuerda por qué vale la pena seguir.
          </p>
          <p>
            Creemos que un pequeño gesto puede convertirse en un recuerdo inolvidable y que, cuando nos unimos para
            hacer el bien, <em>podemos transformar realidades</em>.
          </p>
          <ul className="values">
            <li>
              <b>Compartir</b>
              <span>Lo poco o mucho que tenemos, con alegría.</span>
            </li>
            <li>
              <b>Acompañar</b>
              <span>Volver, escuchar, construir vínculos.</span>
            </li>
            <li>
              <b>Transformar</b>
              <span>Hoy ayudamos, mañana cambiamos realidades.</span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  )
}
