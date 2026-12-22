import StockBadge from '../common/StockBadge'
import { getVisibleAttributes } from '../../utils/catalog'
import { formatRupiah } from '../../utils/currency'

function CareIcon({ kind }) {
  const props = {
    width: 18,
    height: 18,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.75,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': 'true',
  }

  if (kind === 'difficulty') {
    return (
      <svg {...props}>
        <path d="M12 22v-9" />
        <path d="M12 13C12 8 16 4 21 4c0 5-4 9-9 9Z" />
        <path d="M12 16c0-4-3.5-7-8-7 0 4.5 3.5 7 8 7Z" />
      </svg>
    )
  }

  if (kind === 'light') {
    return (
      <svg {...props}>
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
      </svg>
    )
  }

  if (kind === 'water') {
    return (
      <svg {...props}>
        <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" />
      </svg>
    )
  }

  return (
    <svg {...props}>
      <path d="M3 10.5L12 3l9 7.5" />
      <path d="M5 9.5V20h14V9.5" />
      <path d="M9.5 20v-6h5v6" />
    </svg>
  )
}

export default function ProductInfo({ product }) {
  const attributes = getVisibleAttributes(product)
  const isPlant = product.category === 'Tanaman' && product.care
  const careItems = isPlant
    ? [
        { key: 'difficulty', label: 'Tingkat perawatan', value: product.care.difficulty },
        { key: 'light', label: 'Kebutuhan cahaya', value: product.care.lightRequirement },
        { key: 'water', label: 'Frekuensi siram', value: product.care.wateringFrequency },
        { key: 'placement', label: 'Penempatan', value: product.care.placement },
      ].filter((item) => Boolean(item.value))
    : []

  return (
    <div className="product-info">
      <header className="product-info__header">
        <p className="product-info__meta">
          <span>{product.category}</span>
          <span aria-hidden="true">·</span>
          <span>{product.type}</span>
        </p>

        <h1 id="product-heading">{product.name}</h1>

        <div className="product-info__price-row">
          <p className="product-info__price">{formatRupiah(product.price)}</p>
          <StockBadge product={product} />
        </div>
      </header>

      <p className="product-info__description">{product.description}</p>

      {(product.size || attributes.length > 0) ? (
        <dl className="product-info__specs">
          {product.size ? (
            <div className="product-info__spec-item">
              <dt>Ukuran</dt>
              <dd>{product.size}</dd>
            </div>
          ) : null}
          {attributes.map(({ label, value }) => (
            <div key={label} className="product-info__spec-item">
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      ) : null}

      {careItems.length > 0 ? (
        <section className="product-info__care" aria-labelledby="care-heading">
          <h2 id="care-heading">Panduan Perawatan</h2>
          <div className="product-care-grid">
            {careItems.map((item) => (
              <div key={item.key} className="product-care-card">
                <span className="product-care-card__icon">
                  <CareIcon kind={item.key} />
                </span>
                <div className="product-care-card__body">
                  <span className="product-care-card__label">{item.label}</span>
                  <span className="product-care-card__value">{item.value}</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      ) : null}
    </div>
  )
}
