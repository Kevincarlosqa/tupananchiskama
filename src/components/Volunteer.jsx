import { useEffect, useRef, useState } from 'react'
import { Check, Send } from 'lucide-react'
import { gsap, prefersReducedMotion } from '../lib/motion'
import { whatsappLink } from '../lib/hooks'
import { contact, nextMission } from '../data/site'

const roles = ['Juegos y dinámicas', 'Cuentacuentos', 'Logística y carga', 'Cocina / chocolatada', 'Fotos y video', 'Salud / primeros auxilios', 'Música', 'Donar con movilidad']

export default function Volunteer() {
  const root = useRef(null)
  const [form, setForm] = useState({ name: '', age: '', district: '', phone: '', message: '', mission: true })
  const [picked, setPicked] = useState([])
  const [sent, setSent] = useState(false)

  useEffect(() => {
    if (prefersReducedMotion()) return
    const ctx = gsap.context(() => {
      gsap.from('.vol-copy > *', {
        y: 40,
        opacity: 0,
        stagger: 0.1,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.vol-copy', start: 'top 80%' },
      })
      gsap.from('.vol-form', {
        y: 80,
        rotate: 2,
        opacity: 0,
        duration: 1.3,
        ease: 'expo.out',
        scrollTrigger: { trigger: '.vol-form', start: 'top 85%' },
      })
    }, root)
    return () => ctx.revert()
  }, [])

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value }))
  const toggle = (r) => setPicked((p) => (p.includes(r) ? p.filter((x) => x !== r) : [...p, r]))

  const submit = (e) => {
    e.preventDefault()
    const lines = [
      '¡Hola Tupananchiskama! 💛 Quiero ser voluntario/a.',
      `• Nombre: ${form.name}`,
      form.age && `• Edad: ${form.age}`,
      form.district && `• Distrito: ${form.district}`,
      form.phone && `• Celular: ${form.phone}`,
      picked.length && `• Me gustaría ayudar en: ${picked.join(', ')}`,
      form.mission && `• ¡Quiero ir a la misión de ${nextMission.place} del 20 de diciembre!`,
      form.message && `• Mensaje: ${form.message}`,
    ].filter(Boolean)
    window.open(whatsappLink(contact.whatsapp, lines.join('\n')), '_blank', 'noopener')
    setSent(true)
  }

  return (
    <section className="volunteer section" id="voluntario" ref={root} aria-labelledby="vol-title">
      <div className="container vol-grid">
        <div className="vol-copy">
          <p className="eyebrow">
            <span className="num">08</span> Únete al equipo
          </p>
          <h2 id="vol-title" className="h2">
            Hay un lugar para ti en <em>esta aventura</em>
          </h2>
          <p className="lead">
            No necesitas experiencia: necesitas ganas. Llena tus datos y te escribimos por WhatsApp con todos los
            detalles de la próxima misión.
          </p>
          <ul className="checklist">
            <li>
              <Check size={18} /> Inducción antes de cada misión
            </li>
            <li>
              <Check size={18} /> Movilidad organizada desde Arequipa
            </li>
            <li>
              <Check size={18} /> Equipos con voluntarios con experiencia
            </li>
            <li>
              <Check size={18} /> Constancia de horas de voluntariado
            </li>
          </ul>
          <p className="script vol-script">¡Te esperamos!</p>
        </div>

        <form className="vol-form" onSubmit={submit}>
          {sent ? (
            <div className="vol-sent">
              <span className="vol-sent-icon">💛</span>
              <h3>¡Gracias por sumarte!</h3>
              <p>
                Se abrió WhatsApp con tu mensaje. Si no se abrió, escríbenos al{' '}
                <a href={`https://wa.me/${contact.whatsapp}`} target="_blank" rel="noreferrer">
                  {contact.whatsappDisplay}
                </a>
                .
              </p>
              <button type="button" className="btn btn-outline" onClick={() => setSent(false)}>
                Volver al formulario
              </button>
            </div>
          ) : (
            <>
              <div className="field-row">
                <label className="field">
                  <span>Nombre completo *</span>
                  <input required value={form.name} onChange={set('name')} placeholder="¿Cómo te llamas?" autoComplete="name" />
                </label>
                <label className="field small">
                  <span>Edad</span>
                  <input type="number" min="10" max="99" value={form.age} onChange={set('age')} placeholder="22" />
                </label>
              </div>
              <div className="field-row">
                <label className="field">
                  <span>Distrito</span>
                  <input value={form.district} onChange={set('district')} placeholder="Cayma, Cerro Colorado…" />
                </label>
                <label className="field">
                  <span>Celular</span>
                  <input type="tel" value={form.phone} onChange={set('phone')} placeholder="9xx xxx xxx" autoComplete="tel" />
                </label>
              </div>
              <fieldset className="field">
                <legend>¿Cómo te gustaría ayudar?</legend>
                <div className="chips">
                  {roles.map((r) => (
                    <button
                      type="button"
                      key={r}
                      className={`chip ${picked.includes(r) ? 'is-on' : ''}`}
                      aria-pressed={picked.includes(r)}
                      onClick={() => toggle(r)}
                    >
                      {picked.includes(r) && <Check size={14} />} {r}
                    </button>
                  ))}
                </div>
              </fieldset>
              <label className="field">
                <span>Cuéntanos algo de ti (opcional)</span>
                <textarea rows="3" value={form.message} onChange={set('message')} placeholder="¿Por qué quieres ser voluntario?" />
              </label>
              <label className="check">
                <input type="checkbox" checked={form.mission} onChange={set('mission')} />
                <span>Quiero ir a la misión de Mosopuquio del 20 de diciembre</span>
              </label>
              <button className="btn btn-primary btn-lg btn-block" type="submit">
                <Send size={18} /> Enviar por WhatsApp
              </button>
            </>
          )}
        </form>
      </div>
    </section>
  )
}
