import { Link, useParams } from 'react-router-dom'

import AsyncState from '../components/common/AsyncState'
import ProductActions from '../components/product/ProductActions'
import ProductGallery from '../components/product/ProductGallery'
import ProductInfo from '../components/product/ProductInfo'
import { useDocumentMeta } from '../hooks/useDocumentMeta'
import { useProduct } from '../hooks/useProduct'

export default function ProductPage() {
  const { id } = useParams()
  const { product, status, retry } = useProduct(id)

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
    </section>
  )
}
