import { useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react'
import { testimonials } from '../data/site'

export default function Testimonials() {
  const [i, setI] = useState(0)
  const [paused, setPaused] = useState(false)
  const touch = useRef(null)
  const n = testimonials.length

  useEffect(() => {
    if (paused) return
    const id = setInterval(() => setI((v) => (v + 1) % n), 6500)
    return () => clearInterval(id)
  }, [paused, n])

  const go = (d) => setI((v) => (v + d + n) % n)
  const t = testimonials[i]

  return (
    <section
      className="testimonials section dark"
      aria-labelledby="tt-title"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touch.current == null) return
        const dx = e.changedTouches[0].clientX - touch.current
        if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1)
        touch.current = null
      }}
    >
      <div className="container tt-inner">
        <p className="eyebrow light center">
          <span className="num">10</span> <span id="tt-title">Lo que dicen de nosotros</span>
        </p>
        <Quote className="tt-icon" size={56} aria-hidden="true" />
        <blockquote className="tt-quote" key={i} aria-live="polite">
          <p>{t.quote}</p>
          <footer>
            <b>{t.name}</b>
            <span>{t.role}</span>
          </footer>
        </blockquote>
        <div className="tt-controls">
          <button className="icon-btn light" onClick={() => go(-1)} aria-label="Anterior">
            <ChevronLeft />
          </button>
          <div className="tt-dots">
            {testimonials.map((_, k) => (
              <button key={k} className={k === i ? 'is-active' : ''} onClick={() => setI(k)} aria-label={`Testimonio ${k + 1}`} />
            ))}
          </div>
          <button className="icon-btn light" onClick={() => go(1)} aria-label="Siguiente">
            <ChevronRight />
          </button>
        </div>
      </div>
    </section>
  )
}
