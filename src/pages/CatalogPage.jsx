import { useEffect, useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'

import CatalogFilters from '../components/catalog/CatalogFilters'
import FilterDialog from '../components/catalog/FilterDialog'
import ProductGrid from '../components/catalog/ProductGrid'
import AsyncState from '../components/common/AsyncState'
import {
  CATEGORIES,
  INITIAL_FILTERS,
  applyFilterChange,
  getTypesForCategory,
} from '../config/filters'
import { useDocumentMeta } from '../hooks/useDocumentMeta'
import { useProducts } from '../hooks/useProducts'
import { filterAndSortProducts, getPriceRangeError } from '../utils/catalog'

function useDesktopFilters() {
  const [isDesktop, setIsDesktop] = useState(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return true
    return window.matchMedia('(min-width: 1024px)').matches
  })

  useEffect(() => {
    if (!window.matchMedia) return undefined
    const media = window.matchMedia('(min-width: 1024px)')
    const onChange = () => setIsDesktop(media.matches)
    onChange()
    media.addEventListener?.('change', onChange)
    media.addListener?.(onChange)
    return () => {
      media.removeEventListener?.('change', onChange)
      media.removeListener?.(onChange)
    }
  }, [])

  return isDesktop
}

export default function CatalogPage() {
  useDocumentMeta(
    'PlantSpace | Katalog Tanaman Hias',
    'Cari dan saring koleksi tanaman hias, pot, planter, dan perlengkapan berkebun di PlantSpace.',
  )

  const [searchParams] = useSearchParams()
  const initialCategory = searchParams.get('category')
  const { products, status, retry } = useProducts()
  const [filters, setFilters] = useState(() => (
    CATEGORIES.includes(initialCategory)
      ? applyFilterChange(INITIAL_FILTERS, { category: initialCategory })
      : INITIAL_FILTERS
  ))
  const [filterOpen, setFilterOpen] = useState(false)
  const isDesktop = useDesktopFilters()
  const triggerRef = useRef(null)

  const results = status === 'success' ? filterAndSortProducts(products, filters) : []
  const priceError = getPriceRangeError(filters)
  const types = getTypesForCategory(filters.category)
  const viewStatus = status === 'success' && results.length === 0 ? 'filter-empty' : status

  function updateFilters(patch) {
    setFilters((current) => applyFilterChange(current, patch))
  }

  function resetFilters() {
    setFilters(INITIAL_FILTERS)
  }

  function closeFilterDialog() {
    setFilterOpen(false)
    queueMicrotask(() => triggerRef.current?.focus())
  }

  function handleMobileReset() {
    resetFilters()
    closeFilterDialog()
  }

  return (
    <section className="catalog-page" aria-labelledby="catalog-heading">
      <header className="catalog-page__header">
        <h1 id="catalog-heading">Katalog</h1>
        <p className="catalog-page__lead">
          Temukan tanaman, pot, dan perlengkapan berkebun sesuai kebutuhan Anda.
        </p>
        <p className="catalog-page__note">
          Saring koleksi berdasarkan kategori, jenis, tingkat perawatan, pencahayaan, rentang harga,
          serta status ketersediaan stok sebelum memesan langsung atau lewat keranjang WhatsApp.
        </p>
      </header>

      {status === 'loading' || status === 'error' || status === 'empty' ? (
        <AsyncState status={status} onRetry={retry} />
      ) : (
        <div className="catalog-page__layout">
          {isDesktop ? (
            <aside className="catalog-page__sidebar">
              <CatalogFilters
                filters={filters}
                onChange={updateFilters}
                onReset={resetFilters}
                types={types}
              />
            </aside>
          ) : (
            <div className="catalog-page__mobile-filters">
              <button
                ref={triggerRef}
                type="button"
                aria-expanded={filterOpen}
                onClick={() => setFilterOpen(true)}
              >
                Buka filter
              </button>
              <FilterDialog
                open={filterOpen}
                filters={filters}
                onApply={setFilters}
                onReset={handleMobileReset}
                onClose={closeFilterDialog}
              />
            </div>
          )}

          <div className="catalog-page__results">
            <p
              className="catalog-page__count"
              role="status"
              aria-live="polite"
              aria-label={`Menampilkan ${results.length} produk`}
            >
              Menampilkan {results.length} produk
            </p>

            {priceError ? <p className="catalog-page__error" role="alert">{priceError}</p> : null}

            {viewStatus === 'filter-empty' ? (
              <AsyncState status="filter-empty" onReset={resetFilters} />
            ) : (
              <ProductGrid products={results} />
            )}
          </div>
        </div>
      )}
    </section>
  )
}
