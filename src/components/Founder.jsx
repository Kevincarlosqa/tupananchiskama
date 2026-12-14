import { useEffect, useRef } from 'react'
import { gsap, prefersReducedMotion } from '../lib/motion'
import logoClean from '../assets/logo-clean.webp'

export default function Founder() {
  const root = useRef(null)

  useEffect(() => {
    if (prefersReducedMotion()) return
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.fd-photo img',
        { yPercent: -12, scale: 1.15 },
        { yPercent: 12, scale: 1.15, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: true } },
      )
      gsap.from('.fd-photo', {
        clipPath: 'inset(18% 18% 18% 18% round 400px 400px 24px 24px)',
        duration: 1.6,
        ease: 'expo.out',
        scrollTrigger: { trigger: '.fd-photo', start: 'top 80%' },
      })
      gsap.fromTo(
        '.fd-logo',
        { rotate: -18, y: 60 },
        { rotate: 8, y: -40, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: true } },
      )
      gsap.from('.fd-copy > *', {
        y: 50,
        opacity: 0,
        stagger: 0.1,
        duration: 1.1,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.fd-copy', start: 'top 80%' },
      })
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section className="founder section" ref={root} aria-labelledby="fd-title">
      <div className="container fd-grid">
        <div className="fd-visual">
          <div className="fd-photo">
            {/* TODO: real — reemplazar por una foto de Valeria */}
            <img src="/img/grupo-atardecer.webp" alt="Voluntarios abrazados frente a las montañas" loading="lazy" />
          </div>
          <img className="fd-logo" src={logoClean} alt="Logo de Tupananchiskama: una llama y un niño abrazados" loading="lazy" />
        </div>
        <div className="fd-copy">
          <p className="eyebrow">
            <span className="num">02</span> Un sueño hecho realidad
          </p>
          <h2 id="fd-title" className="h2">
            Todo empezó con <em>un sueño</em> de Valeria
          </h2>
          <p className="lead">
            Desde siempre, <b>Valeria Huerta Fernández</b> soñó con devolver un poco de todo lo que la vida le había dado.
            Arequipeña de corazón, recorrió los pueblitos de su región y en cada uno encontró sonrisas que la cambiaron
            para siempre.
          </p>
          <p>
            Ese sueño se volvió Tupananchiskama: un voluntariado de jóvenes que creen que no se trata solamente de dar,
            sino también de aprender, compartir y crecer juntos. Hoy comenzamos este camino con muchísima ilusión y el
            compromiso de seguir sembrando amor donde haga falta.
          </p>
          <blockquote className="fd-quote">
            “Hoy nos encontramos para ayudar, mañana para transformar.”
            <cite>— Valeria Huerta Fernández, fundadora</cite>
          </blockquote>
        </div>
      </div>
    </section>
  )
}
