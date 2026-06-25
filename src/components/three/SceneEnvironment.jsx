import { Environment, Lightformer } from '@react-three/drei'

// Self-contained image-based lighting (no network HDR fetch) so the glass
// slabs have colored highlights to refract.
export default function SceneEnvironment() {
  return (
    <Environment resolution={256} frames={1}>
      <Lightformer intensity={2.2} color="#22d3ee" position={[-6, 3, -4]} scale={[10, 10, 1]} />
      <Lightformer intensity={2.2} color="#34d399" position={[6, -3, -2]} scale={[10, 10, 1]} />
      <Lightformer intensity={1.2} color="#e2e8f0" position={[0, 6, 4]} scale={[12, 3, 1]} />
    </Environment>
  )
}
