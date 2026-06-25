import { useMemo, useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import { Html } from '@react-three/drei'
import { BoxGeometry, MathUtils } from 'three'
import GlassSlab from '../GlassSlab.jsx'
import { FACE_DF } from '../layout.js'

// Monolith 4 — click "Trigger Inhibitor": the wireframe containment box snaps
// shut (scale 1.45 -> 1.0) and the field glows solid emerald.
export default function SafetyGateMonolith({ onSelect }) {
  const [locked, setLocked] = useState(false)
  const cage = useRef()
  const fill = useRef()
  const fillMat = useRef()
  const geo = useMemo(() => new BoxGeometry(4.4, 5.4, 1.7), [])

  useFrame((_, dt) => {
    const k = 9 // snappy
    const target = locked ? 1.0 : 1.45
    if (cage.current) cage.current.scale.setScalar(MathUtils.damp(cage.current.scale.x, target, k, dt))
    if (fill.current) fill.current.scale.setScalar(MathUtils.damp(fill.current.scale.x, target, k, dt))
    if (fillMat.current) fillMat.current.opacity = MathUtils.damp(fillMat.current.opacity, locked ? 0.14 : 0, k, dt)
  })

  return (
    <>
      {/* wireframe containment cage */}
      <lineSegments ref={cage} scale={1.45}>
        <edgesGeometry args={[geo]} />
        <lineBasicMaterial color={locked ? '#34d399' : '#475569'} transparent opacity={0.55} />
      </lineSegments>
      {/* emerald field that glows in once contained */}
      <mesh ref={fill} scale={1.45}>
        <boxGeometry args={[4.4, 5.4, 1.7]} />
        <meshBasicMaterial ref={fillMat} color="#34d399" transparent opacity={0} depthWrite={false} />
      </mesh>

      <GlassSlab accent={locked ? '#34d399' : '#22d3ee'} onClick={onSelect} />

      <Html transform distanceFactor={FACE_DF} position={[0, 0, 0.18]}>
        <div className={`pointer-events-none w-[230px] rounded-xl border bg-slate-900/75 p-3 backdrop-blur-sm transition ${locked ? 'border-emerald-500/60' : 'border-slate-700'}`}>
          <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-emerald-400">AI Safety</p>
          <h3 className="mt-1 font-mono text-[13px] font-semibold text-slate-100">Uplifty AI — Glass Box Safety Gate</h3>
          <div className="mt-2 flex items-center gap-2 font-mono text-[9px]">
            <span className={`h-2 w-2 rounded-full ${locked ? 'bg-emerald-400 shadow-[0_0_8px_#34d399]' : 'bg-amber-400'}`} />
            <span className={locked ? 'text-emerald-300' : 'text-amber-300'}>{locked ? 'CONTAINED' : 'MONITORING'}</span>
          </div>
          <p className="mt-1 font-mono text-[8px] leading-relaxed text-slate-400">
            Interpretable inhibitor wraps the policy. Trip it to seal the containment field.
          </p>
          <button
            onClick={(e) => { e.stopPropagation(); setLocked((v) => !v) }}
            className={`pointer-events-auto mt-2 w-full rounded-md border py-1 font-mono text-[9px] transition ${locked ? 'border-emerald-500/60 bg-emerald-500/20 text-emerald-200' : 'border-emerald-500/40 bg-emerald-500/10 text-emerald-300 hover:bg-emerald-500/20'}`}
          >
            {locked ? 'Release Containment' : 'Trigger Inhibitor'}
          </button>
        </div>
      </Html>
    </>
  )
}
