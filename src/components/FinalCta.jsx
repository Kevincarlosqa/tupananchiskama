import { useEffect, useRef } from 'react'
import { Heart, Users } from 'lucide-react'
import { gsap, isTouch, prefersReducedMotion, scrollToTarget } from '../lib/motion'
import emblem from '../assets/emblem.webp'

export default function FinalCta() {
  const root = useRef(null)

  useEffect(() => {
    if (prefersReducedMotion()) return
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: { trigger: root.current, start: 'top top', end: '+=120%', pin: true, scrub: isTouch() ? 0.3 : true, anticipatePin: 1 },
      })
      tl.fromTo('.fc-window', { clipPath: 'circle(14% at 50% 50%)' }, { clipPath: 'circle(75% at 50% 50%)', ease: 'power2.inOut' }, 0)
        .fromTo('.fc-window img', { scale: 1.5 }, { scale: 1, ease: 'power2.inOut' }, 0)
        .fromTo('.fc-word', { scale: 1, opacity: 1 }, { scale: 2.6, opacity: 0, ease: 'power2.in' }, 0)
        .fromTo('.fc-emblem', { scale: 1, rotate: 0, opacity: 1 }, { scale: 0.3, rotate: 180, opacity: 0, ease: 'power2.in' }, 0)
        .from('.fc-content > *', { y: 60, opacity: 0, stagger: 0.08, ease: 'power3.out' }, 0.55)
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section className="final-cta" ref={root} aria-labelledby="fc-title">
      <div className="fc-window">
        <img src="/img/misti-ciudad.webp" alt="" loading="lazy" />
        <div className="fc-shade" />
      </div>
      <p className="fc-word" aria-hidden="true">
        Tupananchiskama
      </p>
      <img className="fc-emblem" src={emblem} alt="" aria-hidden="true" />
      <div className="fc-content">
        <p className="script">Tupananchiskama</p>
        <h2 id="fc-title">Hasta volvernos a encontrar.</h2>
        <p>
          Hoy comenzamos este camino con sueños enormes. Gracias por ser parte de esta bonita aventura. 🤍
        </p>
        <div className="fc-actions">
          <button className="btn btn-primary btn-lg" onClick={() => scrollToTarget('#yape')}>
            <Heart size={18} fill="currentColor" /> Donar por Yape
          </button>
          <button className="btn btn-glass btn-lg" onClick={() => scrollToTarget('#voluntario')}>
            <Users size={18} /> Ser voluntario
          </button>
        </div>
      </div>
    </section>
  )
}
