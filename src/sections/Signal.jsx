import { ArrowUpRight, ArrowDown } from 'lucide-react'
import { profile, signal } from '../data/portfolio'
import { SectionHeading, Reveal } from '../components/ui'

// The finale. A wide, quiet channel out — email set as display type, links as
// mono call-signs, and a closing colophon.
export default function Signal() {
  const year = new Date().getFullYear()

  return (
    <section id="signal" className="relative px-6 py-40 sm:px-10 lg:py-56">
      <div className="mx-auto w-full max-w-[1440px]">
        <SectionHeading index="05" label="Signal" title={signal.heading} intro={signal.body} />

        <Reveal delay={0.1} className="mt-14">
          <a href={`mailto:${profile.email}`} className="group inline-flex flex-col">
            <span className="font-mono text-[11px] uppercase tracking-wide2 text-silver-faint">
              transmit
            </span>
            <span className="font-display mt-3 break-all text-3xl font-light text-ice transition-colors duration-500 ease-cinematic group-hover:text-silver sm:text-5xl">
              {profile.email}
            </span>
            <span className="mt-3 h-px w-0 bg-teal transition-all duration-700 ease-cinematic group-hover:w-full" />
          </a>
        </Reveal>

        <Reveal delay={0.2} className="mt-16 flex flex-wrap items-center gap-x-9 gap-y-5">
          {profile.socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noreferrer"
              className="group flex items-center gap-2 font-mono text-[12px] uppercase tracking-wide2 text-silver transition-colors duration-500 hover:text-ice"
            >
              {s.label}
              <ArrowUpRight
                size={14}
                className="text-silver-faint transition-all duration-500 ease-cinematic group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-teal"
              />
            </a>
          ))}
          <a
            href={profile.resume}
            download
            className="group flex items-center gap-2 font-mono text-[12px] uppercase tracking-wide2 text-silver transition-colors duration-500 hover:text-ice"
          >
            Résumé
            <ArrowDown
              size={14}
              className="text-silver-faint transition-all duration-500 ease-cinematic group-hover:translate-y-0.5 group-hover:text-teal"
            />
          </a>
        </Reveal>

        <div className="mt-32 flex flex-col gap-3 border-t border-white/[0.07] pt-6 font-mono text-[10px] uppercase tracking-wide2 text-silver-faint sm:flex-row sm:items-center sm:justify-between">
          <span>{profile.name} — Deep-Space Archive</span>
          <span>Vol. I · {year}</span>
        </div>
      </div>
    </section>
  )
}
