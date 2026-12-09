import { Maximize2 } from 'lucide-react'
import { useI18n } from './i18n'

const views = {
  order: { file: 'accepted-order', width: 713, height: 211 },
  activity: { file: 'activity', width: 1318, height: 524, phone: true },
  stock: { file: 'stock-detail', width: 599, height: 114 },
  cheques: { file: 'cash-detail', width: 679, height: 245 },
  network: { file: 'partner-quote', width: 468, height: 113 },
}

export default function ProductCapture({ view }) {
  const { t } = useI18n()
  const { file, width, height, phone } = views[view]
  const src = '/product/' + file + '.webp'
  const [title, description] = t.captures[view]
  return <figure className={'product-capture capture-' + view}>
    <figcaption><strong>{title}</strong><span>{t.captureSource}</span></figcaption>
    <a className="screen-link" href={src} aria-label={t.enlarge + ' · ' + title}>
      <picture>
        {phone && <source media="(max-width: 560px)" srcSet="/product/activity-phone.webp" width="360" height="619" />}
        <img src={src} alt={description} width={width} height={height} decoding="async" loading={view === 'activity' ? 'eager' : 'lazy'} />
      </picture>
      <span className="enlarge"><Maximize2 aria-hidden="true" />{t.enlarge}</span>
    </a>
  </figure>
}
