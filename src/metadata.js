const keys = {
  home:['homeMeta','homeIntro'], overview:['scopeMeta','startDesc'],
  pricing:['pricingMeta','pricingDesc'], network:['networkMeta','networkDesc'],
  solutions:['solutionsMeta','solutionsDesc'], contact:['contactMeta','contactDesc'],
  einvoicing:['eiMeta','eiDesc'], privacy:['privacyMeta','privacyDesc'], terms:['termsMeta','termsDesc'],
}

export function pageMeta({kind, area, id, index}, t, article) {
  const tagged = (title, description) => [title+' | Agent71', description]
  switch(kind) {
    case 'guide': return [article.title, article.description]
    case 'cabinets': case 'migration': return [t[kind].title, t[kind].description]
    case 'team': return tagged(t.solutions+' · '+t.teams[index], t.teamDescriptions?.[index] ?? t.scenarios[index])
    case 'area': return tagged(t.families[area], t.areaDescriptions?.[area] ?? t.featureTeaser[area])
    case 'feature': return tagged(t.catalog[id][0], t.featureDescriptions?.[id] ?? t.catalog[id][1])
    case 'catalog': return tagged(t.catalogLink, t.catalogNote)
    case 'faq': return tagged(t.faq, t.faqDesc)
    case 'simulation': return tagged(t.tryTitle+' '+t.tryAccent, t.scopeDesc)
    default: return keys[kind].map(key=>t[key])
  }
}
