import { describe, expect, it } from 'vitest'

import {
  filterAndSortProducts,
  getFeaturedProducts,
  getPriceRangeError,
  getStockLabel,
  isPurchasable,
} from '../../src/utils/catalog'
import { formatRupiah } from '../../src/utils/currency'

const products = [
  {
    id: 'plant-1',
    name: 'Monstera Kecil',
    category: 'Tanaman',
    type: 'Tanaman Indoor',
    price: 50000,
    stock: 3,
    stockStatus: 'in_stock',
    care: { difficulty: 'Mudah', placement: 'Indoor' },
  },
  {
    id: 'plant-2',
    name: 'Monstera Besar',
    category: 'Tanaman',
    type: 'Tanaman Outdoor',
    price: 150000,
    stock: 0,
    stockStatus: 'in_stock',
    care: { difficulty: 'Sulit', placement: 'Outdoor' },
  },
  {
    id: 'pot-1',
    name: 'Pot Tanah',
    category: 'Pot & Planter',
    type: 'Pot',
    price: 50000,
    stock: 10,
    stockStatus: 'out_of_stock',
    care: null,
  },
]

describe('stock helpers', () => {
  it('treats zero stock as unavailable despite a stale in-stock status', () => {
    expect(isPurchasable(products[1])).toBe(false)
    expect(getStockLabel(products[1])).toBe('Stok Habis')
  })

  it('uses positive stock as the purchasable source of truth', () => {
    expect(isPurchasable(products[2])).toBe(true)
    expect(getStockLabel(products[2])).toBe('Tersedia')
  })
})

describe('formatRupiah', () => {
  it('formats numeric IDR without fractional digits', () => {
    expect(formatRupiah(185000)).toBe('Rp 185.000')
  })
})

describe('filterAndSortProducts', () => {
  it('combines trimmed case-insensitive search and catalog filters', () => {
    const results = filterAndSortProducts(products, {
      query: '  monstera  ',
      category: 'Tanaman',
      type: 'Tanaman Indoor',
      minPrice: '50000',
      maxPrice: '50000',
      difficulty: 'Mudah',
      placement: 'Indoor',
      stockStatuses: ['in_stock'],
      sort: '',
    })

    expect(results.map((product) => product.id)).toEqual(['plant-1'])
  })

  it('uses inclusive price boundaries', () => {
    const results = filterAndSortProducts(products, {
      minPrice: '50000',
      maxPrice: '50000',
    })

    expect(results.map((product) => product.id)).toEqual(['plant-1', 'pot-1'])
  })

  it('reports a reversed price range and returns no misleading results', () => {
    const filters = { minPrice: '150000', maxPrice: '50000' }

    expect(getPriceRangeError(filters)).toBe('Harga minimum tidak boleh lebih besar dari harga maksimum.')
    expect(filterAndSortProducts(products, filters)).toEqual([])
  })

  it('returns no products when the supplied stock selection is empty', () => {
    expect(filterAndSortProducts(products, { stockStatuses: [] })).toEqual([])
  })

  it('keeps API order by default and when both stock statuses are selected', () => {
    expect(
      filterAndSortProducts(products, {
        stockStatuses: ['in_stock', 'out_of_stock'],
        sort: '',
      }).map((product) => product.id),
    ).toEqual(['plant-1', 'plant-2', 'pot-1'])
  })

  it('sorts prices ascending and descending while keeping equal-price API order stable', () => {
    expect(filterAndSortProducts(products, { sort: 'price-asc' }).map((product) => product.id)).toEqual([
      'plant-1',
      'pot-1',
      'plant-2',
    ])
    expect(filterAndSortProducts(products, { sort: 'price-desc' }).map((product) => product.id)).toEqual([
      'plant-2',
      'plant-1',
      'pot-1',
    ])
  })

  it('returns a stable empty array for no matching products', () => {
    expect(filterAndSortProducts(products, { query: 'tidak ada' })).toEqual([])
  })

  it('returns up to limit featured products with available items first', () => {
    const featuredList = [
      { ...products[1], id: 'f-oos', isFeatured: true, stock: 0, stockStatus: 'out_of_stock' },
      { ...products[0], id: 'f-1', isFeatured: true, stock: 2 },
      { ...products[2], id: 'f-2', isFeatured: true, stock: 4 },
      { ...products[0], id: 'non-f', isFeatured: false, stock: 9 },
    ]

    expect(getFeaturedProducts(featuredList, 2).map((p) => p.id)).toEqual(['f-1', 'f-2'])
    expect(getFeaturedProducts(featuredList, 4).map((p) => p.id)).toEqual(['f-1', 'f-2', 'f-oos'])
    expect(getFeaturedProducts([], 4)).toEqual([])
  })
})
