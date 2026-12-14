import { useEffect, useRef } from 'react'
import { CalendarDays, Clock, Heart, MapPin, Share2, Users } from 'lucide-react'
import { gsap, prefersReducedMotion, scrollToTarget } from '../lib/motion'
import { shareSite, useCountdown } from '../lib/hooks'
import { nextMission } from '../data/site'

function Digit({ value, label }) {
  const v = String(value).padStart(2, '0')
  return (
    <div className="cd-unit">
      <span className="cd-value" key={v}>
        {v}
      </span>
      <span className="cd-label">{label}</span>
    </div>
  )
}

export default function NextMission() {
  const root = useRef(null)
  const left = useCountdown(nextMission.date)
  const total = nextMission.needs.reduce((a, n) => a + n.current / n.goal, 0) / nextMission.needs.length

  useEffect(() => {
    const reduce = prefersReducedMotion()
    const ctx = gsap.context(() => {
      gsap.utils.toArray('.need-fill').forEach((el) => {
        gsap.fromTo(
          el,
          { scaleX: 0 },
          {
            scaleX: Number(el.dataset.p),
            duration: reduce ? 0 : 1.8,
            ease: 'expo.out',
            scrollTrigger: { trigger: el, start: 'top 92%', once: true },
          },
        )
      })
      if (reduce) return
      gsap.fromTo(
        '.nm-bg img',
        { yPercent: -15 },
        { yPercent: 15, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: true } },
      )
      gsap.from('.nm-title .w > span', {
        yPercent: 110,
        stagger: 0.06,
        duration: 1.2,
        ease: 'expo.out',
        scrollTrigger: { trigger: '.nm-title', start: 'top 85%' },
      })
      gsap.from('.cd-unit', {
        y: 60,
        opacity: 0,
        rotateX: -70,
        stagger: 0.1,
        duration: 1.1,
        ease: 'back.out(1.5)',
        scrollTrigger: { trigger: '.countdown', start: 'top 88%' },
      })
      gsap.from('.agenda li', {
        x: 40,
        opacity: 0,
        stagger: 0.08,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.agenda', start: 'top 85%' },
      })
      gsap.fromTo(
        '.agenda-line-fill',
        { scaleY: 0 },
        { scaleY: 1, ease: 'none', scrollTrigger: { trigger: '.agenda', start: 'top 70%', end: 'bottom 60%', scrub: true } },
      )
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section className="next-mission dark" id="mosopuquio" ref={root} aria-labelledby="nm-title">
      <div className="nm-bg" aria-hidden="true">
        <img src="/img/misti.webp" alt="" loading="lazy" />
      </div>
      <div className="container">
        <div className="nm-head">
          <p className="eyebrow light">
            <span className="num">06</span> Próxima misión · ¡Súmate!
          </p>
          <h2 id="nm-title" className="nm-title">
            <span className="w">
              <span>Navidad</span>
            </span>{' '}
            <span className="w">
              <span>en</span>
            </span>{' '}
            <span className="w em">
              <span>Mosopuquio</span>
            </span>
          </h2>
          <p className="nm-facts">
            <span>
              <CalendarDays size={16} /> {nextMission.dateLabel}
            </span>
            <span>
              <MapPin size={16} /> {nextMission.district}
            </span>
            <span>
              <Clock size={16} /> {nextMission.meetingPoint}
            </span>
          </p>
        </div>

        {left.done ? (
          <div className="cd-done">
            <Heart fill="currentColor" /> ¡Llegó el día! Gracias a todos los que hicieron posible esta misión.
          </div>
        ) : (
          <div className="countdown" role="timer" aria-label={`Faltan ${left.days} días`}>
            <Digit value={left.days} label="días" />
            <Digit value={left.hours} label="horas" />
            <Digit value={left.minutes} label="minutos" />
            <Digit value={left.seconds} label="segundos" />
          </div>
        )}

        <div className="nm-grid">
          <div className="nm-card glass">
            <h3>{nextMission.title}</h3>
            <p>{nextMission.description}</p>
            <div className="needs">
              <div className="needs-head">
                <b>Lo que nos falta</b>
                <span>{Math.round(total * 100)}% de la meta</span>
              </div>
              {nextMission.needs.map((n) => {
                const p = Math.min(1, n.current / n.goal)
                return (
                  <div className="need" key={n.label}>
                    <div className="need-top">
                      <span>{n.label}</span>
                      <span>
                        <b>{n.current}</b> / {n.goal} {n.unit}
                      </span>
                    </div>
                    <div className="need-bar">
                      <span className="need-fill" data-p={p} />
                    </div>
                  </div>
                )
              })}
            </div>
            <div className="nm-actions">
              <button className="btn btn-primary" onClick={() => scrollToTarget('#ayudar')}>
                <Heart size={16} fill="currentColor" /> Donar ahora
              </button>
              <button className="btn btn-glass" onClick={() => scrollToTarget('#voluntario')}>
                <Users size={16} /> Ir como voluntario
              </button>
              <button
                className="btn btn-glass"
                onClick={() =>
                  shareSite('🎄 Este 20 de diciembre llevamos una chocolatada navideña a Mosopuquio. ¡Ayúdanos a llegar a la meta!')
                }
              >
                <Share2 size={16} /> Compartir
              </button>
            </div>
          </div>

          <div className="nm-agenda">
            <h3>Así será el día</h3>
            <ol className="agenda">
              <span className="agenda-line" aria-hidden="true">
                <span className="agenda-line-fill" />
              </span>
              {nextMission.agenda.map((a) => (
                <li key={a.time}>
                  <time>{a.time}</time>
                  <div>
                    <b>{a.title}</b>
                    <p>{a.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  )
}
