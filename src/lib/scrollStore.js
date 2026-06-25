// Render-free store shared between the HTML layer (Lenis) and the R3F render
// loop. Reading/writing these fields never triggers a React re-render, which
// keeps the scroll-linked camera at 60fps.

export const scrollStore = {
  progress: 0, // 0..1 across the whole document
  velocity: 0, // signed scroll velocity (Lenis units)
  mouseX: 0, // -1..1, normalized pointer position
  mouseY: 0, // -1..1
  lenis: null, // Lenis instance (set by useLenis) for programmatic scrollTo
}

if (typeof window !== 'undefined') {
  let raf = 0
  let tx = 0
  let ty = 0
  // Damp the pointer so parallax never snaps.
  window.addEventListener(
    'mousemove',
    (e) => {
      tx = (e.clientX / window.innerWidth) * 2 - 1
      ty = (e.clientY / window.innerHeight) * 2 - 1
      if (!raf) {
        const tick = () => {
          scrollStore.mouseX += (tx - scrollStore.mouseX) * 0.08
          scrollStore.mouseY += (ty - scrollStore.mouseY) * 0.08
          if (
            Math.abs(tx - scrollStore.mouseX) > 0.001 ||
            Math.abs(ty - scrollStore.mouseY) > 0.001
          ) {
            raf = requestAnimationFrame(tick)
          } else {
            raf = 0
          }
        }
        raf = requestAnimationFrame(tick)
      }
    },
    { passive: true }
  )
}
