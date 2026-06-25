// Shared cinematic motion language. Long durations, soft expo-out settle, no
// bounce or spring overshoot anywhere. Every section pulls from these.

export const EASE = [0.16, 1, 0.3, 1] // expo-out — glides in, settles softly
export const EASE_IN_OUT = [0.65, 0, 0.35, 1]

// In-view trigger config: reveal once, a little before fully on screen.
export const viewport = { once: true, margin: '-10% 0px -10% 0px' }

export const fadeUp = {
  hidden: { opacity: 0, y: 36, filter: 'blur(8px)' },
  show: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 1.2, ease: EASE },
  },
}

export const fadeUpSmall = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 1, ease: EASE } },
}

export const fadeIn = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 1.6, ease: EASE } },
}

export const riseIn = {
  hidden: { opacity: 0, y: 60 },
  show: { opacity: 1, y: 0, transition: { duration: 1.4, ease: EASE } },
}

// Container that releases children sequentially with generous spacing.
export const stagger = (staggerChildren = 0.14, delayChildren = 0.05) => ({
  hidden: {},
  show: { transition: { staggerChildren, delayChildren } },
})

// Heavily damped spring — settles without overshoot. Used for cursor tilt.
export const calmSpring = { stiffness: 90, damping: 28, mass: 0.7 }
