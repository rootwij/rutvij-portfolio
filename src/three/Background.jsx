import { Suspense, useEffect, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import Starfield from './Starfield'
import Monoliths from './Monoliths'
import CameraDirector from './CameraDirector'

// Fixed, click-through WebGL atmosphere that lives behind every section.
// Pauses rendering when the tab is hidden to spare the GPU and battery.
export default function Background() {
  const [frameloop, setFrameloop] = useState('always')

  useEffect(() => {
    const onVis = () => setFrameloop(document.hidden ? 'never' : 'always')
    document.addEventListener('visibilitychange', onVis)
    return () => document.removeEventListener('visibilitychange', onVis)
  }, [])

  return (
    <div className="pointer-events-none fixed inset-0 z-0" aria-hidden>
      <Canvas
        dpr={[1, 1.75]}
        frameloop={frameloop}
        gl={{ antialias: true, powerPreference: 'high-performance', alpha: false }}
        camera={{ position: [0, 0.6, 13], fov: 38, near: 0.1, far: 90 }}
      >
        <color attach="background" args={['#060708']} />
        <fog attach="fog" args={['#060708', 9, 36]} />
        <ambientLight intensity={0.5} />
        <Suspense fallback={null}>
          <Starfield />
          <Monoliths />
        </Suspense>
        <CameraDirector />
      </Canvas>

      {/* Atmospheric darkening so type never fights the particle field. */}
      <div className="atmos-vignette pointer-events-none absolute inset-0" />
    </div>
  )
}
