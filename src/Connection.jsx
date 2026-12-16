import { useState } from 'react'
import { Check, Factory, FileText, Hotel, Pause, Play } from 'lucide-react'
import { useI18n } from './i18n'

export default function Connection() {
  const { t } = useI18n()
  const [paused,pause] = useState(false)
  const [supplier,customer,sent,accepted,description] = t.networkExchange
  return <div className={'connection'+(paused?' paused':'')}>
    <div role="img" aria-label={description} className="crossing" dir="ltr">
      <div className="company"><Factory/><strong>Atelier Anfa</strong><span dir="auto">{supplier}</span></div>
      <div className="route">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" fill="none" aria-hidden="true">
          <path d="M0 50 Q50 -27 100 50" stroke="#ffe2ab"/>
          <path d="M100 50 Q50 127 0 50" stroke="#8dffce"/>
        </svg>
        <div className="packet outward"><FileText size={19}/></div>
        <div className="packet return"><Check size={20}/></div>
        <div className="receipt">
          <span dir="auto">{sent}</span>
          <span dir="auto">{accepted}</span>
        </div>
      </div>
      <div className="company"><Hotel/><strong>Riad Atlas</strong><span dir="auto">{customer}</span></div>
    </div>
    <button className="crossing-control" type="button" aria-label={paused?t.play:t.pause} onClick={()=>pause(!paused)}>
      {paused?<Play size={16}/>:<Pause size={16}/>}
    </button>
  </div>
}
