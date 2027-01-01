export const groups = {
  commercial: ['crm','quotes','history','subscriptions','pos','clients','products','invoices'],
  operations: ['purchasing','scanner','stock','manufacturing','delivery'],
  finance: ['finance','payments','reports','bank','books','assets','tax'],
  people: ['hr','planning','appointments'],
  partners: ['network','exchanges','calls','mandate'],
  workspace: ['pulse','activity','personal','orbite','approvals','intelligence','documents','data','roles','support','referrals'],
}
export const teamIds = ['commercial','operations','finance','people']
export const teamPath = key => '/teams/'+key
export const featurePath = key => key==='network' ? '/network' : '/features/'+key
export const areaPath = key => '/areas/'+key
export const guidePaths = [
  "/livraison-partielle-reste-a-livrer",
  "/suivi-encaissements-clients",
  "/ecart-de-caisse",
  "/devis-vers-facture",
  "/erp-distributeurs-maroc",
  "/erp-prestataires-services",
  "/erp-cabinets-comptables",
  "/erp-commerce-restaurant"
]
export const pages = {
  '/':{kind:'home'},
  '/contact':{kind:'contact'},
  '/network':{kind:'network'},
  '/solutions':{kind:'solutions'},
  '/terms':{kind:'terms'},
  '/privacy':{kind:'privacy'},
  '/pricing':{kind:'pricing'},
  '/einvoicing':{kind:'einvoicing'},
  '/start':{kind:'overview'},
  '/features':{kind:'catalog'},
  '/simulation':{kind:'simulation'},
  '/faq':{kind:'faq'},
  '/cabinets':{kind:'cabinets'},
  '/migration':{kind:'migration'},
}
guidePaths.forEach((path,index)=>{ pages[path]={kind:'guide',index} })
for (const [area,items] of Object.entries(groups)) {
  pages[areaPath(area)]={kind:'area',area}
  for(const id of items) if(id!=='network') pages[featurePath(id)]={kind:'feature',area,id}
}
teamIds.forEach((id,index)=>{ pages[teamPath(id)]={kind:'team',id,index} })
