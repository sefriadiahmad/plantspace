import { getStockLabel, isPurchasable } from '../../utils/catalog'

export default function StockBadge({ product }) {
  const available = isPurchasable(product)

  return (
    <span className={available ? 'stock-badge stock-badge--available' : 'stock-badge stock-badge--unavailable'}>
      <svg aria-hidden="true" viewBox="0 0 16 16" width="16" height="16">
        {available ? <circle cx="8" cy="8" r="3" fill="currentColor" /> : <path d="M3 8h10" stroke="currentColor" strokeWidth="2" />}
      </svg>
      {getStockLabel(product)}
    </span>
  )
}
