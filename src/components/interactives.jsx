import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight, Play } from 'lucide-react'
import { EASE } from '../lib/motion'
import { Stat } from './ui'

// Quiet segmented control — the active pill slides, it never bounces.
function Segmented({ options, value, onChange }) {
  return (
    <div className="inline-flex rounded-lg border border-white/10 bg-white/[0.02] p-1">
      {options.map((o) => {
        const on = o === value
        return (
          <button
            key={o}
            onClick={() => onChange(o)}
            className={`relative rounded-md px-3.5 py-1.5 font-mono text-[11px] tracking-wide transition-colors duration-500 ${
              on ? 'text-ice' : 'text-silver-faint hover:text-silver'
            }`}
          >
            {on && (
              <motion.span
                layoutId="rl-seg"
                className="absolute inset-0 rounded-md border border-white/10 bg-white/[0.06]"
                transition={{ duration: 0.6, ease: EASE }}
              />
            )}
            <span className="relative">{o}</span>
          </button>
        )
      })}
    </div>
  )
}

function RLConsole({ project }) {
  const [agent, setAgent] = useState('PPO')
  const s = project.stats[agent]
  const accent = s.tone === 'teal' ? 'text-teal' : 'text-gold'
  const dot = s.tone === 'teal' ? 'bg-teal' : 'bg-gold'

  return (
    <div className="flex flex-col gap-5">
      <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-white/[0.07] bg-space">
        <span className="absolute left-3 top-3 z-10 rounded-md border border-white/10 bg-space/70 px-2 py-1 font-mono text-[10px] text-silver backdrop-blur-sm">
          {agent === 'PPO' ? 'PPO · clipped surrogate' : 'DQN · ε-greedy replay'}
        </span>
        <video
          key={agent}
          autoPlay
          loop
          muted
          playsInline
          className="h-full w-full object-contain"
          src={project.media[agent.toLowerCase()]}
        />
      </div>

      <div className="flex items-center justify-between gap-4">
        <Segmented options={['DQN', 'PPO']} value={agent} onChange={setAgent} />
        <span className={`flex items-center gap-2 font-mono text-[11px] ${accent}`}>
          <span className={`h-1.5 w-1.5 rounded-full ${dot} animate-beacon`} /> live
        </span>
      </div>

      <div className="grid grid-cols-3 gap-2.5">
        <Stat label="Episodes" value={s.episodes} />
        <Stat label="Mean Reward" value={s.reward} tone="teal" />
        <Stat label="Win Rate" value={s.win} />
      </div>

      <p className={`font-mono text-[11px] ${accent}`}>{s.state}</p>
    </div>
  )
}

function VisionPipeline({ project }) {
  const [state, setState] = useState('idle')
  function run() {
    setState('running')
    setTimeout(() => setState('done'), 2200)
  }

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-center gap-2">
        {project.pipeline.map((n, i) => (
          <span key={n} className="flex items-center gap-2">
            <span className="rounded-md border border-white/[0.07] bg-white/[0.02] px-2.5 py-1 font-mono text-[10px] text-silver">
              {n}
            </span>
            {i < project.pipeline.length - 1 && (
              <ArrowRight size={12} className="text-silver-faint" />
            )}
          </span>
        ))}
      </div>

      {/* IMAGE PLACEHOLDER — drop the mask / inpaint result into /public */}
      <div className="relative aspect-video overflow-hidden rounded-xl border border-white/[0.07] bg-space-800">
        {/* <img src={project.image.src} alt={project.image.alt} className="h-full w-full object-cover" /> */}
        {state === 'running' && (
          <motion.div
            className="absolute inset-x-0 top-0 h-1/3 bg-gradient-to-b from-teal/25 to-transparent"
            initial={{ y: '-110%' }}
            animate={{ y: '330%' }}
            transition={{ duration: 2, ease: 'linear' }}
          />
        )}
        <div className="flex h-full items-center justify-center">
          {state === 'idle' && (
            <span className="font-mono text-[11px] text-silver-faint">image · masked output</span>
          )}
          {state === 'running' && (
            <span className="font-mono text-[11px] text-teal">generating mask…</span>
          )}
          {state === 'done' && (
            <span className="rounded-md border border-teal/40 bg-teal/10 px-3 py-1.5 font-mono text-[11px] text-teal">
              object erased · {project.stats.confidence}
            </span>
          )}
        </div>
      </div>

      <div className="flex items-center justify-between gap-4">
        <button
          onClick={run}
          disabled={state === 'running'}
          className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.02] px-3.5 py-2 font-mono text-[11px] text-silver transition-colors duration-500 ease-cinematic hover:border-teal/40 hover:text-ice disabled:opacity-40"
        >
          <Play size={12} /> run · segment.py
        </button>
        <div className="flex gap-2.5">
          <Stat label="Confidence" value={project.stats.confidence} tone="teal" />
          <Stat label="Latency" value={project.stats.latency} />
        </div>
      </div>
    </div>
  )
}

function PerplexityInstrument({ project }) {
  const [vocab, setVocab] = useState(1000)
  const bigram = Math.round(120 + (vocab / 1000) * 180)
  const trigram = Math.round(38 + (vocab / 1000) * 230)

  return (
    <div className="flex flex-col gap-5">
      <div>
        <div className="mb-3 flex items-center justify-between font-mono text-[11px]">
          <span className="uppercase tracking-wide2 text-silver-faint">Corpus vocabulary</span>
          <span className="text-ice">{vocab.toLocaleString()} tokens</span>
        </div>
        <input
          type="range"
          min="100"
          max="2000"
          step="50"
          value={vocab}
          onChange={(e) => setVocab(Number(e.target.value))}
          className="w-full"
        />
      </div>

      <div className="grid grid-cols-2 gap-2.5">
        <div className="rounded-lg border border-white/[0.06] bg-white/[0.015] p-4 text-center">
          <div className="font-mono text-[10px] uppercase tracking-wide2 text-silver-faint">
            Bigram PPL
          </div>
          <div className="mt-1 font-mono text-3xl tabular-nums text-silver">{bigram}</div>
        </div>
        <div className="rounded-lg border border-teal/25 bg-teal/[0.06] p-4 text-center">
          <div className="font-mono text-[10px] uppercase tracking-wide2 text-silver-faint">
            Trigram PPL
          </div>
          <div className="mt-1 font-mono text-3xl tabular-nums text-teal">{trigram}</div>
        </div>
      </div>

      <p className="font-mono text-[11px] text-gold/80">
        Δ = {bigram - trigram} · trigram converges faster
      </p>
    </div>
  )
}

function GateRow({ label, value }) {
  return (
    <div className="flex items-center justify-between rounded border border-teal/15 bg-teal/[0.04] px-2.5 py-1.5">
      <span className="text-silver-dim">{label}</span>
      <span className="text-teal">{value}</span>
    </div>
  )
}

function SafetyGate({ project }) {
  const [on, setOn] = useState(false)
  return (
    <div className="flex flex-col gap-5">
      <div className="rounded-lg border border-white/[0.07] bg-white/[0.02] px-3 py-2.5 font-mono text-[11px] text-silver">
        ❯ “Create an extreme user challenge”
      </div>

      <button
        onClick={() => setOn((v) => !v)}
        className={`flex items-center justify-between rounded-lg border px-3.5 py-2.5 text-[12px] transition-colors duration-500 ease-cinematic ${
          on ? 'border-teal/40 text-ice' : 'border-white/10 text-silver'
        }`}
      >
        <span className="font-mono">Engage glass-box gate</span>
        <span
          className={`relative h-5 w-9 rounded-full transition-colors duration-500 ${
            on ? 'bg-teal/40' : 'bg-white/10'
          }`}
        >
          <motion.span
            className="absolute top-0.5 h-4 w-4 rounded-full bg-ice"
            animate={{ x: on ? 18 : 2 }}
            transition={{ duration: 0.6, ease: EASE }}
          />
        </span>
      </button>

      <div className="min-h-[128px] rounded-xl border border-white/[0.07] bg-space-800 p-4">
        <AnimatePresence mode="wait">
          {on ? (
            <motion.div
              key="on"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6, ease: EASE }}
              className="flex flex-col gap-2 font-mono text-[11px]"
            >
              <div className="text-silver-dim">supabase edge · streaming</div>
              <GateRow label="Safety dimension" value={project.stats.safety} />
              <GateRow label="Liability risk" value={project.stats.liability} />
              <span className="mt-1 inline-flex w-fit items-center gap-1.5 rounded-md border border-teal/40 bg-teal/10 px-2.5 py-1 text-teal">
                legally compliant
              </span>
            </motion.div>
          ) : (
            <motion.div
              key="off"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6, ease: EASE }}
              className="flex h-full items-center font-mono text-[11px] text-silver-faint"
            >
              gate open · responses unfiltered
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}

export const INTERACTIVES = {
  rl: RLConsole,
  vision: VisionPipeline,
  ngram: PerplexityInstrument,
  safety: SafetyGate,
}
