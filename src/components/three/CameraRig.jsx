import { useEffect, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Vector3 } from 'three'
import { MONOLITHS, DEFAULT_CAM, ORIGIN } from './layout.js'

const tmpPos = new Vector3()
const tmpTarget = new Vector3()
const defCam = new Vector3(...DEFAULT_CAM)
const origin = new Vector3(...ORIGIN)

// Drives the camera between free-orbit and a "deep dive" framed on one monolith.
// While animating we disable OrbitControls and lerp position + target ourselves;
// when settled back home we re-enable orbit so the user takes over cleanly.
export default function CameraRig({ controls, focus }) {
  const mode = useRef('idle') // 'idle' | 'focus' | 'return'

  useEffect(() => {
    mode.current = focus !== null ? 'focus' : 'return'
  }, [focus])

  useFrame((state, dt) => {
    const c = controls.current
    if (!c) return
    const a = 1 - Math.exp(-5 * dt) // frame-rate independent smoothing

    if (mode.current === 'focus' && focus !== null) {
      const m = MONOLITHS[focus]
      c.enabled = false
      state.camera.position.lerp(tmpPos.set(...m.camPos), a)
      c.target.lerp(tmpTarget.set(...m.lookAt), a)
      c.update()
    } else if (mode.current === 'return') {
      c.enabled = false
      state.camera.position.lerp(defCam, a)
      c.target.lerp(origin, a)
      c.update()
      if (state.camera.position.distanceTo(defCam) < 0.1) {
        mode.current = 'idle'
        c.enabled = true
      }
    }
  })

  return null
}
