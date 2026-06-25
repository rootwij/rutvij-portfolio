import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { EASE } from '../lib/motion'

const STEPS = ['establishing uplink', 'decrypting archive', 'rendering atmosphere']

// Calm boot sequence. A wordmark settles, a hairline fills, three status lines
// advance, then the whole panel dissolves to reveal the archive.
export default function Loader({ onComplete }) {
  const [step, setStep] = useState(0)

  useEffect(() => {
    const adv = setInterval(
      () => setStep((s) => Math.min(s + 1, STEPS.length - 1)),
      640
    )
    const done = setTimeout(onComplete, 2500)
    return () => {
      clearInterval(adv)
      clearTimeout(done)
    }
  }, [onComplete])

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-space"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 1.2, ease: EASE } }}
    >
      <motion.div
        initial={{ opacity: 0, y: 12, filter: 'blur(6px)' }}
        animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
        transition={{ duration: 1.3, ease: EASE }}
        className="flex flex-col items-center"
      >
        <span className="font-mono text-[11px] uppercase tracking-eyebrow text-silver-dim">
          Deep-Space Archive
        </span>
        <span className="font-display mt-4 text-2xl font-light tracking-tight text-ice">
          Rutvij Upadhyay
        </span>
      </motion.div>

      <div className="mt-9 h-px w-56 overflow-hidden bg-white/10">
        <motion.div
          className="h-full bg-teal/70"
          style={{ transformOrigin: 'left' }}
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 2.3, ease: EASE }}
        />
      </div>

      <div className="mt-5 h-4 font-mono text-[10px] uppercase tracking-wide2 text-silver-faint">
        {STEPS[step]}
      </div>
    </motion.div>
  )
}
