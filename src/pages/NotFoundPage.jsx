import { Link } from 'react-router-dom'

import { useDocumentMeta } from '../hooks/useDocumentMeta'

export default function NotFoundPage() {
  useDocumentMeta(
    'PlantSpace | Halaman Tidak Ditemukan',
    'Halaman yang Anda cari tidak ditemukan di PlantSpace.',
  )

  return (
    <section className="not-found-page" aria-labelledby="not-found-heading">
      <h1 id="not-found-heading">Halaman tidak ditemukan</h1>
      <p>Tautan yang Anda buka tidak tersedia atau telah dipindahkan.</p>
      <div className="not-found-page__actions">
        <Link className="cta-primary" to="/catalog">Lihat katalog</Link>
        <Link to="/">Kembali ke beranda</Link>
      </div>
    </section>
  )
}
