import { useEffect, useRef } from 'react'

// Only the decorative material tracks scroll. Text, controls and screenshots stay in flow.
export function useStoryMotion() {
  const ref = useRef(null)
  useEffect(() => {
    const root = ref.current
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    const material = root.querySelector('[data-parallax]')
    let stop = () => {}
    function configure() {
      stop()
      stop = () => {}
      if (preference.matches || !window.IntersectionObserver) return
      const reveals = root.querySelectorAll('[data-reveal]')
      const observer = new IntersectionObserver(entries => {
        for (const entry of entries) if (entry.isIntersecting) {
          entry.target.classList.add('arrived')
          observer.unobserve(entry.target)
        }
      }, { threshold: 0.12 })
      reveals.forEach(el => observer.observe(el))
      let frame = 0
      const update = () => {
        frame = 0
        if (material) material.style.setProperty('--drift', Math.min(Math.max(window.scrollY, 0) * .12, 72) + 'px')
      }
      const scroll = () => { if (!frame && material) frame = requestAnimationFrame(update) }
      update()
      if (material) window.addEventListener('scroll', scroll, { passive: true })
      stop = () => {
        observer.disconnect()
        window.removeEventListener('scroll', scroll)
        cancelAnimationFrame(frame)
        material?.style.removeProperty('--drift')
        reveals.forEach(el => el.classList.remove('arrived'))
      }
    }
    configure()
    preference.addEventListener('change', configure)
    return () => { stop(); preference.removeEventListener('change', configure) }
  }, [])
  return ref
}
