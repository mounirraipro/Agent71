import { createRoot, hydrateRoot } from 'react-dom/client'
import { site, loadPage } from './Site'
import { areaPath, featurePath, groups } from './routes'

const family = new URLSearchParams(location.search).get('family')
const legacy = {
  '#try':'/simulation', '#production':featurePath('manufacturing'), '#pulse':featurePath('pulse'),
  '#scan':featurePath('scanner'), '#cafe':featurePath('pos'),
  '#modules':Object.hasOwn(groups,family)?areaPath(family):'/features'
}
if (location.pathname==='/start' && legacy[location.hash]) location.replace(legacy[location.hash])
else {
  const el = document.getElementById('root')
  const tree = site(await loadPage(location.pathname))
  if (el.hasChildNodes()) hydrateRoot(el, tree)
  else createRoot(el).render(tree)
}
