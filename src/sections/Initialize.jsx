import { motion } from 'framer-motion'
import { ArrowDown } from 'lucide-react'
import { profile } from '../data/portfolio'
import { scrollToId } from '../lib/useLenis'
import { EASE } from '../lib/motion'
import { Eyebrow } from '../components/ui'

// The hero. Asymmetric, left-weighted, almost all negative space. Its entrance
// is held until the loader hands over (`ready`), then it settles slowly.
export default function Initialize({ ready }) {
  const state = ready ? 'show' : 'hidden'
  const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.16, delayChildren: 0.1 } },
  }
  const item = {
    hidden: { opacity: 0, y: 32, filter: 'blur(8px)' },
    show: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 1.4, ease: EASE } },
  }

  return (
    <section
      id="initialize"
      className="relative flex min-h-[100svh] flex-col justify-center px-6 sm:px-10"
    >
      <div className="mx-auto w-full max-w-[1440px]">
        <motion.div variants={container} initial="hidden" animate={state} className="max-w-4xl">
          <motion.div variants={item} className="flex items-center gap-4">
            <Eyebrow>00 — Initialize</Eyebrow>
            <span className="h-px w-12 bg-white/15" />
            <Eyebrow>index complete</Eyebrow>
          </motion.div>

          <motion.h1
            variants={item}
            className="font-display mt-8 text-[19vw] font-light leading-[0.9] tracking-[-0.02em] text-ice sm:text-[12vw] lg:text-[9.5rem]"
          >
            Rutvij
            <span className="block italic text-silver">Upadhyay</span>
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-9 max-w-xl text-pretty text-lg leading-relaxed text-silver"
          >
            {profile.tagline}
          </motion.p>

          <motion.div
            variants={item}
            className="mt-6 font-mono text-[11px] uppercase tracking-wide2 text-silver-dim"
          >
            {profile.role}
          </motion.div>
        </motion.div>
      </div>

      <motion.button
        onClick={() => scrollToId('archives')}
        initial={{ opacity: 0 }}
        animate={{ opacity: ready ? 1 : 0 }}
        transition={{ delay: 1.7, duration: 1.4, ease: EASE }}
        className="absolute bottom-10 left-6 flex flex-col items-start gap-3 sm:left-10"
        aria-label="Scroll to archives"
      >
        <span className="font-mono text-[10px] uppercase tracking-wide2 text-silver-faint">
          scroll to enter
        </span>
        <motion.span
          animate={{ y: [0, 7, 0] }}
          transition={{ duration: 2.6, ease: 'easeInOut', repeat: Infinity }}
        >
          <ArrowDown size={15} className="text-silver-dim" />
        </motion.span>
      </motion.button>
    </section>
  )
}
