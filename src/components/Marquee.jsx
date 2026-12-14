import { useEffect, useRef } from 'react'
import { gsap, prefersReducedMotion } from '../lib/motion'

const a = ['Corazones en acción', 'Hasta volvernos a encontrar', 'Hecho en Arequipa', 'Sembrando amor', 'Tupananchiskama']
const b = ['Abrigo', 'Alimento', 'Juguetes', 'Educación', 'Compañía', 'Esperanza', 'Sonrisas']

function Band({ items, className, reverse }) {
  const row = [...items, ...items]
  return (
    <div className={`band ${className}`}>
      <div className={`band-track ${reverse ? 'reverse' : ''}`}>
        {[0, 1].map((k) => (
          <div className="band-group" key={k} aria-hidden={k === 1}>
            {row.map((t, i) => (
              <span key={i}>
                {t} <i>✦</i>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}

export default function Marquee() {
  const root = useRef(null)
  useEffect(() => {
    if (prefersReducedMotion()) return
    const ctx = gsap.context(() => {
      const st = { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: 0.6 }
      gsap.fromTo('.band-a .band-track', { xPercent: 0 }, { xPercent: -12, ease: 'none', scrollTrigger: st })
      gsap.fromTo('.band-b .band-track', { xPercent: -12 }, { xPercent: 0, ease: 'none', scrollTrigger: st })
    }, root)
    return () => ctx.revert()
  }, [])
  return (
    <section className="marquee" ref={root} aria-label="Nuestros valores">
      <Band items={a} className="band-a" />
      <Band items={b} className="band-b" reverse />
    </section>
  )
}
