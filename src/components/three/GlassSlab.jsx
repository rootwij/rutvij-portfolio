import { RoundedBox, MeshTransmissionMaterial, Edges } from '@react-three/drei'

// Glass-like project slab. Swap MeshTransmissionMaterial -> meshPhysicalMaterial
// (transmission, transparent, roughness) if you need to reclaim GPU on weak hardware.
export default function GlassSlab({
  width = 3.6,
  height = 4.6,
  depth = 0.28,
  accent = '#22d3ee',
  onClick,
  onPointerOver,
  onPointerOut,
}) {
  return (
    <RoundedBox
      args={[width, height, depth]}
      radius={0.12}
      smoothness={4}
      onClick={(e) => {
        e.stopPropagation()
        onClick?.(e)
      }}
      onPointerOver={(e) => {
        e.stopPropagation()
        document.body.style.cursor = 'pointer'
        onPointerOver?.(e)
      }}
      onPointerOut={(e) => {
        document.body.style.cursor = 'auto'
        onPointerOut?.(e)
      }}
    >
      <MeshTransmissionMaterial
        samples={4}
        resolution={256}
        thickness={0.7}
        roughness={0.22}
        transmission={1}
        ior={1.25}
        chromaticAberration={0.05}
        anisotropy={0.1}
        distortion={0.1}
        distortionScale={0.2}
        temporalDistortion={0.1}
        color="#0b1220"
        attenuationColor={accent}
        attenuationDistance={2.4}
      />
      <Edges threshold={15} color={accent} />
    </RoundedBox>
  )
}
