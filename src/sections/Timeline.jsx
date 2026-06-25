import { motion } from 'framer-motion'
import { timeline } from '../data/portfolio'
import { SectionHeading, Reveal } from '../components/ui'
import { EASE } from '../lib/motion'

// A vertical trajectory through the work. The spine draws itself in; each node
// rises in turn. The final node carries the only warm-gold mark on the page.
export default function Timeline() {
  return (
    <section id="timeline" className="relative px-6 py-32 sm:px-10 lg:py-48">
      <div className="mx-auto w-full max-w-[1440px]">
        <SectionHeading
          index="04"
          label="Timeline"
          title="A trajectory, not a résumé."
          intro="The intellectual arc beneath the artifacts — foundations first, then perception, decision-making, and deployment."
        />

        <div className="relative mt-20 pl-10 sm:pl-14">
          {/* Spine */}
          <motion.div
            className="absolute left-3 top-1 bottom-1 w-px origin-top bg-gradient-to-b from-white/25 via-white/12 to-transparent"
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, margin: '-15% 0px -15% 0px' }}
            transition={{ duration: 2.2, ease: EASE }}
          />

          {timeline.map((t, i) => {
            const last = i === timeline.length - 1
            return (
              <Reveal key={i} delay={i * 0.06} className="relative pb-16 last:pb-0">
                <span
                  className={`absolute left-[-1.78rem] top-2 h-2.5 w-2.5 -translate-x-1/2 rounded-full border ${
                    last
                      ? 'border-gold bg-gold/30 animate-beacon'
                      : 'border-white/30 bg-space'
                  }`}
                />
                <div className="flex items-baseline gap-3 font-mono text-[11px] uppercase tracking-wide2 text-silver-faint">
                  <span className={last ? 'text-gold' : 'text-silver-dim'}>{t.year}</span>
                  <span className="h-px w-5 bg-white/15" />
                  <span>{t.marker}</span>
                </div>
                <h3 className="font-display mt-3 text-2xl font-light text-ice sm:text-3xl">
                  {t.title}
                </h3>
                <p className="mt-3 max-w-prose2 text-base leading-relaxed text-silver">
                  {t.note}
                </p>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
