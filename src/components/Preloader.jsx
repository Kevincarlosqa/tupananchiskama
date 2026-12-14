import { useEffect, useRef, useState } from 'react'
import { gsap, lockScroll, prefersReducedMotion } from '../lib/motion'
import emblem from '../assets/emblem.webp'

export default function Preloader({ onDone }) {
  const root = useRef(null)
  const count = useRef(null)
  const [gone, setGone] = useState(false)
  const done = useRef(onDone)
  useEffect(() => {
    done.current = onDone
  }, [onDone])

  useEffect(() => {
    lockScroll(true)
    window.scrollTo(0, 0)
    const reduce = prefersReducedMotion()
    const counter = { v: 0 }
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          lockScroll(false)
          setGone(true)
        },
      })
      tl.from('.pre-emblem', { scale: 0.6, opacity: 0, rotate: -20, duration: reduce ? 0.01 : 0.9, ease: 'back.out(1.6)' })
        .from('.pre-word span', { yPercent: 110, stagger: 0.035, duration: 0.6, ease: 'power3.out' }, '-=0.5')
        .to(
          counter,
          {
            v: 100,
            duration: reduce ? 0.2 : 1.4,
            ease: 'power2.inOut',
            onUpdate: () => {
              if (count.current) count.current.textContent = Math.round(counter.v)
            },
          },
          '<',
        )
        .to('.pre-inner', { y: -40, opacity: 0, duration: 0.5, ease: 'power2.in' }, '+=0.15')
        .add(() => done.current?.())
        .to(root.current, { clipPath: 'inset(0 0 100% 0)', duration: reduce ? 0.2 : 1, ease: 'expo.inOut' }, '-=0.1')
    }, root)
    return () => {
      ctx.revert()
      lockScroll(false)
    }
  }, [])

  if (gone) return null
  const word = 'TUPANANCHISKAMA'
  return (
    <div className="preloader" ref={root} aria-hidden="true">
      <div className="pre-inner">
        <div className="pre-emblem">
          <svg className="pre-ring" viewBox="0 0 200 200">
            <defs>
              <path id="pre-circle" d="M100,100 m-82,0 a82,82 0 1,1 164,0 a82,82 0 1,1 -164,0" />
            </defs>
            <text>
              <textPath href="#pre-circle">
                CORAZONES EN ACCIÓN · HASTA VOLVERNOS A ENCONTRAR ·
              </textPath>
            </text>
          </svg>
          <img src={emblem} alt="" />
        </div>
        <p className="pre-word">
          {word.split('').map((c, i) => (
            <span key={i}>{c}</span>
          ))}
        </p>
        <p className="pre-count">
          <span ref={count}>0</span>%
        </p>
      </div>
    </div>
  )
}
