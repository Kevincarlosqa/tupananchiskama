import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'

gsap.registerPlugin(ScrollTrigger)

// En móviles la barra del navegador cambia el alto de la ventana al hacer scroll:
// ignoramos esos "resize" para que las secciones fijadas no salten.
ScrollTrigger.config({ ignoreMobileResize: true })

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

export const isTouch = () => typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches

let lenis = null
let touchNormalized = false
// allowNestedScroll: deja scrollear el lector del blog, el menú, etc.
const NORMALIZE = { allowNestedScroll: true, type: 'touch' }

/**
 * Scroll suave:
 * - Escritorio (mouse/trackpad): Lenis sincronizado con el ticker de GSAP.
 * - Táctil: scroll nativo (ya es suave) + normalizeScroll de GSAP, que evita
 *   los saltos y el "se queda" de las secciones fijadas con el scroll inercial.
 */
export function initSmoothScroll() {
  if (prefersReducedMotion()) return () => {}
  if (isTouch()) {
    touchNormalized = true
    if (!document.documentElement.classList.contains('is-locked')) ScrollTrigger.normalizeScroll(NORMALIZE)
    return () => {
      touchNormalized = false
      ScrollTrigger.normalizeScroll(false)
    }
  }
  if (lenis) return () => {}
  lenis = new Lenis({ lerp: 0.14, wheelMultiplier: 1, smoothWheel: true })
  lenis.on('scroll', ScrollTrigger.update)
  const tick = (time) => lenis?.raf(time * 1000)
  gsap.ticker.add(tick)
  gsap.ticker.lagSmoothing(0)
  return () => {
    gsap.ticker.remove(tick)
    lenis?.destroy()
    lenis = null
  }
}

const NAV_OFFSET = -72

/** Desplaza suavemente hasta un selector (#id) o un número. */
export function scrollToTarget(target, opts = {}) {
  const el = typeof target === 'string' ? document.querySelector(target) : target
  if (el == null) return
  if (lenis) {
    lenis.scrollTo(el, { offset: NAV_OFFSET, duration: 1.4, force: true, ...opts })
  } else if (typeof el === 'number') {
    window.scrollTo({ top: el, behavior: 'smooth' })
  } else {
    const top = el.getBoundingClientRect().top + window.scrollY + (opts.offset ?? NAV_OFFSET)
    window.scrollTo({ top, behavior: prefersReducedMotion() ? 'auto' : 'smooth' })
  }
}

/** Bloquea / libera el scroll (modales, menú móvil). */
export function lockScroll(locked) {
  document.documentElement.classList.toggle('is-locked', locked)
  if (lenis) {
    if (locked) lenis.stop()
    else lenis.start()
  }
  // con el scroll normalizado la página se movería aunque esté bloqueada
  if (touchNormalized) ScrollTrigger.normalizeScroll(locked ? false : NORMALIZE)
}

export { gsap, ScrollTrigger }
