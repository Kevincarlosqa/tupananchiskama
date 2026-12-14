import { useEffect, useRef } from 'react'
import { gsap, prefersReducedMotion } from '../lib/motion'
import { stats } from '../data/site'

const fmt = new Intl.NumberFormat('es-PE')

export default function Impact() {
  const root = useRef(null)

  useEffect(() => {
    const reduce = prefersReducedMotion()
    const ctx = gsap.context(() => {
      gsap.utils.toArray('.stat-num').forEach((el) => {
        const target = Number(el.dataset.value)
        if (reduce) {
          el.textContent = fmt.format(target)
          return
        }
        const o = { v: 0 }
        gsap.to(o, {
          v: target,
          duration: 2.2,
          ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 88%', once: true },
          onUpdate: () => (el.textContent = fmt.format(Math.round(o.v))),
        })
      })
      if (!reduce) {
        gsap.from('.stat', {
          y: 60,
          opacity: 0,
          stagger: 0.08,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: { trigger: '.stats', start: 'top 85%' },
        })
        gsap.to('.impact-bg', {
          yPercent: 18,
          ease: 'none',
          scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: true },
        })
      }
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section className="impact section dark" ref={root} aria-labelledby="impact-title">
      <div className="impact-bg" aria-hidden="true" />
      <div className="container">
        <div className="section-head">
          <p className="eyebrow light">
            <span className="num">03</span> Lo hemos logrado juntos
          </p>
          <h2 id="impact-title" className="h2">
            Cada número tiene <em>un nombre</em>, una historia y una sonrisa.
          </h2>
        </div>
        <div className="stats">
          {stats.map((s) => (
            <div className="stat" key={s.label}>
              <p className="stat-value">
                <span className="stat-num" data-value={s.value}>
                  0
                </span>
                <span className="stat-suffix">{s.suffix}</span>
              </p>
              <p className="stat-label">{s.label}</p>
              <p className="stat-note">{s.note}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
