import { projects } from '../data/portfolio'
import { INTERACTIVES } from '../components/interactives'
import TiltCard from '../components/TiltCard'
import {
  SectionHeading,
  Reveal,
  Eyebrow,
  Tag,
  GhostNumber,
} from '../components/ui'

// One catalogued artifact. Text and live specimen sit on an asymmetric 12-col
// grid; the gutter and a vertical offset flip each row so nothing mirrors.
function Artifact({ p, i }) {
  const Interactive = INTERACTIVES[p.interactive]
  const flip = i % 2 === 1

  const textCol = flip ? 'lg:col-span-5 lg:col-start-8' : 'lg:col-span-5 lg:col-start-1'
  const specimenCol = flip
    ? 'lg:col-span-6 lg:col-start-1 lg:row-start-1 lg:mt-0'
    : 'lg:col-span-6 lg:col-start-7 lg:row-start-1 lg:mt-20'

  return (
    <div className="relative grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-x-10">
      <GhostNumber
        className={`absolute -top-16 text-[9rem] leading-none lg:-top-28 lg:text-[16rem] ${
          flip ? 'left-0' : 'right-0'
        }`}
      >
        {String(i + 1).padStart(2, '0')}
      </GhostNumber>

      {/* Dossier text */}
      <Reveal className={textCol}>
        <div className="flex items-center gap-3">
          <Eyebrow>{p.code}</Eyebrow>
          <span className="h-px w-6 bg-white/15" />
          <span className="font-mono text-[11px] text-silver-faint">{p.year}</span>
        </div>
        <h3 className="font-display mt-5 text-3xl font-light leading-tight text-ice sm:text-4xl">
          {p.title}
        </h3>
        <p className="mt-3 font-mono text-[11px] uppercase tracking-wide2 text-teal/80">
          {p.classification}
        </p>
        <p className="mt-6 text-base leading-relaxed text-silver">{p.summary}</p>
        <p className="mt-4 max-w-prose2 text-sm leading-relaxed text-silver-dim">{p.body}</p>
        <div className="mt-7 flex flex-wrap gap-2">
          {p.stack.map((s) => (
            <Tag key={s}>{s}</Tag>
          ))}
        </div>
      </Reveal>

      {/* Live specimen */}
      <Reveal delay={0.12} className={specimenCol}>
        <TiltCard className="glass rounded-2xl p-5 sm:p-7" intensity={3.5}>
          <div className="mb-6 flex items-center justify-between">
            <span className="font-mono text-[10px] uppercase tracking-wide2 text-silver-faint">
              live specimen
            </span>
            <span className="flex items-center gap-1.5 font-mono text-[10px] text-silver-faint">
              <span className="h-1 w-1 rounded-full bg-teal animate-beacon" />
              interactive
            </span>
          </div>
          <Interactive project={p} />
        </TiltCard>
      </Reveal>
    </div>
  )
}

export default function Archives() {
  return (
    <section id="archives" className="relative px-6 py-32 sm:px-10 lg:py-48">
      <div className="mx-auto w-full max-w-[1440px]">
        <SectionHeading
          index="01"
          label="Archives"
          title="Four recovered artifacts."
          intro="Selected systems, catalogued and still running. Each specimen is live — handle it directly."
        />

        <div className="mt-24 flex flex-col gap-32 lg:gap-44">
          {projects.map((p, i) => (
            <Artifact key={p.code} p={p} i={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
