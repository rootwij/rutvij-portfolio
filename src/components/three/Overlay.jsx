import { Github, Linkedin, Mail, Download } from 'lucide-react'

const SOCIALS = [
  // ↓↓↓ PASTE YOUR REAL LINKS HERE ↓↓↓
  { label: 'GitHub', href: 'https://github.com/YOUR_HANDLE', Icon: Github, glow: 'tensor-glow-cyan', ring: 'hover:border-cyan-400 text-cyan-300' },
  { label: 'LinkedIn', href: 'https://linkedin.com/in/YOUR_HANDLE', Icon: Linkedin, glow: 'tensor-glow-cyan', ring: 'hover:border-cyan-400 text-cyan-300' },
  { label: 'Email', href: 'mailto:YOUR_EMAIL@domain.com', Icon: Mail, glow: 'tensor-glow-emerald', ring: 'hover:border-emerald-400 text-emerald-300' },
  // Drop your resume.pdf into /public
  { label: 'Resume', href: '/resume.pdf', Icon: Download, glow: 'tensor-glow-emerald', ring: 'hover:border-emerald-400 text-emerald-300', download: true },
]

// Fixed HTML layer above the WebGL canvas. The wrapper is click-through;
// only the socials bar and ESC button opt back into pointer events.
export default function Overlay({ focused, onExit }) {
  return (
    <div className="pointer-events-none fixed inset-0 z-10 select-none">
      <header className="absolute left-6 top-6 sm:left-10 sm:top-10">
        <p className="font-mono text-[11px] uppercase tracking-[0.35em] text-cyan-400/80">Latent Space</p>
        <h1
          className="mt-2 font-mono text-3xl font-bold text-slate-100 sm:text-4xl"
          style={{ textShadow: '0 0 24px rgba(34,211,238,0.35)' }}
        >
          Rutvij Upadhyay
        </h1>
        <p className="mt-1 text-sm text-slate-400 sm:text-base">AI &amp; Machine Learning Engineer</p>

        <nav className="pointer-events-auto mt-5 flex gap-3">
          {SOCIALS.map(({ label, href, Icon, glow, ring, download }) => (
            <a
              key={label}
              href={href}
              {...(download ? { download: true } : { target: '_blank', rel: 'noreferrer' })}
              title={label}
              aria-label={label}
              className={`flex h-11 w-11 items-center justify-center rounded-xl border border-slate-700 bg-slate-900/70 backdrop-blur-sm transition ${ring} ${glow}`}
            >
              <Icon className="h-5 w-5" />
            </a>
          ))}
        </nav>
      </header>

      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 font-mono text-[11px] text-slate-500">
        drag to orbit · click a monolith to deep-dive
      </div>

      {focused && (
        <button
          onClick={onExit}
          className="tensor-glow-emerald pointer-events-auto absolute right-6 top-6 rounded-lg border border-emerald-500/50 bg-slate-900/80 px-4 py-2 font-mono text-xs text-emerald-300 backdrop-blur-sm transition hover:bg-emerald-500/15"
        >
          ESC — Return to Orbit
        </button>
      )}
    </div>
  )
}
