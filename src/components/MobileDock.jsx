import { useEffect, useState } from 'react'
import { Heart, Users } from 'lucide-react'
import { scrollToTarget } from '../lib/motion'
import { contact } from '../data/site'
import { WhatsappIcon } from './Icons'

/** Barra fija en móviles + botón flotante de WhatsApp en escritorio. */
export default function MobileDock() {
  const [show, setShow] = useState(false)
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      const nearEnd = y + window.innerHeight > document.documentElement.scrollHeight - 300
      setShow(y > window.innerHeight * 0.8 && !nearEnd)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <div className={`dock ${show ? 'is-visible' : ''}`}>
        <button className="btn btn-primary" onClick={() => scrollToTarget('#yape')}>
          <Heart size={16} fill="currentColor" /> Donar
        </button>
        <button className="btn btn-light" onClick={() => scrollToTarget('#voluntario')}>
          <Users size={16} /> Voluntario
        </button>
        <a className="dock-wa" href={`https://wa.me/${contact.whatsapp}`} target="_blank" rel="noreferrer" aria-label="WhatsApp">
          <WhatsappIcon size={22} />
        </a>
      </div>
      <a
        className={`fab-wa ${show ? 'is-visible' : ''}`}
        href={`https://wa.me/${contact.whatsapp}`}
        target="_blank"
        rel="noreferrer"
        aria-label="Escríbenos por WhatsApp"
      >
        <WhatsappIcon size={26} />
      </a>
    </>
  )
}
