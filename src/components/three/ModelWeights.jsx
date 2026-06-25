import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Icosahedron, Float } from '@react-three/drei'

// Centerpiece: a slowly rotating, glowing wireframe icosahedron = "The Model Weights".
export default function ModelWeights() {
  const ref = useRef()
  useFrame((_, dt) => {
    if (!ref.current) return
    ref.current.rotation.y += dt * 0.15
    ref.current.rotation.x += dt * 0.04
  })
  return (
    <Float speed={1.2} rotationIntensity={0} floatIntensity={1.4}>
      <group ref={ref}>
        <Icosahedron args={[1.7, 1]}>
          <meshBasicMaterial color="#22d3ee" wireframe transparent opacity={0.85} />
        </Icosahedron>
        <Icosahedron args={[1.15, 0]}>
          <meshBasicMaterial color="#34d399" wireframe transparent opacity={0.5} />
        </Icosahedron>
        <pointLight color="#22d3ee" intensity={2.5} distance={12} />
      </group>
    </Float>
  )
}
