import { useEffect, useState } from 'react'

export function getTimeLeft(target) {
  const diff = Math.max(0, new Date(target).getTime() - Date.now())
  return {
    done: diff === 0,
    days: Math.floor(diff / 86400000),
    hours: Math.floor((diff / 3600000) % 24),
    minutes: Math.floor((diff / 60000) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  }
}

export function useCountdown(target) {
  const [left, setLeft] = useState(() => getTimeLeft(target))
  useEffect(() => {
    const id = setInterval(() => setLeft(getTimeLeft(target)), 1000)
    return () => clearInterval(id)
  }, [target])
  return left
}

/* ---- Toast global mínimo ---- */
const listeners = new Set()
export function toast(message) {
  listeners.forEach((fn) => fn(message))
}
export function useToastListener() {
  const [msg, setMsg] = useState(null)
  useEffect(() => {
    let timer
    const fn = (m) => {
      setMsg({ text: m, id: Date.now() })
      clearTimeout(timer)
      timer = setTimeout(() => setMsg(null), 2600)
    }
    listeners.add(fn)
    return () => {
      listeners.delete(fn)
      clearTimeout(timer)
    }
  }, [])
  return msg
}

export async function copyText(text, okMessage = '¡Copiado!') {
  try {
    await navigator.clipboard.writeText(text)
  } catch {
    const ta = document.createElement('textarea')
    ta.value = text
    ta.style.position = 'fixed'
    ta.style.opacity = '0'
    document.body.appendChild(ta)
    ta.select()
    document.execCommand('copy')
    ta.remove()
  }
  toast(okMessage)
}

export function whatsappLink(number, text) {
  return `https://wa.me/${number}?text=${encodeURIComponent(text)}`
}

export async function shareSite(text) {
  const data = { title: 'Tupananchiskama · Corazones en Acción', text, url: window.location.origin }
  if (navigator.share) {
    try {
      await navigator.share(data)
      return
    } catch {
      /* cancelado */
    }
  }
  copyText(`${text} ${data.url}`, 'Enlace copiado, ¡compártelo!')
}
