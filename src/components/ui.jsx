import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import Reveal from './Reveal'
import { fadeUpSmall, stagger } from '../lib/motion'

// Small mono kicker label, letter-spaced, used above every heading.
export function Eyebrow({ children, className = '' }) {
  return (
    <span
      className={`font-mono text-[11px] uppercase tracking-eyebrow text-silver-dim ${className}`}
    >
      {children}
    </span>
  )
}

// A faint horizontal rule that draws itself in when revealed.
export function Hairline({ className = '' }) {
  return (
    <motion.div
      className={`hairline ${className}`}
      initial={{ scaleX: 0, opacity: 0 }}
      whileInView={{ scaleX: 1, opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
    />
  )
}

// Stack / capability tag — hairline pill, quiet until hovered.
export function Tag({ children }) {
  return (
    <span className="rounded-full border border-white/10 px-3 py-1 font-mono text-[11px] text-silver-dim transition-colors duration-500 ease-cinematic hover:border-teal/40 hover:text-silver">
      {children}
    </span>
  )
}

// Mono metric: tiny label over a tabular value.
export function Stat({ label, value, tone = 'ice' }) {
  const toneCls =
    tone === 'teal' ? 'text-teal' : tone === 'gold' ? 'text-gold' : 'text-ice'
  return (
    <div className="rounded-lg border border-white/[0.06] bg-white/[0.015] px-3 py-2.5">
      <div className="font-mono text-[10px] uppercase tracking-wide2 text-silver-faint">
        {label}
      </div>
      <div className={`mt-1 font-mono text-lg tabular-nums ${toneCls}`}>{value}</div>
    </div>
  )
}

// Editorial section heading: mono index + label, then a large serif title.
export function SectionHeading({ index, label, title, intro, className = '' }) {
  return (
    <div className={className}>
      <Reveal as="div" variants={fadeUpSmall} className="flex items-center gap-4">
        <Eyebrow>{index}</Eyebrow>
        <span className="h-px w-10 bg-white/15" />
        <Eyebrow>{label}</Eyebrow>
      </Reveal>
      <Reveal
        as="h2"
        delay={0.08}
        className="font-display mt-6 max-w-3xl text-balance text-4xl font-light leading-[1.05] tracking-tight text-ice sm:text-5xl lg:text-6xl"
      >
        {title}
      </Reveal>
      {intro && (
        <Reveal
          as="p"
          delay={0.16}
          className="mt-6 max-w-prose2 text-base leading-relaxed text-silver"
        >
          {intro}
        </Reveal>
      )}
    </div>
  )
}

// Oversized, near-invisible serif numeral that parallaxes behind a section.
export function GhostNumber({ children, className = '' }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })
  const y = useTransform(scrollYProgress, [0, 1], ['8%', '-8%'])
  return (
    <motion.span
      ref={ref}
      aria-hidden
      style={{ y }}
      className={`font-display pointer-events-none select-none text-ice/[0.03] ${className}`}
    >
      {children}
    </motion.span>
  )
}

// Generic parallax wrapper — different speeds build depth between layers.
export function Parallax({ children, speed = 0.2, className = '' }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })
  const y = useTransform(
    scrollYProgress,
    [0, 1],
    [`${speed * 70}px`, `${-speed * 70}px`]
  )
  return (
    <motion.div ref={ref} style={{ y }} className={className}>
      {children}
    </motion.div>
  )
}

// Re-export so sections can pull motion helpers from one place.
export { Reveal, stagger }
