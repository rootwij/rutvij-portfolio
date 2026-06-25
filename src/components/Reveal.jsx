import { motion } from 'framer-motion'
import { fadeUp, viewport } from '../lib/motion'

// Thin wrapper that reveals its children once they scroll into view, using the
// shared cinematic variants. `as` picks the underlying motion element.
export default function Reveal({
  children,
  as = 'div',
  variants = fadeUp,
  delay = 0,
  className = '',
  amount,
  ...rest
}) {
  const MotionTag = motion[as] || motion.div
  return (
    <MotionTag
      className={className}
      variants={variants}
      initial="hidden"
      whileInView="show"
      viewport={amount ? { ...viewport, amount } : viewport}
      transition={delay ? { delay } : undefined}
      {...rest}
    >
      {children}
    </MotionTag>
  )
}
