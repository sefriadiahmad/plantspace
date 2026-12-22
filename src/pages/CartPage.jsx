import { Link } from 'react-router-dom'

import CartItem from '../components/cart/CartItem'
import CartSummary from '../components/cart/CartSummary'
import { storeConfig } from '../config/store'
import { useCart } from '../context/CartContext'
import { useToast } from '../context/ToastContext'
import { useCartValidation } from '../hooks/useCartValidation'
import { useDocumentMeta } from '../hooks/useDocumentMeta'
import { getCartTotal } from '../utils/cart'
import { buildCartCheckoutMessage, buildWhatsappUrl } from '../utils/whatsapp'

export default function CartPage({ store = storeConfig }) {
  useDocumentMeta(
    'PlantSpace | Keranjang',
    'Periksa isi keranjang, validasi stok dan harga terbaru, lalu lanjutkan checkout via WhatsApp.',
  )

  const { items, itemCount, updateQuantity, removeItem } = useCart()
  const { showToast } = useToast()
  const { validation, status, retry, revalidate } = useCartValidation(items)

  const displayItems = validation.items
  const displayTotal = getCartTotal(displayItems)

  async function handleCheckout() {
    if (!store.isWhatsappConfigured) return

    const latest = await revalidate()
    if (!latest || !latest.isValid) return

    const url = buildWhatsappUrl(store.whatsappNumber, buildCartCheckoutMessage(latest.items))
    if (!url) return

    window.open(url, '_blank', 'noopener,noreferrer')
  }

  return (
    <section className="cart-page" aria-labelledby="cart-heading">
      <h1 id="cart-heading">Keranjang</h1>

      {!items.length ? (
        <div className="cart-page__empty">
          <p>Keranjang Anda masih kosong.</p>
          <Link className="cta-primary" to="/catalog">Lihat katalog</Link>
        </div>
      ) : (
        <>
          {status === 'loading' ? (
            <p role="status">Memeriksa ketersediaan stok dan harga terbaru...</p>
          ) : null}

          {status === 'error' ? (
            <div className="cart-alert" role="alert">
              <p>Stok dan harga keranjang belum dapat divalidasi. Periksa koneksi Anda lalu coba lagi.</p>
              <button type="button" className="cta-secondary" onClick={retry}>Coba lagi</button>
            </div>
          ) : null}

          {status === 'success' && validation.issues.length > 0 ? (
            <div className="cart-alert" role="alert">
              <ul>
                {validation.issues.map((issue) => (
                  <li key={`${issue.productId}-${issue.type}`}>{issue.message}</li>
                ))}
              </ul>
            </div>
          ) : null}

          <div className="cart-page__layout">
            <ul className="cart-list">
              {displayItems.map((item) => (
                <CartItem
                  key={item.productId}
                  item={item}
                  onUpdateQuantity={updateQuantity}
                  onRemove={(productId) => {
                    const removed = displayItems.find((entry) => entry.productId === productId)
                    removeItem(productId)
                    if (removed) showToast(`${removed.name} dihapus dari keranjang.`)
                  }}
                />
              ))}
            </ul>

            <CartSummary
              itemCount={itemCount}
              total={displayTotal}
              isValid={validation.isValid}
              isValidating={status === 'loading'}
              hasError={status === 'error'}
              isWhatsappConfigured={store.isWhatsappConfigured}
              onCheckout={handleCheckout}
            />
          </div>
        </>
      )}
    </section>
  )
}
