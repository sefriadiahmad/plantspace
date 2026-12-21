export default function QuantityControl({ value, min, max, onChange, label = 'Jumlah' }) {
  return (
    <div className="quantity-control" role="group" aria-label={label}>
      <button type="button" aria-label={`Kurangi ${label}`} disabled={value <= min} onClick={() => onChange(value - 1)}>
        Kurangi
      </button>
      <span aria-live="polite">{value}</span>
      <button type="button" aria-label={`Tambah ${label}`} disabled={value >= max} onClick={() => onChange(value + 1)}>
        Tambah
      </button>
    </div>
  )
}
