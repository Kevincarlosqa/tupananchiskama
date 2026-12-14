import { useState } from 'react'
import { Plus } from 'lucide-react'
import { contact, faqs } from '../data/site'
import { WhatsappIcon } from './Icons'

export default function Faq() {
  const [open, setOpen] = useState(0)
  return (
    <section className="faq section" id="preguntas" aria-labelledby="faq-title">
      <div className="container faq-grid">
        <div className="faq-side">
          <p className="eyebrow">
            <span className="num">13</span> Transparencia y dudas
          </p>
          <h2 id="faq-title" className="h2">
            Preguntas <em>frecuentes</em>
          </h2>
          <p>Si tienes otra duda, escríbenos. Respondemos todos los mensajes con mucho cariño.</p>
          <a className="btn btn-dark" href={`https://wa.me/${contact.whatsapp}`} target="_blank" rel="noreferrer">
            <WhatsappIcon size={18} /> Escríbenos
          </a>
          <div className="transparency">
            <p className="tr-title">¿A dónde va tu donación?</p>
            <div className="tr-bar" role="img" aria-label="80% ayuda directa, 15% transporte, 5% materiales">
              <span style={{ flex: 80 }}>80%</span>
              <span style={{ flex: 15 }}>15%</span>
              <span style={{ flex: 5 }} />
            </div>
            <ul className="tr-legend">
              <li>
                <i className="c1" /> Ayuda directa: víveres, abrigo, juguetes
              </li>
              <li>
                <i className="c2" /> Transporte a las comunidades
              </li>
              <li>
                <i className="c3" /> Materiales para actividades
              </li>
            </ul>
            <p className="tr-note">Nadie en el equipo recibe sueldo. Publicamos cuentas después de cada misión.</p>
          </div>
        </div>
        <div className="faq-list">
          {faqs.map((f, i) => (
            <div className={`faq-item ${open === i ? 'is-open' : ''}`} key={f.q}>
              <button className="faq-q" onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i} id={`faq-q-${i}`}>
                <span>{f.q}</span>
                <Plus size={20} />
              </button>
              <div className="faq-a" role="region" aria-labelledby={`faq-q-${i}`}>
                <div>
                  <p>{f.a}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
