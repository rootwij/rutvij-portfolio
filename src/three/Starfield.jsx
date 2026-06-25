import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { scrollStore } from '../lib/scrollStore'

// Soft round sprite so points read as distant dust, not hard squares.
function useSoftSprite() {
  return useMemo(() => {
    const c = document.createElement('canvas')
    c.width = c.height = 64
    const ctx = c.getContext('2d')
    const g = ctx.createRadialGradient(32, 32, 0, 32, 32, 32)
    g.addColorStop(0, 'rgba(255,255,255,1)')
    g.addColorStop(0.35, 'rgba(255,255,255,0.55)')
    g.addColorStop(1, 'rgba(255,255,255,0)')
    ctx.fillStyle = g
    ctx.fillRect(0, 0, 64, 64)
    const tex = new THREE.CanvasTexture(c)
    tex.needsUpdate = true
    return tex
  }, [])
}

// One depth layer of drifting particles. Colors are mostly ice white with a
// rare teal or gold fleck — desaturated, never additive/neon.
function Layer({ count, spread, depth, size, opacity, parallax, sprite }) {
  const ref = useRef()

  const [positions, colors] = useMemo(() => {
    const pos = new Float32Array(count * 3)
    const col = new Float32Array(count * 3)
    const ice = new THREE.Color('#eef1f5')
    const teal = new THREE.Color('#6f9b97')
    const gold = new THREE.Color('#c2a878')
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * spread
      pos[i * 3 + 1] = (Math.random() - 0.5) * spread * 0.62
      pos[i * 3 + 2] = -Math.random() * depth
      const r = Math.random()
      const c = r > 0.97 ? gold : r > 0.88 ? teal : ice
      const dim = 0.45 + Math.random() * 0.55
      col[i * 3] = c.r * dim
      col[i * 3 + 1] = c.g * dim
      col[i * 3 + 2] = c.b * dim
    }
    return [pos, col]
  }, [count, spread, depth])

  useFrame((state, delta) => {
    const g = ref.current
    if (!g) return
    // Extremely slow rotational drift + scroll/mouse parallax for depth.
    g.rotation.y += delta * 0.006
    const p = scrollStore.progress
    const tx = scrollStore.mouseX * parallax
    const ty = -scrollStore.mouseY * parallax * 0.6 - p * parallax * 3.2
    g.position.x += (tx - g.position.x) * 0.04
    g.position.y += (ty - g.position.y) * 0.04
  })

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial
        map={sprite}
        size={size}
        sizeAttenuation
        vertexColors
        transparent
        opacity={opacity}
        depthWrite={false}
        blending={THREE.NormalBlending}
      />
    </points>
  )
}

// Two layers at different depths/parallax create a quiet, deep starfield.
export default function Starfield() {
  const sprite = useSoftSprite()
  return (
    <group>
      <Layer
        count={1100}
        spread={46}
        depth={30}
        size={0.05}
        opacity={0.55}
        parallax={0.5}
        sprite={sprite}
      />
      <Layer
        count={340}
        spread={30}
        depth={16}
        size={0.11}
        opacity={0.7}
        parallax={1.25}
        sprite={sprite}
      />
    </group>
  )
}
