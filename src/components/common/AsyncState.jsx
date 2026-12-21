export default function AsyncState({ status, onRetry, onReset }) {
  if (status === 'loading') return <p role="status">Memuat produk</p>

  if (status === 'error') {
    return (
      <section aria-labelledby="api-error-heading">
        <h2 id="api-error-heading">Produk belum dapat dimuat</h2>
        <p>Periksa koneksi Anda, lalu coba lagi.</p>
        <button type="button" onClick={onRetry}>Coba lagi</button>
      </section>
    )
  }

  if (status === 'empty') {
    return (
      <section aria-labelledby="catalog-empty-heading">
        <h2 id="catalog-empty-heading">Katalog belum tersedia</h2>
        <p>Belum ada produk untuk ditampilkan saat ini.</p>
      </section>
    )
  }

  if (status === 'filter-empty') {
    return (
      <section aria-labelledby="filter-empty-heading">
        <h2 id="filter-empty-heading">Produk tidak ditemukan</h2>
        <p>Ubah atau hapus filter untuk melihat produk lain.</p>
        <button type="button" onClick={onReset}>Reset filter</button>
      </section>
    )
  }

  if (status === 'not-found') {
    return (
      <section aria-labelledby="product-not-found-heading">
        <h2 id="product-not-found-heading">Produk tidak ditemukan</h2>
        <p>Produk yang Anda cari tidak tersedia di katalog.</p>
      </section>
    )
  }

  return null
}
