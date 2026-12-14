import { useEffect, useRef, useState } from 'react'
import { Heart, Menu, X } from 'lucide-react'
import { gsap, lockScroll, scrollToTarget } from '../lib/motion'
import { contact } from '../data/site'
import { InstagramIcon, WhatsappIcon } from './Icons'
import emblem from '../assets/emblem.webp'

const links = [
  ['#nosotros', 'Nosotros'],
  ['#misiones', 'Misiones'],
  ['#mapa', 'Mapa'],
  ['#mosopuquio', 'Próxima misión'],
  ['#historias', 'Historias'],
  ['#preguntas', 'Preguntas'],
]

export default function Nav() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const bar = useRef(null)
  const menu = useRef(null)

  useEffect(() => {
    let last = window.scrollY
    const onScroll = () => {
      const y = window.scrollY
      setScrolled(y > 40)
      setHidden(y > 500 && y > last + 2)
      if (y < last - 2) setHidden(false)
      last = y
      const max = document.documentElement.scrollHeight - window.innerHeight
      if (bar.current) bar.current.style.transform = `scaleX(${max > 0 ? y / max : 0})`
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    lockScroll(open)
    if (open && menu.current) {
      gsap.fromTo(
        menu.current.querySelectorAll('.mm-anim'),
        { yPercent: 120, opacity: 0 },
        { yPercent: 0, opacity: 1, stagger: 0.05, duration: 0.7, ease: 'power3.out', delay: 0.15 },
      )
    }
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const go = (id) => {
    if (!open) return scrollToTarget(id)
    setOpen(false)
    // espera a que se libere el scroll del menú
    setTimeout(() => scrollToTarget(id), 80)
  }

  return (
    <>
      <header className={`nav ${scrolled ? 'is-scrolled' : ''} ${hidden && !open ? 'is-hidden' : ''} ${open ? 'is-open' : ''}`}>
        <button className="brand" onClick={() => go('#inicio')} aria-label="Tupananchiskama, ir al inicio">
          <img src={emblem} alt="" width="44" height="44" />
          <span className="brand-text">
            <b>Tupananchiskama</b>
            <small>Corazones en Acción</small>
          </span>
        </button>

        <nav className="nav-links" aria-label="Secciones">
          {links.map(([id, label]) => (
            <button key={id} onClick={() => go(id)}>
              {label}
            </button>
          ))}
        </nav>

        <div className="nav-actions">
          <a className="icon-btn hide-sm" href={contact.instagram} target="_blank" rel="noreferrer" aria-label="Instagram">
            <InstagramIcon size={19} />
          </a>
          <button className="btn btn-primary btn-sm" onClick={() => go('#ayudar')}>
            <Heart size={15} fill="currentColor" /> <span>Donar</span>
          </button>
          <button
            className="icon-btn menu-toggle"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={open}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
        <span className="nav-progress" ref={bar} aria-hidden="true" />
      </header>

      <div className={`mobile-menu ${open ? 'is-open' : ''}`} ref={menu} aria-hidden={!open}>
        <div className="mm-links">
          {links.map(([id, label], i) => (
            <div className="mm-line" key={id}>
              <button className="mm-anim" onClick={() => go(id)} tabIndex={open ? 0 : -1}>
                <small>0{i + 1}</small> {label}
              </button>
            </div>
          ))}
        </div>
        <div className="mm-foot">
          <div className="mm-line">
            <button className="btn btn-primary mm-anim" onClick={() => go('#ayudar')} tabIndex={open ? 0 : -1}>
              <Heart size={16} fill="currentColor" /> Quiero ayudar
            </button>
          </div>
          <div className="mm-line mm-social">
            <a className="mm-anim" href={contact.instagram} target="_blank" rel="noreferrer" tabIndex={open ? 0 : -1}>
              <InstagramIcon size={18} /> Instagram
            </a>
            <a className="mm-anim" href={`https://wa.me/${contact.whatsapp}`} target="_blank" rel="noreferrer" tabIndex={open ? 0 : -1}>
              <WhatsappIcon size={18} /> WhatsApp
            </a>
          </div>
          <p className="mm-quote mm-anim">“Hasta volvernos a encontrar”</p>
        </div>
      </div>
    </>
  )
}
