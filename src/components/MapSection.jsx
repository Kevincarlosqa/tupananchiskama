import { useEffect, useRef, useState } from 'react'
import { Heart, MapPin, Navigation } from 'lucide-react'
import { gsap, prefersReducedMotion } from '../lib/motion'
import { missions, nextMission } from '../data/site'

const BASE = { name: 'Arequipa', coords: [-16.3989, -71.535] }
// Ligeramente desplazado para no tapar el pin de la primera misión en Mosopuquio
const NEXT_COORDS = [-16.4452, -71.3492]

export default function MapSection() {
  const root = useRef(null)
  const mapEl = useRef(null)
  const mapRef = useRef(null)
  const markers = useRef({})
  const [active, setActive] = useState(null)
  const [loaded, setLoaded] = useState(false)

  // Carga Leaflet solo cuando la sección se acerca (más liviano)
  useEffect(() => {
    let cancelled = false
    const io = new IntersectionObserver(
      async ([entry]) => {
        if (!entry.isIntersecting) return
        io.disconnect()
        const [{ default: L }] = await Promise.all([import('leaflet'), import('leaflet/dist/leaflet.css')])
        if (cancelled || !mapEl.current || mapRef.current) return
        const touch = window.matchMedia('(pointer: coarse)').matches
        const map = L.map(mapEl.current, {
          scrollWheelZoom: false,
          dragging: !touch,
          tap: false,
          zoomControl: true,
          attributionControl: true,
        })
        mapRef.current = map
        L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
          attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
          maxZoom: 18,
        }).addTo(map)

        const icon = (html, cls) =>
          L.divIcon({ html, className: `map-pin ${cls}`, iconSize: [40, 40], iconAnchor: [20, 40], popupAnchor: [0, -38] })

        // Base
        markers.current.base = L.marker(BASE.coords, { icon: icon('<span><em>★</em></span>', 'pin-base') })
          .addTo(map)
          .bindPopup('<div class="pop"><b>Arequipa</b><p>La Ciudad Blanca: nuestro punto de partida.</p></div>')

        const bounds = [BASE.coords]
        missions.forEach((m, i) => {
          L.polyline([BASE.coords, m.coords], { className: 'route-line', weight: 2.5, dashArray: '6 8' }).addTo(map)
          markers.current[m.id] = L.marker(m.coords, { icon: icon(`<span><em>${i + 1}</em></span>`, 'pin-done') })
            .addTo(map)
            .bindPopup(
              `<div class="pop"><img src="${m.image}" alt="" /><small>${m.date}</small><b>${m.place}</b><p>${m.title}</p></div>`,
            )
          bounds.push(m.coords)
        })

        markers.current.next = L.marker(NEXT_COORDS, {
          icon: icon('<i class="pulse"></i><span><em>♥</em></span>', 'pin-next'),
          zIndexOffset: 1000,
        })
          .addTo(map)
          .bindPopup(
            `<div class="pop"><small>20 dic · Próxima misión</small><b>${nextMission.place}</b><p>${nextMission.title}</p></div>`,
          )

        map.fitBounds(bounds, { padding: [40, 40] })
        setLoaded(true)
      },
      { rootMargin: '600px' },
    )
    if (root.current) io.observe(root.current)
    return () => {
      cancelled = true
      io.disconnect()
      mapRef.current?.remove()
      mapRef.current = null
    }
  }, [])

  useEffect(() => {
    if (prefersReducedMotion()) return
    const ctx = gsap.context(() => {
      gsap.from('.map-list li', {
        x: -40,
        opacity: 0,
        stagger: 0.07,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.map-list', start: 'top 85%' },
      })
      gsap.from('.map-frame', {
        clipPath: 'inset(10% 10% 10% 10% round 32px)',
        duration: 1.5,
        ease: 'expo.out',
        scrollTrigger: { trigger: '.map-frame', start: 'top 85%' },
      })
    }, root)
    return () => ctx.revert()
  }, [])

  const focus = (key, coords, zoom = 12) => {
    setActive(key)
    const map = mapRef.current
    if (!map) return
    map.flyTo(coords, zoom, { duration: 1.4 })
    setTimeout(() => markers.current[key]?.openPopup(), 1400)
  }

  return (
    <section className="map-section section" id="mapa" ref={root} aria-labelledby="map-title">
      <div className="container map-grid">
        <div className="map-copy">
          <p className="eyebrow">
            <span className="num">05</span> Nuestras huellas
          </p>
          <h2 id="map-title" className="h2">
            El mapa de nuestro <em>corazón</em>
          </h2>
          <p>
            Desde la Ciudad Blanca salimos hacia la campiña, la sierra y el Colca. Toca un lugar para viajar hasta allí.
          </p>
          <ul className="map-list">
            <li>
              <button className={active === 'next' ? 'is-active' : ''} onClick={() => focus('next', NEXT_COORDS, 13)}>
                <span className="ml-pin next">
                  <Heart size={14} fill="currentColor" />
                </span>
                <span>
                  <b>{nextMission.place}</b>
                  <small>Próxima misión · 20 dic</small>
                </span>
              </button>
            </li>
            {missions.map((m, i) => (
              <li key={m.id}>
                <button className={active === m.id ? 'is-active' : ''} onClick={() => focus(m.id, m.coords)}>
                  <span className="ml-pin">{i + 1}</span>
                  <span>
                    <b>{m.place}</b>
                    <small>
                      {m.district} · {m.date}
                    </small>
                  </span>
                </button>
              </li>
            ))}
            <li>
              <button className={active === 'base' ? 'is-active' : ''} onClick={() => focus('base', BASE.coords, 11)}>
                <span className="ml-pin base">
                  <Navigation size={13} />
                </span>
                <span>
                  <b>Arequipa</b>
                  <small>Punto de partida</small>
                </span>
              </button>
            </li>
          </ul>
        </div>
        <div className="map-frame">
          <div className="map" ref={mapEl} role="region" aria-label="Mapa de misiones en Arequipa" />
          {!loaded && (
            <div className="map-loading">
              <MapPin /> Cargando mapa…
            </div>
          )}
          <div className="map-legend">
            <span>
              <i className="lg-done" /> Misión realizada
            </span>
            <span>
              <i className="lg-next" /> Próxima misión
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
