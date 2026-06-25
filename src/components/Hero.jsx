import { Github, Linkedin, Mail, Download } from 'lucide-react'
import ModelInspector from './ModelInspector.jsx'

const SOCIALS = [
  { icon: Github, label: 'GitHub', href: 'https://github.com/' },
  { icon: Linkedin, label: 'LinkedIn', href: 'https://linkedin.com/in/' },
  { icon: Mail, label: 'Email', href: 'mailto:rutupadhyay2003@gmail.com' },
]

export default function Hero() {
  return (
    <section className="mx-auto flex max-w-5xl flex-col items-center px-6 pb-16 pt-24 text-center">
      <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-slate-800 bg-slate-900/50 px-3 py-1 font-mono text-xs text-emerald-400">
        <span className="h-2 w-2 animate-pulseGlow rounded-full bg-emerald-400" />
        available for ML engineering roles
      </span>

      <h1 className="bg-gradient-to-b from-slate-100 to-slate-400 bg-clip-text text-4xl font-bold tracking-tight text-transparent sm:text-6xl">
        Rutvij Upadhyay
      </h1>
      <p className="mt-3 font-mono text-lg text-cyan-400 sm:text-xl">
        AI &amp; Machine Learning Engineer
      </p>
      <p className="mt-4 max-w-2xl text-base text-slate-400 sm:text-lg">
        Architecting modular vision pipelines, reinforcement learning agents, and
        production LLM guardrails.
      </p>

      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        {SOCIALS.map(({ icon: Icon, label, href }) => (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 rounded-full border border-slate-800 bg-slate-900/50 px-4 py-2 text-sm text-slate-300 transition-all hover:border-cyan-400/50 hover:text-cyan-300"
          >
            <Icon size={16} />
            {label}
          </a>
        ))}
        {/* Drop your resume PDF in /public/resume.pdf */}
        <a
          href="/resume.pdf"
          download
          className="flex items-center gap-2 rounded-full border border-emerald-400/60 bg-emerald-400/10 px-4 py-2 text-sm font-semibold text-emerald-300 transition-all tensor-glow-emerald hover:bg-emerald-400/20"
        >
          <Download size={16} />
          Download Resume
        </a>
      </div>

      <div className="mt-14 w-full">
        <ModelInspector />
      </div>
    </section>
  )
}
