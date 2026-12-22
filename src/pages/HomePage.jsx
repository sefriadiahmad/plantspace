import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

import ProductGrid from '../components/catalog/ProductGrid'
import AsyncState from '../components/common/AsyncState'
import { CATEGORIES, TYPES_BY_CATEGORY } from '../config/filters'
import { useDocumentMeta } from '../hooks/useDocumentMeta'
import { useProducts } from '../hooks/useProducts'
import { getFeaturedProducts } from '../utils/catalog'

gsap.registerPlugin(ScrollTrigger)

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

  const pageRef = useRef(null)
  const { products, status, retry } = useProducts()
  const featuredProducts = status === 'success' ? getFeaturedProducts(products, 4) : []

  useEffect(() => {
    if (typeof window === 'undefined' || navigator.userAgent.includes('jsdom')) {
      return undefined
    }

    const mm = gsap.matchMedia()
    const ctx = gsap.context(() => {
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.hero__animate', {
          y: 14,
          opacity: 0,
          duration: 0.45,
          stagger: 0.08,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
        })

        gsap.from('.category-links li', {
          y: 12,
          opacity: 0,
          duration: 0.38,
          stagger: 0.07,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '.home-categories',
            start: 'top 88%',
            once: true,
          },
        })
      })
    }, pageRef)

    return () => {
      ctx.revert()
      mm.revert()
    }
  }, [])

  return (
    <div ref={pageRef} className="home-page">
      <section className="hero" aria-labelledby="home-hero-heading">
        <div className="hero__content">
          <h1 id="home-hero-heading" className="hero__animate">
            Hadirkan Keasrian Alam ke Ruang Anda.
          </h1>
          <p className="hero__animate">
            Katalog PlantSpace merangkum tanaman hias, pot, dan perlengkapan berkebun lengkap dengan
            panduan cahaya, frekuensi siram, serta ketersediaan stok.
          </p>
          <div className="hero__cta-row hero__animate">
            <Link className="cta-primary" to="/catalog">Lihat katalog tanaman</Link>
            <Link className="hero__secondary-link" to="/about">Tentang toko</Link>
          </div>
        </div>

        <div className="hero__showcase hero__animate">
          <img
            className="hero__hanging-img"
            src="/images/hero-hanging-plant.jpg"
            alt=""
            width="360"
            height="360"
            loading="eager"
          />
          <figure className="hero__main-figure">
            <img
              className="hero__main-img"
              src="/images/hero-main-plant.jpg"
              alt="Koleksi tanaman indoor Ficus Elastica dalam pot keramik putih PlantSpace"
              width="520"
              height="520"
              loading="eager"
              fetchPriority="high"
            />
            <figcaption className="hero__caption">
              Ficus Elastica dalam pot keramik matte, contoh koleksi tanaman indoor PlantSpace.
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="sage-band" aria-label="Ringkasan kurasi PlantSpace">
        <p className="sage-band__statement">
          Setiap produk dilengkapi tingkat perawatan, kebutuhan cahaya, penempatan ruang, dan status
          stok terkini sebelum Anda memesan lewat WhatsApp.
        </p>
        <Link className="sage-band__link" to="/catalog">Telusuri seluruh katalog</Link>
      </section>

      <section className="home-categories" aria-labelledby="home-categories-heading">
        <div className="home-section__header">
          <h2 id="home-categories-heading">Kategori Produk</h2>
          <p>Pilih kategori sesuai kebutuhan ruang hijau Anda.</p>
        </div>
        <nav aria-label="Kategori produk">
          <ul className="category-links">
            {CATEGORIES.map((category, index) => {
              const sampleTypes = (TYPES_BY_CATEGORY[category] ?? []).slice(0, 3)

              return (
                <li key={category}>
                  <Link to={`/catalog?category=${encodeURIComponent(category)}`}>
                    <span className="category-links__index" aria-hidden="true">0{index + 1}</span>
                    <span className="category-links__title">{category}</span>
                    <span className="category-links__desc">{CATEGORY_DESCRIPTIONS[category]}</span>
                    {sampleTypes.length > 0 ? (
                      <span className="category-links__types">
                        {sampleTypes.join(', ')}
                      </span>
                    ) : null}
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>
      </section>

      <section className="home-featured" aria-labelledby="home-featured-heading">
        <div className="home-featured__header">
          <div>
            <h2 id="home-featured-heading">Produk pilihan</h2>
            <p className="home-featured__sub">Tanaman unggulan dari katalog PlantSpace.</p>
          </div>
          <Link className="home-featured__all" to="/catalog">Jelajahi semua produk</Link>
        </div>

        {status === 'loading' || status === 'error' || status === 'empty' ? (
          <AsyncState status={status} onRetry={retry} />
        ) : (
          <ProductGrid products={featuredProducts} />
        )}
      </section>

      <section className="home-guide" aria-labelledby="home-guide-heading">
        <div className="home-guide__grid">
          <h2 id="home-guide-heading">Informasi Perawatan yang Jelas</h2>
          <div className="home-guide__body">
            <p>
              Setiap produk dilengkapi kategori, ukuran, kebutuhan penempatan, dan status stok agar
              Anda dapat memilih tanaman serta perlengkapan yang tepat tanpa menebak.
            </p>
            <Link className="cta-secondary" to="/about">Pelajari tentang PlantSpace</Link>
          </div>
        </div>
      </section>
    </div>
  )
}
