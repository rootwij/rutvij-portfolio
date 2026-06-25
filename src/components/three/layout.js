// Fixed spatial layout for the "Latent Space" scene.
// The 4 monoliths orbit the central Model Weights in a wide semi-circle, each
// rotated to face OUTWARD so the deep-dive camera (parked further out along the
// same radial) reads its face head-on.

export const ORBIT_RADIUS = 6.4 // monolith distance from center
export const FOCUS_DISTANCE = 5.6 // camera standoff from a slab during deep-dive
const ARC = Math.PI * 0.8 // total angular spread of the semi-circle (~144deg)

// HTML face sizing knob. drei <Html transform>: LOWER value = LARGER panel.
// Tune this single constant if the floating UI panels read too big/small.
export const FACE_DF = 4

export const DEFAULT_CAM = [0, 1.6, 14]
export const ORIGIN = [0, 0, 0]

const NODES = [
  { id: 'rl', title: 'Space Invaders RL Agent' },
  { id: 'vision', title: 'Zero-Shot Vision & Inpainting' },
  { id: 'ngram', title: 'N-Gram Semantic Perplexity' },
  { id: 'safety', title: 'Uplifty AI — Glass Box Safety Gate' },
]

export const MONOLITHS = NODES.map((m, i, arr) => {
  const t = arr.length === 1 ? 0.5 : i / (arr.length - 1)
  const a = -ARC / 2 + t * ARC
  const sin = Math.sin(a)
  const cos = Math.cos(a)
  return {
    ...m,
    index: i,
    angle: a,
    position: [sin * ORBIT_RADIUS, 0, cos * ORBIT_RADIUS],
    rotation: [0, a, 0], // local +Z points radially outward
    camPos: [sin * (ORBIT_RADIUS + FOCUS_DISTANCE), 0.4, cos * (ORBIT_RADIUS + FOCUS_DISTANCE)],
    lookAt: [sin * ORBIT_RADIUS, 0, cos * ORBIT_RADIUS],
  }
})
