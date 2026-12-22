export default function QuantityControl({ value, min, max, onChange, label = 'Jumlah', showValue = true, vertical = false }) {
  return (
    <div className={`quantity-control${vertical ? ' quantity-control--vertical' : ''}`} role="group" aria-label={label}>
      <button type="button" aria-label={`Kurangi ${label}`} disabled={value <= min} onClick={() => onChange(value - 1)}>
        Kurangi
      </button>
      {showValue && <span aria-live="polite">{value}</span>}
      <button type="button" aria-label={`Tambah ${label}`} disabled={value >= max} onClick={() => onChange(value + 1)}>
        Tambah
      </button>
    </div>
  )
}
