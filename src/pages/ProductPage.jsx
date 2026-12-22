import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'

import AsyncState from '../components/common/AsyncState'
import ProductCard from '../components/catalog/ProductCard'
import ProductActions from '../components/product/ProductActions'
import ProductGallery from '../components/product/ProductGallery'
import ProductInfo from '../components/product/ProductInfo'
import { useDocumentMeta } from '../hooks/useDocumentMeta'
import { useProduct } from '../hooks/useProduct'
import { getProducts } from '../services/products'

export default function ProductPage() {
  const { id } = useParams()
  const { product, status, retry } = useProduct(id)
  const [relatedProducts, setRelatedProducts] = useState([])

  useEffect(() => {
    if (!product) return
    const controller = new AbortController()
    getProducts(controller.signal)
      .then((all) => {
        const others = all.filter((item) => item.id !== product.id)
        const complementary =
          product.category === 'Tanaman'
            ? others.filter((item) => item.category !== 'Tanaman')
            : others.filter((item) => item.category === 'Tanaman')
        const pool = complementary.length >= 3 ? complementary : [...complementary, ...others]
        const unique = Array.from(new Map(pool.map((item) => [item.id, item])).values())
        setRelatedProducts(unique.slice(0, 3))
      })
      .catch(() => {})
    return () => controller.abort()
  }, [product])

  const pageTitle = product
    ? `${product.name} | PlantSpace`
    : status === 'not-found'
      ? 'Produk tidak ditemukan | PlantSpace'
      : 'Detail Produk | PlantSpace'

  useDocumentMeta(
    pageTitle,
    product?.description ?? 'Detail produk tanaman, pot, dan perlengkapan berkebun di PlantSpace.',
  )

  if (status === 'loading' || status === 'error') {
    return (
      <section className="product-page" aria-label="Detail produk">
        <AsyncState status={status} onRetry={retry} />
      </section>
    )
  }

  if (status === 'not-found' || !product) {
    return (
      <section className="product-page" aria-label="Produk tidak ditemukan">
        <AsyncState status="not-found" />
        <p>
          <Link className="cta-primary" to="/catalog">Kembali ke katalog</Link>
        </p>
      </section>
    )
  }

  return (
    <section className="product-page" aria-labelledby="product-heading">
      <nav className="breadcrumb" aria-label="Breadcrumb">
        <Link to="/">Beranda</Link>
        <span aria-hidden="true">/</span>
        <Link to="/catalog">Katalog</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{product.name}</span>
      </nav>

      <div className="product-page__layout">
        <ProductGallery key={product.id} images={product.images} name={product.name} />
        <div className="product-page__details">
          <ProductInfo product={product} />
          <ProductActions key={product.id} product={product} />
        </div>
      </div>

      {relatedProducts.length > 0 ? (
        <section className="product-related" aria-labelledby="related-heading">
          <div className="product-related__header">
            <h2 id="related-heading">Cocok Dipadukan Dengan</h2>
            <Link to="/catalog">Lihat semua katalog</Link>
          </div>
          <div className="product-related__grid">
            {relatedProducts.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      ) : null}
    </section>
  )
}
