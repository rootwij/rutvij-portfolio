import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { scrollStore } from '../lib/scrollStore'

// A black monolith: a near-opaque dark slab wrapped in faint wireframe edges.
// It bobs and rotates almost imperceptibly and drifts with the pointer.
function Monolith({
  position,
  rotation = [0, 0, 0],
  size = [1.1, 5, 0.28],
  edgeColor = '#39424e',
  edgeOpacity = 0.5,
  floatAmp = 0.35,
  floatSpeed = 0.25,
  rotSpeed = 0.02,
  phase = 0,
  parallax = 0.4,
}) {
  const ref = useRef()
  const edges = useMemo(
    () => new THREE.EdgesGeometry(new THREE.BoxGeometry(...size)),
    [size]
  )
  const baseY = position[1]

  useFrame((state, delta) => {
    const g = ref.current
    if (!g) return
    const t = state.clock.elapsedTime
    g.position.y = baseY + Math.sin(t * floatSpeed + phase) * floatAmp
    g.rotation.y += delta * rotSpeed
    const tx = position[0] + scrollStore.mouseX * parallax
    g.position.x += (tx - g.position.x) * 0.03
  })

  return (
    <group ref={ref} position={position} rotation={rotation}>
      <mesh>
        <boxGeometry args={size} />
        <meshBasicMaterial color="#080a0e" transparent opacity={0.55} />
      </mesh>
      <lineSegments geometry={edges}>
        <lineBasicMaterial
          color={edgeColor}
          transparent
          opacity={edgeOpacity}
          depthWrite={false}
        />
      </lineSegments>
    </group>
  )
}

// A faint wireframe object — the archive's centerpiece artifact, turning slowly.
function WireframeObject() {
  const ref = useRef()
  const geom = useMemo(() => new THREE.IcosahedronGeometry(1.35, 1), [])
  const edges = useMemo(() => new THREE.EdgesGeometry(geom), [geom])

  useFrame((state, delta) => {
    const g = ref.current
    if (!g) return
    g.rotation.y += delta * 0.05
    g.rotation.x += delta * 0.018
    const t = state.clock.elapsedTime
    g.position.y = 1.4 + Math.sin(t * 0.22) * 0.3
  })

  return (
    <group ref={ref} position={[-2.4, 1.4, -8]}>
      <lineSegments geometry={edges}>
        <lineBasicMaterial color="#5c7f7b" transparent opacity={0.32} depthWrite={false} />
      </lineSegments>
      <mesh geometry={geom}>
        <meshBasicMaterial color="#0a1110" transparent opacity={0.4} />
      </mesh>
    </group>
  )
}

// Asymmetric arrangement — nothing is centered or mirrored.
export default function Monoliths() {
  return (
    <group>
      <Monolith
        position={[-6.4, -0.4, -5]}
        rotation={[0, 0.34, 0.02]}
        size={[1.1, 5.6, 0.28]}
        phase={0.6}
        floatSpeed={0.22}
      />
      <Monolith
        position={[8.2, 1.4, -11]}
        rotation={[0, -0.5, -0.015]}
        size={[1.5, 7.2, 0.32]}
        edgeOpacity={0.38}
        floatAmp={0.5}
        floatSpeed={0.17}
        phase={2.1}
        parallax={0.7}
      />
      <Monolith
        position={[3.6, -2.6, -2.4]}
        rotation={[0, 0.8, 0.03]}
        size={[0.66, 3.0, 0.2]}
        edgeColor="#4a5560"
        floatAmp={0.28}
        floatSpeed={0.3}
        phase={4.0}
        parallax={0.25}
      />
      <WireframeObject />
    </group>
  )
}
