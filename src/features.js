import { Boxes, BriefcaseBusiness, Landmark, Network, SlidersHorizontal, Store } from 'lucide-react'

import capabilities from './capabilities.json'
import { groups } from './routes'

const icons={commercial:Store,operations:Boxes,finance:Landmark,people:BriefcaseBusiness,partners:Network,workspace:SlidersHorizontal}
export const families = Object.entries(groups).map(([id,items])=>[id,icons[id],items])

// A topic has its own URL. The IDs within it refer to the product atlas,
// so each customer-facing capability contributes once to the total.
export const countFeatures = topics => topics.reduce((sum,id)=>sum + Object.keys(capabilities[id]).length,0)
export const featureCount = countFeatures(Object.values(groups).flat())
export const featureNames = (id,language) => Object.values(capabilities[id]).map(item=>item[language])
export function countLabel(t, language, count) {
  const form = new Intl.PluralRules(language).select(count)
  return (t.familyCount[form] ?? t.familyCount.other).replace('{count}',count)
}
export const exploreLabel = t => t.exploreFeatures.replace('{count}', featureCount)
