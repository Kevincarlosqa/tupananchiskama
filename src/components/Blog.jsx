import { useEffect, useMemo, useRef, useState } from 'react'
import { ArrowUpRight, Clock, Heart, Share2, X } from 'lucide-react'
import { gsap, lockScroll, prefersReducedMotion, scrollToTarget } from '../lib/motion'
import { shareSite } from '../lib/hooks'
import { posts } from '../data/site'

const all = 'Todas'

export default function Blog() {
  const root = useRef(null)
  const [filter, setFilter] = useState(all)
  const [reading, setReading] = useState(null)
  const cats = useMemo(() => [all, ...new Set(posts.map((p) => p.category))], [])
  const list = filter === all ? posts : posts.filter((p) => p.category === filter)

  useEffect(() => {
    if (prefersReducedMotion()) return
    const ctx = gsap.context(() => {
      gsap.from('.post', {
        y: 70,
        opacity: 0,
        stagger: 0.1,
        duration: 1.1,
        ease: 'expo.out',
        scrollTrigger: { trigger: '.posts', start: 'top 85%' },
      })
    }, root)
    return () => ctx.revert()
  }, [])

  useEffect(() => {
    if (!reading) return
    lockScroll(true)
    const onKey = (e) => e.key === 'Escape' && setReading(null)
    window.addEventListener('keydown', onKey)
    return () => {
      lockScroll(false)
      window.removeEventListener('keydown', onKey)
    }
  }, [reading])

  return (
    <section className="blog section" id="historias" ref={root} aria-labelledby="blog-title">
      <div className="container">
        <div className="section-head split">
          <div>
            <p className="eyebrow">
              <span className="num">11</span> Blog · Desde el corazón
            </p>
            <h2 id="blog-title" className="h2">
              Historias que nos <em>transforman</em>
            </h2>
          </div>
          <div className="filters" role="tablist" aria-label="Filtrar historias">
            {cats.map((c) => (
              <button key={c} role="tab" aria-selected={filter === c} className={filter === c ? 'is-active' : ''} onClick={() => setFilter(c)}>
                {c}
              </button>
            ))}
          </div>
        </div>

        <div className="posts">
          {list.map((p, i) => (
            <article className={`post ${i === 0 && filter === all ? 'featured' : ''}`} key={p.slug}>
              <button className="post-link" onClick={() => setReading(p)} data-cursor="Leer" aria-label={`Leer: ${p.title}`}>
                <div className="post-img">
                  <img src={p.image} alt="" loading="lazy" />
                  <span className="post-cat">{p.category}</span>
                </div>
                <div className="post-body">
                  <p className="post-meta">
                    {p.date} · <Clock size={13} /> {p.read}
                  </p>
                  <h3>{p.title}</h3>
                  <p className="post-excerpt">{p.excerpt}</p>
                  <span className="post-more">
                    Leer historia <ArrowUpRight size={16} />
                  </span>
                </div>
              </button>
            </article>
          ))}
        </div>
      </div>

      {reading && (
        <div className="reader" role="dialog" aria-modal="true" aria-labelledby="reader-title" onClick={() => setReading(null)}>
          <article className="reader-sheet" onClick={(e) => e.stopPropagation()} data-lenis-prevent>
            <button className="lb-btn reader-close" onClick={() => setReading(null)} aria-label="Cerrar historia">
              <X />
            </button>
            <div className="reader-hero">
              <img src={reading.image} alt="" />
            </div>
            <div className="reader-content">
              <p className="post-meta">
                <span className="post-cat static">{reading.category}</span> {reading.date} · {reading.read} de lectura
              </p>
              <h2 id="reader-title">{reading.title}</h2>
              <p className="reader-author">Por {reading.author}</p>
              {reading.body.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
              <div className="reader-cta">
                <p className="script">¿Te tocó el corazón?</p>
                <div>
                  <button
                    className="btn btn-primary"
                    onClick={() => {
                      setReading(null)
                      setTimeout(() => scrollToTarget('#ayudar'), 60)
                    }}
                  >
                    <Heart size={16} fill="currentColor" /> Quiero ayudar
                  </button>
                  <button className="btn btn-outline" onClick={() => shareSite(`📖 "${reading.title}" — Tupananchiskama`)}>
                    <Share2 size={16} /> Compartir
                  </button>
                </div>
              </div>
            </div>
          </article>
        </div>
      )}
    </section>
  )
}
