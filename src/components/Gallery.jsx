import { useCallback, useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { gsap, lockScroll, prefersReducedMotion } from '../lib/motion'
import { contact, gallery } from '../data/site'
import { InstagramIcon } from './Icons'

export default function Gallery() {
  const root = useRef(null)
  const [open, setOpen] = useState(-1)

  const cols = [[], [], []]
  gallery.forEach((g, i) => cols[i % 3].push({ ...g, i }))

  useEffect(() => {
    if (prefersReducedMotion()) return
    const ctx = gsap.context(() => {
      const speeds = [-12, 10, -20]
      gsap.utils.toArray('.gal-col').forEach((col, i) => {
        gsap.fromTo(
          col,
          { yPercent: -speeds[i] / 2 },
          {
            yPercent: speeds[i],
            ease: 'none',
            scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: true },
          },
        )
      })
      gsap.from('.gal-item', {
        scale: 0.85,
        opacity: 0,
        duration: 1,
        stagger: { each: 0.05, from: 'random' },
        ease: 'power3.out',
        scrollTrigger: { trigger: '.gal-grid', start: 'top 85%' },
      })
    }, root)
    return () => ctx.revert()
  }, [])

  const close = useCallback(() => setOpen(-1), [])
  const step = useCallback((d) => setOpen((o) => (o + d + gallery.length) % gallery.length), [])

  useEffect(() => {
    if (open < 0) return
    lockScroll(true)
    const onKey = (e) => {
      if (e.key === 'Escape') close()
      if (e.key === 'ArrowRight') step(1)
      if (e.key === 'ArrowLeft') step(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      lockScroll(false)
      window.removeEventListener('keydown', onKey)
    }
  }, [open, close, step])

  return (
    <section className="gallery section" id="galeria" ref={root} aria-labelledby="gal-title">
      <div className="container">
        <div className="section-head split">
          <div>
            <p className="eyebrow">
              <span className="num">09</span> Momentos
            </p>
            <h2 id="gal-title" className="h2">
              Lo que no cabe en palabras, <em>cabe en una foto</em>
            </h2>
          </div>
          <a className="btn btn-outline" href={contact.instagram} target="_blank" rel="noreferrer">
            <InstagramIcon size={18} /> Ver más en Instagram
          </a>
        </div>
      </div>
      <div className="gal-grid">
        {cols.map((col, ci) => (
          <div className="gal-col" key={ci}>
            {col.map((g) => (
              <button className="gal-item" key={g.src} onClick={() => setOpen(g.i)} data-cursor="Ver" aria-label={`Ampliar: ${g.alt}`}>
                <img src={g.src} alt={g.alt} loading="lazy" />
              </button>
            ))}
          </div>
        ))}
      </div>

      {open >= 0 && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label="Galería" onClick={close}>
          <button className="lb-btn lb-close" onClick={close} aria-label="Cerrar">
            <X />
          </button>
          <button
            className="lb-btn lb-prev"
            onClick={(e) => {
              e.stopPropagation()
              step(-1)
            }}
            aria-label="Anterior"
          >
            <ChevronLeft />
          </button>
          <figure onClick={(e) => e.stopPropagation()} key={open}>
            <img src={gallery[open].src} alt={gallery[open].alt} />
            <figcaption>
              {gallery[open].alt} · {open + 1}/{gallery.length}
            </figcaption>
          </figure>
          <button
            className="lb-btn lb-next"
            onClick={(e) => {
              e.stopPropagation()
              step(1)
            }}
            aria-label="Siguiente"
          >
            <ChevronRight />
          </button>
        </div>
      )}
    </section>
  )
}
