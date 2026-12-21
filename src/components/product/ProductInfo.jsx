import StockBadge from '../common/StockBadge'
import { getVisibleAttributes } from '../../utils/catalog'
import { formatRupiah } from '../../utils/currency'

export default function ProductInfo({ product }) {
  const attributes = getVisibleAttributes(product)
  const isPlant = product.category === 'Tanaman' && product.care

  return (
    <div className="product-info">
      <p className="product-info__meta">
        <span>{product.category}</span>
        {' · '}
        <span>{product.type}</span>
      </p>

      <h1 id="product-heading">{product.name}</h1>

      <p className="product-info__price">{formatRupiah(product.price)}</p>

      <StockBadge product={product} />

      <p className="product-info__description">{product.description}</p>

      <dl className="product-info__specs">
        {product.size ? (
          <div>
            <dt>Ukuran</dt>
            <dd>{product.size}</dd>
          </div>
        ) : null}
        {attributes.map(({ label, value }) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>

      {isPlant ? (
        <section className="product-info__care" aria-labelledby="care-heading">
          <h2 id="care-heading">Panduan Perawatan</h2>
          <dl className="product-info__specs">
            {product.care.difficulty ? (
              <div>
                <dt>Tingkat perawatan</dt>
                <dd>{product.care.difficulty}</dd>
              </div>
            ) : null}
            {product.care.lightRequirement ? (
              <div>
                <dt>Kebutuhan cahaya</dt>
                <dd>{product.care.lightRequirement}</dd>
              </div>
            ) : null}
            {product.care.wateringFrequency ? (
              <div>
                <dt>Frekuensi siram</dt>
                <dd>{product.care.wateringFrequency}</dd>
              </div>
            ) : null}
            {product.care.placement ? (
              <div>
                <dt>Penempatan</dt>
                <dd>{product.care.placement}</dd>
              </div>
            ) : null}
          </dl>
        </section>
      ) : null}
    </div>
  )
}
