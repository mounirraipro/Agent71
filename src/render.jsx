import { renderToString } from 'react-dom/server'
import { site, loadPage } from './Site'
import { pageMeta } from './metadata'
import fr from './fr.json'

export async function render(path) {
  const page = await loadPage(path)
  return { html:renderToString(site(page)), meta:pageMeta(page.route,fr,page.article) }
}
