import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { navSections, profile } from '../data/portfolio'
import { scrollToId } from '../lib/useLenis'
import { EASE } from '../lib/motion'

// Minimal persistent chrome: a top wordmark + status, and a right-hand section
// index that tracks the active section and scrolls to it on click.
export default function Nav({ visible }) {
  const [active, setActive] = useState('initialize')

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id)
        })
      },
      { rootMargin: '-45% 0px -45% 0px', threshold: 0 }
    )
    navSections.forEach((s) => {
      const el = document.getElementById(s.id)
      if (el) obs.observe(el)
    })
    return () => obs.disconnect()
  }, [])

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: visible ? 1 : 0 }}
      transition={{ duration: 1.4, ease: EASE, delay: 0.3 }}
    >
      {/* Top bar */}
      <div className="pointer-events-none fixed inset-x-0 top-0 z-50">
        <div className="absolute inset-0 h-24 bg-gradient-to-b from-space/85 to-transparent" />
        <div className="relative mx-auto flex max-w-[1440px] items-center justify-between px-6 py-5 sm:px-10">
          <button
            onClick={() => scrollToId('initialize')}
            className="pointer-events-auto font-mono text-[11px] uppercase tracking-wide2 text-silver transition-colors duration-500 hover:text-ice"
          >
            RU<span className="text-silver-faint"> · archive</span>
          </button>
          <button
            onClick={() => scrollToId('signal')}
            className="pointer-events-auto flex items-center gap-2.5"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-teal animate-beacon" />
            <span className="font-mono text-[10px] uppercase tracking-wide2 text-silver-dim transition-colors duration-500 hover:text-silver">
              {profile.status}
            </span>
          </button>
        </div>
      </div>

      {/* Right section index */}
      <nav className="fixed right-6 top-1/2 z-50 hidden -translate-y-1/2 lg:block">
        <ul className="flex flex-col items-end gap-4">
          {navSections.map((s) => {
            const on = active === s.id
            return (
              <li key={s.id}>
                <button
                  onClick={() => scrollToId(s.id)}
                  className="group flex items-center justify-end gap-3"
                  aria-label={s.label}
                >
                  <span
                    className={`font-mono text-[10px] uppercase tracking-wide2 transition-all duration-500 ease-cinematic ${
                      on
                        ? 'text-ice opacity-100'
                        : 'text-silver-faint opacity-0 group-hover:opacity-100'
                    }`}
                  >
                    {s.label}
                  </span>
                  <span
                    className={`h-px transition-all duration-700 ease-cinematic ${
                      on ? 'w-8 bg-teal' : 'w-4 bg-white/20 group-hover:bg-white/40'
                    }`}
                  />
                </button>
              </li>
            )
          })}
        </ul>
      </nav>
    </motion.div>
  )
}
