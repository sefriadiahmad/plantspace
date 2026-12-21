import { Link } from 'react-router-dom'

import ProductGrid from '../components/catalog/ProductGrid'
import AsyncState from '../components/common/AsyncState'
import { CATEGORIES } from '../config/filters'
import { useDocumentMeta } from '../hooks/useDocumentMeta'
import { useProducts } from '../hooks/useProducts'
import { getFeaturedProducts } from '../utils/catalog'

const CATEGORY_DESCRIPTIONS = {
  Tanaman: 'Tanaman indoor, outdoor, sukulen, berbunga, dan herbal.',
  'Pot & Planter': 'Pot terakota, keramik, dan planter untuk ruang hijau Anda.',
  'Perlengkapan Berkebun': 'Media tanam, pupuk, dan alat perawatan tanaman.',
}

export default function HomePage() {
  useDocumentMeta(
    'PlantSpace | Katalog Tanaman Hias',
    'Jelajahi katalog simulasi PlantSpace untuk tanaman hias, pot, planter, dan perlengkapan berkebun.',
  )

  const { products, status, retry } = useProducts()
  const featuredProducts = status === 'success' ? getFeaturedProducts(products, 4) : []

  return (
    <div className="home-page">
      <section className="hero" aria-labelledby="home-hero-heading">
        <div className="hero__content">
          <h1 id="home-hero-heading">Temukan tanaman dan perlengkapan berkebun yang sesuai ruang Anda</h1>
          <p>
            Katalog PlantSpace menyajikan informasi perawatan, tingkat cahaya, dan ketersediaan stok
            secara ringkas untuk pemula maupun penghobi.
          </p>
          <Link className="cta-primary" to="/catalog">Lihat katalog tanaman</Link>
        </div>

        <figure className="hero__visual">
          <div className="hero__placeholder" role="img" aria-label="Placeholder visual koleksi PlantSpace">
            <span>Placeholder visual koleksi PlantSpace</span>
          </div>
          <figcaption>Visual placeholder lokal sebelum aset foto utama tersedia.</figcaption>
        </figure>
      </section>

      <section className="home-categories" aria-labelledby="home-categories-heading">
        <h2 id="home-categories-heading">Kategori Produk</h2>
        <nav aria-label="Kategori produk">
          <ul className="category-links">
            {CATEGORIES.map((category) => (
              <li key={category}>
                <Link to={`/catalog?category=${encodeURIComponent(category)}`}>
                  <span className="category-links__title">{category}</span>
                  <span className="category-links__desc">{CATEGORY_DESCRIPTIONS[category]}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </section>

      <section className="home-featured" aria-labelledby="home-featured-heading">
        <div className="home-featured__header">
          <h2 id="home-featured-heading">Produk pilihan</h2>
          <Link to="/catalog">Jelajahi semua produk</Link>
        </div>

        {status === 'loading' || status === 'error' || status === 'empty' ? (
          <AsyncState status={status} onRetry={retry} />
        ) : (
          <ProductGrid products={featuredProducts} />
        )}
      </section>

      <section className="home-guide" aria-labelledby="home-guide-heading">
        <h2 id="home-guide-heading">Informasi Perawatan yang Jelas</h2>
        <p>
          Setiap produk dilengkapi kategori, ukuran, kebutuhan penempatan, dan status stok agar Anda
          dapat memilih tanaman serta perlengkapan yang tepat tanpa menebak.
        </p>
        <Link to="/about">Pelajari tentang PlantSpace</Link>
      </section>
    </div>
  )
}
