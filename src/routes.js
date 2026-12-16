export const groups = {
  commercial: ['crm','quotes','history','subscriptions','pos','clients','products','invoices'],
  operations: ['purchasing','scanner','stock','manufacturing','delivery'],
  finance: ['finance','payments','reports','bank','books','assets','tax'],
  people: ['hr','planning','appointments'],
  partners: ['network','exchanges','calls','mandate'],
  workspace: ['pulse','activity','personal','orbite','approvals','intelligence','documents','data','roles','support','referrals'],
}
export const teamIds = ['commercial','operations','finance','people']
export const teamPath = key => '/teams/'+key+'.html'
export const featurePath = key => key==='network' ? '/network.html' : '/features/'+key+'.html'
export const areaPath = key => '/areas/'+key+'.html'
export const pages = {
  '/features.html':{kind:'catalog'},
  '/simulation.html':{kind:'simulation'},
  '/faq.html':{kind:'faq'},
}
for (const [area,items] of Object.entries(groups)) {
  pages[areaPath(area)]={kind:'area',area}
  for(const id of items) if(id!=='network') pages[featurePath(id)]={kind:'feature',area,id}
}
teamIds.forEach((id,index)=>{ pages[teamPath(id)]={kind:'team',id,index} })

export function pageMeta(route,t) {
  switch(route?.kind) {
    case 'team':return [t.teams[route.index],t.scenarios[route.index]]
    case 'feature':return t.catalog[route.id].slice(0,2)
    case 'area':return [t.families[route.area],t.featureTeaser[route.area]]
    case 'catalog':return [t.catalogLink,t.catalogNote]
    case 'simulation':return [t.tryTitle+' '+t.tryAccent,t.scopeDesc]
    case 'faq':return [t.faq,t.answers[0][1]]
  }
}
