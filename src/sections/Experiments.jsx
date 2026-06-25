import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { lenses } from '../data/portfolio'
import { SectionHeading, Reveal } from '../components/ui'
import TiltCard from '../components/TiltCard'
import { EASE } from '../lib/motion'

const KEYS = Object.keys(lenses)

function Group({ label, items }) {
  return (
    <div className="mt-4">
      <div className="text-silver-faint">{label}:</div>
      <div className="mt-2 flex flex-wrap gap-1.5">
        {items.map((it) => (
          <span
            key={it}
            className="rounded-full border border-white/10 px-2.5 py-1 text-[11px] text-silver-dim"
          >
            {it}
          </span>
        ))}
      </div>
    </div>
  )
}

// A single instrument — the same work read through three lenses. Selecting a
// lens recalibrates the readout with a slow cross-fade.
export default function Experiments() {
  const [active, setActive] = useState('researcher')
  const l = lenses[active]

  return (
    <section id="experiments" className="relative px-6 py-32 sm:px-10 lg:py-48">
      <div className="mx-auto w-full max-w-[1440px]">
        <SectionHeading
          index="02"
          label="Experiments"
          title="One instrument, three lenses."
          intro="The same body of work refracts differently depending on who is looking. Change the lens to recalibrate the readout."
        />

        <div className="mt-20 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Lens selector */}
          <div className="lg:col-span-4">
            <ul className="flex flex-col">
              {KEYS.map((k, i) => {
                const on = k === active
                return (
                  <li key={k}>
                    <button
                      onClick={() => setActive(k)}
                      className="group flex w-full items-center gap-4 border-t border-white/[0.07] py-5 text-left"
                    >
                      <span className="font-mono text-[11px] text-silver-faint">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <span
                        className={`font-display text-2xl font-light transition-colors duration-500 ease-cinematic sm:text-3xl ${
                          on ? 'text-ice' : 'text-silver-faint group-hover:text-silver'
                        }`}
                      >
                        {lenses[k].label}
                      </span>
                      <span
                        className={`ml-auto h-px transition-all duration-700 ease-cinematic ${
                          on ? 'w-10 bg-teal' : 'w-0'
                        }`}
                      />
                    </button>
                  </li>
                )
              })}
              <li className="border-t border-white/[0.07]" />
            </ul>

            <div className="mt-7 h-16">
              <AnimatePresence mode="wait">
                <motion.p
                  key={active}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.6, ease: EASE }}
                  className="max-w-sm text-sm leading-relaxed text-silver-dim"
                >
                  {l.focus}
                </motion.p>
              </AnimatePresence>
            </div>
          </div>

          {/* Readout */}
          <Reveal delay={0.1} className="lg:col-span-7 lg:col-start-6">
            <TiltCard className="glass rounded-2xl p-6 sm:p-8" intensity={3}>
              <div className="mb-6 flex items-center gap-2 border-b border-white/[0.07] pb-4 font-mono text-[10px] uppercase tracking-wide2 text-silver-faint">
                <span className="h-2 w-2 rounded-full bg-white/15" />
                <span className="h-2 w-2 rounded-full bg-white/15" />
                <span className="h-2 w-2 rounded-full bg-teal/60" />
                <span className="ml-2">lens.{active}.json</span>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={active}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.6, ease: EASE }}
                  className="font-mono text-[12px] leading-relaxed"
                >
                  <div className="flex gap-2">
                    <span className="text-silver-faint">focus:</span>
                    <span className="text-silver">{l.focus}</span>
                  </div>
                  <Group label="domains" items={l.domains} />
                  <Group label="methods" items={l.methods} />
                  <Group label="tooling" items={l.tooling} />

                  <div className="mt-6 grid grid-cols-2 gap-3">
                    {l.readout.map(([key, val]) => (
                      <div
                        key={key}
                        className="rounded-lg border border-white/[0.06] bg-white/[0.02] px-3 py-2.5"
                      >
                        <div className="text-[10px] text-silver-faint">{key}</div>
                        <div className="mt-1 text-lg tabular-nums text-teal">{val}</div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </TiltCard>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
