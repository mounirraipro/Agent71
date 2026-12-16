import { useEffect, useRef } from 'react'

export function useStoryMotion() {
  const ref = useRef(null)
  useEffect(() => {
    const root = ref.current
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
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
      stop = () => {
        observer.disconnect()
        reveals.forEach(el => el.classList.remove('arrived'))
      }
    }
    configure()
    preference.addEventListener('change', configure)
    return () => { stop(); preference.removeEventListener('change', configure) }
  }, [])
  return ref
}
