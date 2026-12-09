import { Maximize2 } from 'lucide-react'
import { useI18n } from './i18n'

const views = {
  activity: { width: 1318, height: 524, phone: [360, 619] },
  stock: { width: 1108, height: 390 },
  cheques: { width: 1090, height: 480, phone: [322, 419] },
}

export default function ProductCapture({ view }) {
  const { t } = useI18n()
  const { width, height, phone } = views[view]
  const src = '/product/' + view + '.webp'
  const [title, description] = t.captures[view]

  return <figure className={'product-capture capture-' + view}>
    <figcaption><strong>{title}</strong><span>{t.captureSource}</span></figcaption>
    <a className="screen-link" href={src} aria-label={t.enlarge + ' · ' + title}>
      <picture>
        {phone && <source media="(max-width: 560px)" srcSet={'/product/' + view + '-phone.webp'} width={phone[0]} height={phone[1]} />}
        <img src={src} alt={description} width={width} height={height} decoding="async" loading={view === 'activity' ? 'eager' : 'lazy'} />
      </picture>
      <span className="enlarge"><Maximize2 aria-hidden="true" />{t.enlarge}</span>
    </a>
  </figure>
}
