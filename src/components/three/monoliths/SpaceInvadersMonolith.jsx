import { Html } from '@react-three/drei'
import GlassSlab from '../GlassSlab.jsx'
import { FACE_DF } from '../layout.js'

// Monolith 1 — RL agent. Live video plastered on the 3D face + emerald policy badge.
export default function SpaceInvadersMonolith({ onSelect }) {
  return (
    <>
      <GlassSlab accent="#34d399" onClick={onSelect} />
      <Html transform distanceFactor={FACE_DF} position={[0, 0, 0.18]}>
        {/* pointer-events-none lets clicks fall through to the slab (deep-dive) */}
        <div className="pointer-events-none w-[230px] rounded-xl border border-emerald-500/30 bg-slate-900/75 p-3 backdrop-blur-sm">
          <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-emerald-400">Reinforcement Learning</p>
          <h3 className="mt-1 font-mono text-[13px] font-semibold text-slate-100">Space Invaders RL Agent</h3>
          <div className="relative mt-2 overflow-hidden rounded-lg border border-slate-700">
            {/* Swap src for your own clip. /ppo_gameplay.mp4 is your existing PPO run. */}
            <video autoPlay loop muted playsInline src="/ppo_gameplay.mp4" className="w-full rounded" />
            <span className="absolute left-2 top-2 rounded-md bg-emerald-500/90 px-2 py-0.5 font-mono text-[8px] font-bold text-slate-950 shadow-[0_0_12px_rgba(52,211,153,0.9)]">
              Policy: Clipped Surrogate
            </span>
          </div>
          <p className="mt-2 font-mono text-[8px] leading-relaxed text-slate-400">
            PPO on stacked Atari frames · reward-shaped · CNN actor-critic.
          </p>
          <button
            onClick={(e) => { e.stopPropagation(); onSelect() }}
            className="pointer-events-auto mt-2 w-full rounded-md border border-emerald-500/40 bg-emerald-500/10 py-1 font-mono text-[9px] text-emerald-300 transition hover:bg-emerald-500/20"
          >
            Deep Dive →
          </button>
        </div>
      </Html>
    </>
  )
}
