import { Link } from 'react-router-dom'

import { formatRupiah } from '../../utils/currency'
import ProductImage from '../common/ProductImage'
import QuantityControl from '../common/QuantityControl'

export default function CartItem({ item, onUpdateQuantity, onRemove }) {
  const isUnavailable = item.status === 'missing' || item.status === 'out_of_stock'
  const maxQuantity = Math.max(item.stock ?? 1, 1)
  const subtotal = item.price * item.quantity

  return (
    <li className="cart-item" aria-label={item.name}>
      <div className="cart-item__media">
        <ProductImage images={item.image ? [item.image] : []} alt={item.name} />
      </div>

      <div className="cart-item__info">
        <Link className="cart-item__name" to={`/product/${item.productId}`}>
          {item.name}
        </Link>
        <div className="cart-item__price-row">
          <span className="cart-item__quantity">x{item.quantity}</span>
          <p className="cart-item__price">{formatRupiah(item.price)}</p>
        </div>
        <p className="cart-item__subtotal">Subtotal: {formatRupiah(subtotal)}</p>
        {item.issue ? (
          <p className="cart-item__issue">{item.issue.message}</p>
        ) : null}
      </div>

      <div className="cart-item__actions">
        {!isUnavailable ? (
          <QuantityControl
            value={item.quantity}
            min={1}
            max={maxQuantity}
            showValue={false}
            onChange={(next) => onUpdateQuantity(item.productId, next)}
          />
        ) : null}

        {item.status === 'excess_quantity' ? (
          <button
            type="button"
            className="cta-secondary cart-item__adjust"
            onClick={() => onUpdateQuantity(item.productId, item.stock)}
          >
            Sesuaikan jumlah {item.name} ke {item.stock}
          </button>
        ) : null}

        <button
          type="button"
          className="cart-item__remove"
          aria-label={`Hapus ${item.name} dari keranjang`}
          onClick={() => onRemove(item.productId)}
        >
          Hapus
        </button>
      </div>
    </li>
  )
}
