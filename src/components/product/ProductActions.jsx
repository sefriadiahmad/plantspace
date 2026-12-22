import { useState } from 'react'

import { storeConfig } from '../../config/store'
import { useCart } from '../../context/CartContext'
import { isPurchasable } from '../../utils/catalog'
import {
  buildAvailabilityMessage,
  buildDirectOrderMessage,
  buildWhatsappUrl,
} from '../../utils/whatsapp'
import QuantityControl from '../common/QuantityControl'

export default function ProductActions({ product, store = storeConfig }) {
  const { addItem } = useCart()
  const [quantity, setQuantity] = useState(1)
  const [addedNotice, setAddedNotice] = useState('')
  const purchasable = isPurchasable(product)
  const maxQuantity = purchasable ? product.stock : 1
  const clampedQuantity = Math.min(Math.max(quantity, 1), maxQuantity)

  function openWhatsapp(message) {
    const url = buildWhatsappUrl(store.whatsappNumber, message)
    if (!url) return
    window.open(url, '_blank', 'noopener,noreferrer')
  }

  if (!purchasable) {
    return (
      <div className="product-actions">
        <button
          type="button"
          className="cta-primary"
          disabled={!store.isWhatsappConfigured}
          onClick={() => openWhatsapp(buildAvailabilityMessage(product))}
        >
          Tanyakan ketersediaan
        </button>
        {!store.isWhatsappConfigured ? (
          <p className="product-actions__notice">
            Nomor WhatsApp toko belum dikonfigurasi, pertanyaan stok belum tersedia.
          </p>
        ) : null}
      </div>
    )
  }

  return (
    <div className="product-actions">
      <QuantityControl
        value={clampedQuantity}
        min={1}
        max={maxQuantity}
        onChange={(next) => {
          setQuantity(next)
          setAddedNotice('')
        }}
      />

      <div className="product-actions__buttons">
        <button
          type="button"
          className="cta-primary"
          onClick={() => {
            addItem(product, clampedQuantity)
            setAddedNotice(`${clampedQuantity} × ${product.name} ditambahkan ke keranjang.`)
          }}
        >
          Tambah ke keranjang
        </button>

        <button
          type="button"
          className="cta-secondary"
          disabled={!store.isWhatsappConfigured}
          onClick={() => openWhatsapp(buildDirectOrderMessage(product, clampedQuantity))}
        >
          Beli langsung via WhatsApp
        </button>
      </div>

      {!store.isWhatsappConfigured ? (
        <p className="product-actions__notice">
          Nomor WhatsApp toko belum dikonfigurasi, pemesanan langsung belum tersedia.
        </p>
      ) : null}

      {addedNotice ? (
        <p className="product-actions__status" role="status" aria-live="polite">
          {addedNotice}
        </p>
      ) : null}

      <ul className="product-trust" aria-label="Jaminan dan pengiriman">
        <li>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M20 6L9 17l-5-5" />
          </svg>
          <span>Garansi tanaman segar saat tiba</span>
        </li>
        <li>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M20 6L9 17l-5-5" />
          </svg>
          <span>Packing aman khusus tanaman &amp; pot</span>
        </li>
        <li>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M20 6L9 17l-5-5" />
          </svg>
          <span>Gratis konsultasi perawatan via WhatsApp</span>
        </li>
      </ul>
    </div>
  )
}
