import { Boxes, BriefcaseBusiness, Landmark, Network, SlidersHorizontal, Store } from 'lucide-react'

import { groups } from './routes'

const icons={commercial:Store,operations:Boxes,finance:Landmark,people:BriefcaseBusiness,partners:Network,workspace:SlidersHorizontal}
export const families = Object.entries(groups).map(([id,items])=>[id,icons[id],items])
export const featureCount = families.reduce((sum, [, , items]) => sum + items.length, 0)
export const exploreLabel = t => t.exploreFeatures.replace('{count}', featureCount)
