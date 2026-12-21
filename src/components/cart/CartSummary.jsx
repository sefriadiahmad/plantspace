import { formatRupiah } from '../../utils/currency'

export default function CartSummary({
  itemCount,
  total,
  isValid,
  isValidating,
  hasError,
  isWhatsappConfigured,
  onCheckout,
}) {
  const checkoutDisabled = isValidating || hasError || !isValid || !isWhatsappConfigured

  return (
    <aside className="cart-summary" aria-labelledby="cart-summary-heading">
      <h2 id="cart-summary-heading">Ringkasan Belanja</h2>
      <dl className="cart-summary__rows">
        <div>
          <dt>Total item</dt>
          <dd>{itemCount}</dd>
        </div>
        <div>
          <dt>Estimasi total</dt>
          <dd className="cart-summary__total">{formatRupiah(total)}</dd>
        </div>
      </dl>

      <button
        type="button"
        className="cta-primary"
        disabled={checkoutDisabled}
        onClick={onCheckout}
      >
        Checkout via WhatsApp
      </button>

      {!isWhatsappConfigured ? (
        <p className="cart-summary__notice">
          Nomor WhatsApp toko belum dikonfigurasi, checkout WhatsApp belum tersedia.
        </p>
      ) : null}
    </aside>
  )
}
