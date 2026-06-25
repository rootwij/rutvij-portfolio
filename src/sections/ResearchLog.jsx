import { researchLog } from '../data/portfolio'
import { SectionHeading, Reveal } from '../components/ui'

// Editorial field notes. Code in the left margin, prose offset to the right —
// wide rules and generous air give it a printed, magazine cadence.
export default function ResearchLog() {
  return (
    <section id="research-log" className="relative px-6 py-32 sm:px-10 lg:py-48">
      <div className="mx-auto w-full max-w-[1440px]">
        <SectionHeading
          index="03"
          label="Research Log"
          title="Field notes on method."
          intro="A handful of principles that survive contact with every project."
        />

        <div className="mt-20">
          {researchLog.map((e, i) => (
            <div
              key={e.code}
              className="grid grid-cols-1 gap-5 border-t border-white/[0.07] py-10 lg:grid-cols-12 lg:gap-8 lg:py-16"
            >
              <Reveal className="lg:col-span-3">
                <span className="font-mono text-[11px] uppercase tracking-wide2 text-silver-faint">
                  {e.code}
                </span>
              </Reveal>
              <Reveal delay={0.1} className="lg:col-span-8 lg:col-start-5">
                <h3 className="font-display text-2xl font-light leading-snug text-ice sm:text-[2rem]">
                  {e.title}
                </h3>
                <p className="mt-5 max-w-prose2 text-base leading-relaxed text-silver">
                  {e.body}
                </p>
              </Reveal>
            </div>
          ))}
          <div className="border-t border-white/[0.07]" />
        </div>
      </div>
    </section>
  )
}
