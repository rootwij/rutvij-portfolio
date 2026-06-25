import { useRef } from 'react'
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useMotionTemplate,
} from 'framer-motion'
import { calmSpring } from '../lib/motion'

// A glass panel that floats and tilts gently toward the cursor, with a soft
// teal sheen that tracks the pointer. Motion is critically damped — it eases,
// never bounces. Always wraps content in a 3D-perspective context.
export default function TiltCard({
  children,
  className = '',
  intensity = 4,
  sheen = true,
  ...rest
}) {
  const ref = useRef(null)
  const mx = useMotionValue(0) // -0.5..0.5 within the card
  const my = useMotionValue(0)

  const rotX = useSpring(useTransform(my, [-0.5, 0.5], [intensity, -intensity]), calmSpring)
  const rotY = useSpring(useTransform(mx, [-0.5, 0.5], [-intensity, intensity]), calmSpring)
  const lift = useSpring(useMotionValue(0), calmSpring)

  const gx = useTransform(mx, [-0.5, 0.5], ['12%', '88%'])
  const gy = useTransform(my, [-0.5, 0.5], ['8%', '92%'])
  const sheenBg = useMotionTemplate`radial-gradient(440px circle at ${gx} ${gy}, rgba(111,155,151,0.10), transparent 62%)`

  function onMove(e) {
    const r = ref.current?.getBoundingClientRect()
    if (!r) return
    mx.set((e.clientX - r.left) / r.width - 0.5)
    my.set((e.clientY - r.top) / r.height - 0.5)
  }
  function onEnter() {
    lift.set(-6)
  }
  function onLeave() {
    mx.set(0)
    my.set(0)
    lift.set(0)
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      style={{
        rotateX: rotX,
        rotateY: rotY,
        y: lift,
        transformPerspective: 1400,
        transformStyle: 'preserve-3d',
      }}
      className={`group relative ${className}`}
      {...rest}
    >
      {sheen && (
        <motion.span
          aria-hidden
          className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:opacity-100"
          style={{ background: sheenBg }}
        />
      )}
      {children}
    </motion.div>
  )
}
