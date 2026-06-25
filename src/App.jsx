import { lazy, Suspense, useState } from 'react'
import { AnimatePresence } from 'framer-motion'

import useLenis from './lib/useLenis'
import Loader from './components/Loader'
import Nav from './components/Nav'

import Initialize from './sections/Initialize'
import Archives from './sections/Archives'
import Experiments from './sections/Experiments'
import ResearchLog from './sections/ResearchLog'
import Timeline from './sections/Timeline'
import Signal from './sections/Signal'

// The WebGL atmosphere is heavy (Three.js); load it lazily so the content and
// loader paint immediately and the 3D fades in once ready.
const Background = lazy(() => import('./three/Background'))

export default function App() {
  const [loaded, setLoaded] = useState(false)
  useLenis()

  return (
    <div className="grain relative min-h-screen bg-space text-ice">
      <Suspense fallback={null}>
        <Background />
      </Suspense>

      <AnimatePresence>
        {!loaded && <Loader key="loader" onComplete={() => setLoaded(true)} />}
      </AnimatePresence>

      <Nav visible={loaded} />

      <main className="relative z-10">
        <Initialize ready={loaded} />
        <Archives />
        <Experiments />
        <ResearchLog />
        <Timeline />
        <Signal />
      </main>
    </div>
  )
}
