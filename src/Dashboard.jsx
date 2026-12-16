import { ChartColumn, Factory, LayoutDashboard, ScanLine, Users, Utensils, LayoutGrid } from 'lucide-react'
import { BrandLockup } from './BrandLogo'
import ProductCapture from './ProductCapture'
import { useI18n } from './i18n'
import './dashboard.css'

const pages = [
  ['pulse', LayoutDashboard], ['scan', ScanLine], ['production', Factory],
  ['analysis', ChartColumn], ['organisation', Users], ['room', Utensils],
]

export default function Dashboard({view,show}) {
  const { t } = useI18n()
  return <section className="preview" id="platform" tabIndex="-1" aria-label={t.overview}>
    <div className="glass-frame">
      <div className="studio-desk">
        <aside>
          <BrandLockup/>
          <div role="group" aria-label={t.overview}>
            {pages.map(([key,Icon])=>
              <button type="button" aria-pressed={view===key} onClick={()=>show(key)} key={key}>
                <Icon size={18}/>{t.areaLabels[key]}
              </button>)}
          </div>
        </aside>
        <div className="desk-content">
          <div className="desk-title"><h2>{t.shots[view][0]}</h2>
            <a href="/features.html"><LayoutGrid size={15}/>{t.modules}</a>
          </div>
          <ProductCapture view={view} priority/>
        </div>
        <div className="aperture" aria-hidden="true"><div/></div>
      </div>
    </div>
    <p aria-live="polite">{t.shots[view][1]}</p>
  </section>
}
