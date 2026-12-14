import { useEffect, useRef } from 'react'
import { ArrowDown, ArrowRight, Heart, MapPin } from 'lucide-react'
import { gsap, prefersReducedMotion, scrollToTarget } from '../lib/motion'
import { useCountdown } from '../lib/hooks'
import { nextMission } from '../data/site'

const lines = [
  [{ t: 'Pequeños' }, { t: 'gestos' }],
  [{ t: 'que' }, { t: 'transforman', em: true }],
  [{ t: 'realidades.' }],
]

export default function Hero({ ready }) {
  const root = useRef(null)
  const left = useCountdown(nextMission.date)

  // Parallax con el scroll + mouse
  useEffect(() => {
    if (prefersReducedMotion()) return
    const el = root.current
    let onMove = null
    const ctx = gsap.context(() => {
      const st = { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true }
      gsap.to('.hero-photo', { yPercent: 22, scale: 1.12, ease: 'none', scrollTrigger: st })
      gsap.to('.hero-sun', { yPercent: 60, ease: 'none', scrollTrigger: st })
      gsap.to('.hill-back', { yPercent: -12, ease: 'none', scrollTrigger: st })
      gsap.to('.hill-front', { yPercent: -28, ease: 'none', scrollTrigger: st })
      gsap.to('.hero-content', { y: -160, opacity: 0, ease: 'none', scrollTrigger: { ...st, end: '70% top' } })
      gsap.to('.hero-badge', { y: -80, opacity: 0, ease: 'none', scrollTrigger: { ...st, end: '60% top' } })

      if (window.matchMedia('(hover: hover)').matches) {
        const layers = gsap.utils.toArray('[data-depth]')
        onMove = (e) => {
          const x = e.clientX / window.innerWidth - 0.5
          const y = e.clientY / window.innerHeight - 0.5
          layers.forEach((l) => {
            const d = parseFloat(l.dataset.depth)
            gsap.to(l, { x: x * d * 40, y: y * d * 20, duration: 1.2, ease: 'power3.out', overwrite: 'auto' })
          })
        }
        el.addEventListener('pointermove', onMove)
      }
    }, root)
    return () => {
      if (onMove) el.removeEventListener('pointermove', onMove)
      ctx.revert()
    }
  }, [])

  // Animación de entrada (cuando termina el preloader)
  useEffect(() => {
    if (!ready) return
    const reduce = prefersReducedMotion()
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'expo.out' } })
      tl.from('.hero-photo-wrap', { scale: 1.3, duration: reduce ? 0.01 : 2.4 }, 0)
        .from('.hero-title .w > span', { yPercent: 115, rotate: 4, stagger: 0.08, duration: 1.4 }, 0.15)
        .from('.hero-eyebrow, .hero-lead, .hero-actions > *, .hero-quechua', { y: 30, opacity: 0, stagger: 0.08, duration: 1.1 }, 0.6)
        .from('.hero-badge', { x: 60, opacity: 0, duration: 1.2 }, 0.9)
        .from('.hero-scroll', { opacity: 0, duration: 1 }, 1.2)
    }, root)
    return () => ctx.revert()
  }, [ready])

  const pad = (n) => String(n).padStart(2, '0')

  return (
    <section className="hero" id="inicio" ref={root}>
      <div className="hero-photo-wrap">
        <img
          className="hero-photo"
          src="/img/misti-campina.webp"
          alt="El volcán Misti sobre la campiña arequipeña"
          fetchPriority="high"
        />
      </div>
      <div className="hero-shade" />
      <div className="hero-sun" data-depth="0.4" />

      <svg className="hill hill-back" data-depth="0.6" viewBox="0 0 1440 320" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 220 C 180 150 320 190 470 160 C 640 125 760 210 930 175 C 1100 140 1260 190 1440 150 L1440 320 L0 320 Z" />
      </svg>
      <svg className="hill hill-front" data-depth="1" viewBox="0 0 1440 320" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 260 C 220 205 360 250 560 228 C 760 205 900 270 1100 240 C 1260 216 1350 236 1440 226 L1440 700 L0 700 Z" />
      </svg>

      <div className="hero-content">
        <p className="hero-eyebrow eyebrow light">
          <span className="dot" /> Voluntariado arequipeño · Corazones en Acción
        </p>
        <h1 className="hero-title">
          {lines.map((line, i) => (
            <span className="line" key={i}>
              {line.map((w) => (
                <span className={`w ${w.em ? 'em' : ''}`} key={w.t}>
                  <span>{w.t}</span>
                </span>
              ))}
            </span>
          ))}
        </h1>
        <p className="hero-lead">
          Llevamos abrigo, alimento, juguetes y mucho cariño a los pueblitos de Arequipa. Porque la solidaridad no
          necesita grandes cosas, sino <b>corazones dispuestos</b>.
        </p>
        <div className="hero-actions">
          <button className="btn btn-primary btn-lg" onClick={() => scrollToTarget('#ayudar')}>
            <Heart size={18} fill="currentColor" /> Quiero ayudar
          </button>
          <button className="btn btn-glass btn-lg" onClick={() => scrollToTarget('#voluntario')}>
            Ser voluntario <ArrowRight size={18} />
          </button>
        </div>
        <p className="hero-quechua">
          <i>Tupananchiskama</i> <span>— en quechua, “hasta volvernos a encontrar”.</span>
        </p>
      </div>

      <button className="hero-badge" onClick={() => scrollToTarget('#mosopuquio')} data-cursor="Ver">
        <span className="badge-live">
          <i /> Próxima misión
        </span>
        <strong>
          <MapPin size={15} /> {nextMission.place} · 20 dic
        </strong>
        {left.done ? (
          <span className="badge-done">¡Hoy es el día! 💛</span>
        ) : (
          <span className="badge-time">
            <b>{left.days}</b>d <b>{pad(left.hours)}</b>h <b>{pad(left.minutes)}</b>m <b>{pad(left.seconds)}</b>s
          </span>
        )}
      </button>

      <button className="hero-scroll" onClick={() => scrollToTarget('#nosotros')} aria-label="Bajar">
        <span>Desliza</span>
        <ArrowDown size={16} />
      </button>
    </section>
  )
}
