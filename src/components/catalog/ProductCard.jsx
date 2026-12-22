import { Link } from 'react-router-dom'

import { useCart } from '../../context/CartContext'
import { useToast } from '../../context/ToastContext'
import { isPurchasable } from '../../utils/catalog'
import { formatRupiah } from '../../utils/currency'
import ProductImage from '../common/ProductImage'
import StockBadge from '../common/StockBadge'

export default function ProductCard({ product }) {
  const { addItem } = useCart()
  const { showToast } = useToast()
  const available = isPurchasable(product)

  return (
    <article className="product-card">
      <Link to={`/product/${product.id}`}>
        <ProductImage images={product.images} alt={product.name} />
        <h2>{product.name}</h2>
      </Link>
      <p>{product.category} · {product.type}</p>
      <p className="product-card__price">{formatRupiah(product.price)}</p>
      <StockBadge product={product} />
      <button
        type="button"
        className="product-card__add"
        disabled={!available}
        aria-label={`Tambah ${product.name} ke keranjang`}
        onClick={() => {
          addItem(product, 1)
          showToast(`${product.name} ditambahkan ke keranjang.`)
        }}
      >
        Tambah +
      </button>
    </article>
  )
}
