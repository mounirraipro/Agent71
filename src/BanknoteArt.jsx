const ARTWORK = {
  city: '/art/agent71-city-purple.webp',
  sea: '/art/agent71-sea-blue.webp',
}

export default function BanknoteArt({ variant, className = '' }) {
  const source = ARTWORK[variant]

  if (!source) return null

  return (
    <div className={`currency-art currency-art--${variant} ${className}`} aria-hidden="true">
      <img src={source} alt="" width="1672" height="940" decoding="async" loading={variant === 'sea' ? 'lazy' : 'eager'} />
    </div>
  )
}
