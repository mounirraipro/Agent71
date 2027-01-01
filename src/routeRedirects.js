import { pages, teamIds, teamPath } from './routes.js'

export function redirectTarget(path, query) {
  const clean = path.replace(/\/+$/, '').replace(/\.html$/, '') || '/'
  if (clean === '/areas' || clean === '/teams') return '/features'
  if (clean === '/index') return '/'
  if (clean === '/solutions' && teamIds.includes(query.get('team'))) {
    const team = query.get('team')
    query.delete('team')
    return teamPath(team)
  }
  if (path !== clean && Object.hasOwn(pages, clean)) return clean
}

export function redirect(req, res, production) {
  const url = new URL('http://localhost' + req.url)
  const to = redirectTarget(url.pathname, url.searchParams)
  if (!to) return false
  res.writeHead(301, { Location: (production ? 'https://agent71.ma' : '') + to + url.search })
  res.end()
  return true
}
