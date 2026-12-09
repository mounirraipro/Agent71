import { useLayoutEffect } from 'react'

// Browser fragment navigation can run before Vite mounts the React entry point.
// Align once the chosen locale and fonts have established the document height.
export function useInitialFragment() {
  useLayoutEffect(() => {
    const fragment = window.location.hash
    if (!fragment) return undefined
    const target = document.getElementById(fragment.slice(1))
    if (!target) return undefined
    let active = true
    const align = () => {
      if (active && location.hash === fragment) target.scrollIntoView({ behavior: 'instant', block: 'start' })
    }
    align()
    document.fonts.ready.then(align)
    return () => { active = false }
  }, [])
}
