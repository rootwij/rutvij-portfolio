import { useEffect } from 'react'
import Lenis from 'lenis'
import { scrollStore } from './scrollStore'

// Initializes Lenis smooth-scroll once and feeds normalized progress into the
// render-free scrollStore so the WebGL camera can follow the scroll. Honors
// prefers-reduced-motion by leaving native scrolling untouched.
export default function useLenis() {
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const setProgress = () => {
      const limit = document.documentElement.scrollHeight - window.innerHeight
      scrollStore.progress = limit > 0 ? window.scrollY / limit : 0
    }

    if (reduce) {
      window.addEventListener('scroll', setProgress, { passive: true })
      setProgress()
      return () => window.removeEventListener('scroll', setProgress)
    }

    const lenis = new Lenis({
      duration: 1.25,
      // expo-out: long glide, soft settle, zero bounce
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      lerp: 0.085,
      smoothWheel: true,
      wheelMultiplier: 0.9,
      touchMultiplier: 1.2,
    })
    scrollStore.lenis = lenis

    lenis.on('scroll', ({ scroll, limit, velocity }) => {
      scrollStore.progress = limit > 0 ? scroll / limit : 0
      scrollStore.velocity = velocity
    })

    let raf = 0
    const loop = (time) => {
      lenis.raf(time)
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)

    return () => {
      cancelAnimationFrame(raf)
      lenis.destroy()
      scrollStore.lenis = null
    }
  }, [])
}

// Programmatic, eased scroll used by the section index nav.
export function scrollToId(id) {
  const el = document.getElementById(id)
  if (!el) return
  if (scrollStore.lenis) {
    scrollStore.lenis.scrollTo(el, { offset: 0, duration: 1.6 })
  } else {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
}
