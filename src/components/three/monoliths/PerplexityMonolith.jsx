import { useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import { Html } from '@react-three/drei'
import { MathUtils } from 'three'
import GlassSlab from '../GlassSlab.jsx'
import { FACE_DF } from '../layout.js'

// Monolith 3 — the slider flattens a wireframe manifold = "loss gradients dropping".
export default function PerplexityMonolith({ onSelect }) {
  const [t, setT] = useState(0.35) // 0..1 smoothing strength
  const mesh = useRef()

  useFrame((_, dt) => {
    if (!mesh.current) return
    const targetY = MathUtils.lerp(1, 0.12, t) // collapse the manifold on Y as loss drops
    mesh.current.scale.y = MathUtils.damp(mesh.current.scale.y, targetY, 7, dt)
    mesh.current.rotation.y += dt * 0.5
  })

  const perplexity = (182 - t * 168).toFixed(1)

  return (
    <>
      <GlassSlab accent="#22d3ee" onClick={onSelect} />

      {/* wireframe manifold sitting right next to the slider */}
      <mesh ref={mesh} position={[0, 1.15, 0.7]}>
        <icosahedronGeometry args={[0.62, 1]} />
        <meshBasicMaterial color="#22d3ee" wireframe transparent opacity={0.9} />
      </mesh>

      <Html transform distanceFactor={FACE_DF} position={[0, -0.5, 0.18]}>
        <div className="pointer-events-none w-[230px] rounded-xl border border-cyan-500/30 bg-slate-900/75 p-3 backdrop-blur-sm">
          <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-cyan-400">Statistical NLP</p>
          <h3 className="mt-1 font-mono text-[13px] font-semibold text-slate-100">N-Gram Semantic Perplexity</h3>
          <div className="mt-2 flex items-baseline justify-between font-mono">
            <span className="text-[8px] text-slate-500">perplexity</span>
            <span className="text-[15px] font-bold text-cyan-400">{perplexity}</span>
          </div>
          <input
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={t}
            onChange={(e) => setT(parseFloat(e.target.value))}
            onPointerDown={(e) => e.stopPropagation()}
            className="pointer-events-auto mt-1 w-full accent-cyan-400"
          />
          <p className="mt-1 font-mono text-[8px] leading-relaxed text-slate-400">
            Slide to smooth the n-gram model — watch the manifold flatten as loss drops.
          </p>
          <button
            onClick={(e) => { e.stopPropagation(); onSelect() }}
            className="pointer-events-auto mt-2 w-full rounded-md border border-cyan-500/40 bg-cyan-500/10 py-1 font-mono text-[9px] text-cyan-300 transition hover:bg-cyan-500/20"
          >
            Deep Dive →
          </button>
        </div>
      </Html>
    </>
  )
}
