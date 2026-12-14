import { ArrowUp, Heart, Mail, MapPin } from 'lucide-react'
import { scrollToTarget } from '../lib/motion'
import { contact, photoCredits } from '../data/site'
import { InstagramIcon, WhatsappIcon } from './Icons'
import logoClean from '../assets/logo-clean.webp'

const YEAR = new Date().getFullYear()

const links = [
  ['#nosotros', 'Nuestra historia'],
  ['#misiones', 'Misiones'],
  ['#mapa', 'Mapa'],
  ['#mosopuquio', 'Próxima misión'],
  ['#historias', 'Blog'],
  ['#preguntas', 'Preguntas'],
]

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="ft-top">
          <div className="ft-brand">
            <div className="ft-logo">
              <img src={logoClean} alt="Tupananchiskama – Corazones en Acción" loading="lazy" />
            </div>
            <p>
              Voluntariado arequipeño fundado por Valeria Huerta Fernández. Hoy nos encontramos para ayudar, mañana
              para transformar.
            </p>
          </div>
          <div className="ft-col">
            <p className="ft-title">Explora</p>
            {links.map(([id, l]) => (
              <button key={id} onClick={() => scrollToTarget(id)}>
                {l}
              </button>
            ))}
          </div>
          <div className="ft-col">
            <p className="ft-title">Ayuda</p>
            <button onClick={() => scrollToTarget('#yape')}>Donar por Yape</button>
            <button onClick={() => scrollToTarget('#voluntario')}>Ser voluntario</button>
            <button onClick={() => scrollToTarget('#ayudar')}>Donar víveres</button>
            <button onClick={() => scrollToTarget('#ayudar')}>Apadrinar una misión</button>
          </div>
          <div className="ft-col">
            <p className="ft-title">Conectemos</p>
            <a href={contact.instagram} target="_blank" rel="noreferrer">
              <InstagramIcon size={17} /> {contact.instagramUser}
            </a>
            <a href={`https://wa.me/${contact.whatsapp}`} target="_blank" rel="noreferrer">
              <WhatsappIcon size={17} /> {contact.whatsappDisplay}
            </a>
            <a href={`mailto:${contact.email}`}>
              <Mail size={17} /> {contact.email}
            </a>
            <span>
              <MapPin size={17} /> {contact.city}
            </span>
          </div>
        </div>

        <p className="ft-giant" aria-hidden="true">
          Corazones en Acción
        </p>

        <div className="ft-bottom">
          <span>© {YEAR} Tupananchiskama · Corazones en Acción</span>
          <span>
            Hecho con <Heart size={13} fill="currentColor" /> en Arequipa, la Ciudad Blanca
          </span>
          <button className="ft-up" onClick={() => scrollToTarget(0, { offset: 0 })} aria-label="Volver arriba">
            <ArrowUp size={18} />
          </button>
        </div>
        <details className="ft-credits">
          <summary>Créditos de fotografías</summary>
          <ul>
            {photoCredits.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </details>
      </div>
    </footer>
  )
}
