import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { scrollStore } from '../lib/scrollStore'

// Slow, cinematic camera. As the page scrolls (progress 0..1) the camera dollies
// gently inward and arcs sideways; the pointer adds a soft parallax offset.
// Everything is lerped toward its target so motion always eases, never snaps.
export default function CameraDirector() {
  const target = useRef(new THREE.Vector3(0, 0.6, 13))
  const look = useRef(new THREE.Vector3(0, 0.2, 0))
  const lookTarget = useRef(new THREE.Vector3(0, 0.2, 0))

  useFrame((state, delta) => {
    const p = scrollStore.progress
    const mx = scrollStore.mouseX
    const my = scrollStore.mouseY

    // Parametric path — a wide, slow arc that pushes in over the scroll.
    target.current.set(
      Math.sin(p * Math.PI) * 2.7 + mx * 0.8,
      0.7 - p * 1.6 - my * 0.45,
      13 - p * 8.2
    )
    lookTarget.current.set(
      Math.sin(p * Math.PI) * -1.4 + mx * 0.35,
      0.25 - p * 0.7,
      -2
    )

    // Frame-rate aware damping toward the targets (soft settle, no overshoot).
    const k = 1 - Math.pow(0.0016, delta)
    state.camera.position.lerp(target.current, k * 0.9)
    look.current.lerp(lookTarget.current, k * 0.9)
    state.camera.lookAt(look.current)
  })

  return null
}
