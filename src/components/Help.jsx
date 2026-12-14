import { useEffect, useRef, useState } from 'react'
import { BedDouble, BookOpen, Coffee, Copy, Gift, Heart, Link2, MapPin, Package, Share2, Smartphone, Users } from 'lucide-react'
import { gsap, prefersReducedMotion, scrollToTarget } from '../lib/motion'
import { copyText, shareSite, whatsappLink } from '../lib/hooks'
import { contact, dropPoints, impactUnits, yape } from '../data/site'
import { InstagramIcon, WhatsappIcon } from './Icons'

const icons = { Coffee, Gift, BookOpen, BedDouble }
const presets = [10, 20, 50, 100, 200]

function Calculator() {
  const [amount, setAmount] = useState(50)
  const pct = ((amount - 5) / (500 - 5)) * 100
  return (
    <div className="calc">
      <div className="calc-head">
        <p>
          Con <b>S/ {amount}</b> puedes regalar…
        </p>
        <div className="calc-presets">
          {presets.map((p) => (
            <button key={p} className={p === amount ? 'is-active' : ''} onClick={() => setAmount(p)}>
              S/ {p}
            </button>
          ))}
        </div>
      </div>
      <input
        type="range"
        min="5"
        max="500"
        step="5"
        value={amount}
        onChange={(e) => setAmount(Number(e.target.value))}
        style={{ '--p': `${pct}%` }}
        aria-label="Monto a donar en soles"
      />
      <ul className="calc-results">
        {impactUnits.map((u) => {
          const n = Math.floor(amount / u.cost)
          const Icon = icons[u.icon]
          return (
            <li key={u.singular} className={n === 0 ? 'is-zero' : ''}>
              <Icon size={20} />
              <b key={n}>{n}</b>
              <span>{n === 1 ? u.singular : u.plural}</span>
            </li>
          )
        })}
      </ul>
      <p className="calc-note">* Montos referenciales. Cada aporte, por pequeño que sea, suma.</p>
    </div>
  )
}

export default function Help() {
  const root = useRef(null)

  useEffect(() => {
    if (prefersReducedMotion()) return
    const ctx = gsap.context(() => {
      gsap.from('.yape-card', {
        y: 80,
        opacity: 0,
        duration: 1.2,
        ease: 'expo.out',
        scrollTrigger: { trigger: '.yape-card', start: 'top 85%' },
      })
      gsap.from('.qr-frame', {
        rotate: -8,
        scale: 0.85,
        duration: 1.4,
        ease: 'elastic.out(1, 0.6)',
        scrollTrigger: { trigger: '.yape-card', start: 'top 75%' },
      })
      // Tarjetas apiladas: las de atrás se encogen y oscurecen (solo transform + opacity = fluido)
      const cards = gsap.utils.toArray('.way-card')
      cards.forEach((card, i) => {
        if (i === cards.length - 1) return
        const st = { trigger: cards[i + 1], start: 'top bottom', end: 'top 25%', scrub: true }
        gsap.fromTo(card, { scale: 1 }, { scale: 0.94 + i * 0.012, ease: 'none', force3D: true, scrollTrigger: st })
        gsap.fromTo(card.querySelector('.way-dim'), { opacity: 0 }, { opacity: 1, ease: 'none', scrollTrigger: st })
      })
    }, root)
    return () => ctx.revert()
  }, [])

  const shareMsg =
    '💛 Conoce a Tupananchiskama, un voluntariado arequipeño que lleva abrigo, alimento y alegría a los pueblitos de Arequipa. Este 20 de diciembre van a Mosopuquio. ¡Súmate o dona!'

  return (
    <section className="help section" id="ayudar" ref={root} aria-labelledby="help-title">
      <div className="container">
        <div className="section-head center">
          <p className="eyebrow">
            <span className="num">07</span> Tu ayuda cambia historias
          </p>
          <h2 id="help-title" className="h2">
            Un pequeño gesto tuyo puede ser <em>lo más bonito</em> de su Navidad
          </h2>
          <p className="lead">
            No necesitas hacer grandes cosas. Con un Yape, una caja de juguetes o compartiendo esta página, ya estás
            transformando una realidad.
          </p>
        </div>

        <div className="yape-card" id="yape">
          <div className="yape-qr">
            <div className="qr-frame">
              <img src={yape.qr} alt="Código QR de Yape para donar a Tupananchiskama" width="300" height="300" loading="lazy" />
              <span className="qr-scan" aria-hidden="true" />
            </div>
            <p>
              <Smartphone size={15} /> Abre Yape y escanea
            </p>
          </div>
          <div className="yape-info">
            <span className="yape-tag">Dona por Yape · Plin</span>
            <p className="yape-label">Yapea al número</p>
            <button
              className="yape-number"
              onClick={() => copyText(yape.number.replace(/\s/g, ''), 'Número copiado. ¡Gracias por tu corazón!')}
              data-cursor="Copiar"
            >
              {yape.number}
              <Copy size={20} />
            </button>
            <p className="yape-holder">
              A nombre de <b>{yape.holder}</b>
            </p>
            <ol className="yape-steps">
              <li>Escanea el QR o copia el número.</li>
              <li>
                En el mensaje escribe <b>“Mosopuquio”</b> o tu nombre.
              </li>
              <li>
                Envíanos tu captura por{' '}
                <a href={whatsappLink(contact.whatsapp, '¡Hola! Acabo de donar para la misión de Mosopuquio 💛')} target="_blank" rel="noreferrer">
                  WhatsApp
                </a>{' '}
                para agradecerte y sumarte al muro de corazones.
              </li>
            </ol>
            <Calculator />
          </div>
        </div>

        <h3 className="ways-title">Otras formas de ayudar</h3>
        <div className="ways">
          <article className="way-card way-1">
            <div className="way-num">01</div>
            <div className="way-body">
              <Package size={34} />
              <h4>Dona víveres, juguetes o abrigo</h4>
              <p>
                Panetones, leche, chocolate, juguetes nuevos, frazadas y ropa abrigadora en buen estado. Te ayudamos a
                coordinar la entrega.
              </p>
              <ul className="drop-points">
                {dropPoints.map((d) => (
                  <li key={d.name}>
                    <MapPin size={15} /> <b>{d.name}</b> <span>{d.detail}</span>
                  </li>
                ))}
              </ul>
              <a
                className="btn btn-dark"
                href={whatsappLink(contact.whatsapp, '¡Hola! Quiero donar víveres/juguetes para la misión de Mosopuquio. ¿Dónde los puedo dejar?')}
                target="_blank"
                rel="noreferrer"
              >
                <WhatsappIcon size={18} /> Coordinar donación
              </a>
            </div>
            <span className="way-dim" aria-hidden="true" />
            <img src="/img/voluntarios-cajas.webp" alt="" loading="lazy" />
          </article>

          <article className="way-card way-2">
            <div className="way-num">02</div>
            <div className="way-body">
              <Users size={34} />
              <h4>Sé voluntario en una misión</h4>
              <p>
                Juega, cuenta cuentos, carga cajas, sirve chocolate o toma fotos. Hay un lugar para ti, tengas la
                experiencia que tengas.
              </p>
              <button className="btn btn-dark" onClick={() => scrollToTarget('#voluntario')}>
                <Heart size={16} /> Inscribirme
              </button>
            </div>
            <span className="way-dim" aria-hidden="true" />
            <img src="/img/grupo-alegre.webp" alt="" loading="lazy" />
          </article>

          <article className="way-card way-3">
            <div className="way-num">03</div>
            <div className="way-body">
              <Share2 size={34} />
              <h4>Comparte nuestra causa</h4>
              <p>
                Compartir también es ayudar. Cada persona que nos conoce puede ser el próximo voluntario o donante que
                hace posible una sonrisa.
              </p>
              <div className="share-row">
                <a className="btn btn-dark" href={`https://wa.me/?text=${encodeURIComponent(shareMsg + ' ' + window.location.origin)}`} target="_blank" rel="noreferrer">
                  <WhatsappIcon size={18} /> WhatsApp
                </a>
                <a className="btn btn-outline" href={contact.instagram} target="_blank" rel="noreferrer">
                  <InstagramIcon size={18} /> Seguir
                </a>
                <button className="btn btn-outline" onClick={() => shareSite(shareMsg)}>
                  <Link2 size={18} /> Copiar enlace
                </button>
              </div>
            </div>
            <span className="way-dim" aria-hidden="true" />
            <img src="/img/manos-unidas.webp" alt="" loading="lazy" />
          </article>

          <article className="way-card way-4">
            <div className="way-num">04</div>
            <div className="way-body">
              <Gift size={34} />
              <h4>Apadrina una chocolatada</h4>
              <p>
                Empresas, colegios, promociones o grupos de amigos: apadrinen una misión completa o una parte de ella y
                los llevamos con ustedes.
              </p>
              <a
                className="btn btn-dark"
                href={whatsappLink(contact.whatsapp, '¡Hola! Somos un grupo/empresa y queremos apadrinar una misión de Tupananchiskama.')}
                target="_blank"
                rel="noreferrer"
              >
                <WhatsappIcon size={18} /> Quiero apadrinar
              </a>
            </div>
            <span className="way-dim" aria-hidden="true" />
            <img src="/img/ninos.webp" alt="" loading="lazy" />
          </article>
        </div>
      </div>
    </section>
  )
}
