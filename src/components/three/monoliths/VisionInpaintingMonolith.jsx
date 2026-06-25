import { useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import { Html } from '@react-three/drei'
import { DoubleSide, MathUtils } from 'three'
import GlassSlab from '../GlassSlab.jsx'
import { FACE_DF } from '../layout.js'

function PlaneLabel({ text, className }) {
  return (
    <Html center distanceFactor={9} position={[0, 0, 0.02]}>
      <span className={`pointer-events-none whitespace-nowrap rounded px-1.5 py-0.5 font-mono text-[10px] font-semibold ${className}`}>
        {text}
      </span>
    </Html>
  )
}

// Monolith 2 — hover to "explode" the pipeline: Raw / Mask / Output separate on local Z.
export default function VisionInpaintingMonolith({ onSelect }) {
  const [hovered, setHovered] = useState(false)
  const raw = useRef()
  const out = useRef()

  useFrame((_, dt) => {
    const a = 1 - Math.exp(-7 * dt)
    const gap = hovered ? 1 : 0
    if (raw.current) raw.current.position.z = MathUtils.lerp(raw.current.position.z, 0.06 + gap, a)
    if (out.current) out.current.position.z = MathUtils.lerp(out.current.position.z, -0.06 - gap, a)
  })

  return (
    <group
      onPointerOver={(e) => { e.stopPropagation(); setHovered(true) }}
      onPointerOut={() => setHovered(false)}
    >
      <GlassSlab accent="#22d3ee" onClick={onSelect} />

      {/* exploded stack floats in front of the slab face */}
      <group position={[0, 0.55, 1.3]}>
        {/* Plane 1: Raw Image (separates toward camera) */}
        <mesh ref={raw} position={[0, 0, 0.06]}>
          <planeGeometry args={[2.4, 1.5]} />
          <meshBasicMaterial color="#475569" side={DoubleSide} />
          <PlaneLabel text="RAW INPUT" className="bg-slate-950/70 text-slate-200" />
        </mesh>
        {/* Plane 2: Segmentation Mask (anchor) */}
        <mesh position={[0, 0, 0]}>
          <planeGeometry args={[2.4, 1.5]} />
          <meshBasicMaterial color="#22d3ee" wireframe side={DoubleSide} />
          <PlaneLabel text="SEG MASK" className="bg-slate-950/70 text-cyan-300" />
        </mesh>
        {/* Plane 3: Clean Output (separates away) */}
        <mesh ref={out} position={[0, 0, -0.06]}>
          <planeGeometry args={[2.4, 1.5]} />
          <meshBasicMaterial color="#064e3b" side={DoubleSide} />
          <PlaneLabel text="CLEAN OUTPUT" className="bg-slate-950/70 text-emerald-300" />
        </mesh>
      </group>

      <Html transform distanceFactor={FACE_DF} position={[0, -1.5, 0.18]}>
        <div className="pointer-events-none w-[230px] rounded-xl border border-cyan-500/30 bg-slate-900/75 p-3 backdrop-blur-sm">
          <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-cyan-400">Computer Vision</p>
          <h3 className="mt-1 font-mono text-[13px] font-semibold text-slate-100">Zero-Shot Vision &amp; Inpainting</h3>
          <p className="mt-1 font-mono text-[8px] leading-relaxed text-slate-400">
            SAM segmentation → diffusion inpainting. Hover the slab to explode the stages.
          </p>
          <button
            onClick={(e) => { e.stopPropagation(); onSelect() }}
            className="pointer-events-auto mt-2 w-full rounded-md border border-cyan-500/40 bg-cyan-500/10 py-1 font-mono text-[9px] text-cyan-300 transition hover:bg-cyan-500/20"
          >
            Deep Dive →
          </button>
        </div>
      </Html>
    </group>
  )
}
