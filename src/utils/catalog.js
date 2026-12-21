export function isPurchasable(product) {
  return Number.isInteger(product?.stock) && product.stock > 0
}

export function getStockLabel(product) {
  return isPurchasable(product) ? 'Tersedia' : 'Stok Habis'
}

function toPrice(value) {
  if (value === '' || value === undefined || value === null) return null
  const price = Number(value)
  return Number.isFinite(price) ? price : null
}

export function getPriceRangeError({ minPrice, maxPrice } = {}) {
  const min = toPrice(minPrice)
  const max = toPrice(maxPrice)

  return min !== null && max !== null && min > max
    ? 'Harga minimum tidak boleh lebih besar dari harga maksimum.'
    : ''
}

export function filterAndSortProducts(products, filters = {}) {
  const {
    query = '',
    category = '',
    type = '',
    minPrice = '',
    maxPrice = '',
    difficulty = '',
    placement = '',
    stockStatuses,
    sort = '',
  } = filters
  const normalizedQuery = query.trim().toLocaleLowerCase('id-ID')
  const min = toPrice(minPrice)
  const max = toPrice(maxPrice)

  if (getPriceRangeError({ minPrice, maxPrice })) return []

  const results = products.filter((product) => {
    const stockStatus = isPurchasable(product) ? 'in_stock' : 'out_of_stock'

    return (
      (!normalizedQuery || product.name.toLocaleLowerCase('id-ID').includes(normalizedQuery)) &&
      (!category || product.category === category) &&
      (!type || product.type === type) &&
      (min === null || product.price >= min) &&
      (max === null || product.price <= max) &&
      (!difficulty || product.care?.difficulty === difficulty) &&
      (!placement || product.care?.placement === placement) &&
      (!Array.isArray(stockStatuses) || stockStatuses.includes(stockStatus))
    )
  })

  if (sort === 'price-asc') return [...results].sort((a, b) => a.price - b.price)
  if (sort === 'price-desc') return [...results].sort((a, b) => b.price - a.price)

  return results
}

export function getFeaturedProducts(products, limit = 4) {
  const list = Array.isArray(products) ? products : []
  const featured = list.filter((product) => product?.isFeatured)
  const source = featured.length > 0 ? featured : list

  const available = source.filter((product) => isPurchasable(product))
  const outOfStock = source.filter((product) => !isPurchasable(product))

  return [...available, ...outOfStock].slice(0, limit)
}

const KNOWN_ATTRIBUTES = [
  ['material', 'Bahan'],
  ['composition', 'Komposisi'],
  ['application', 'Cara pakai'],
]

export function getVisibleAttributes(product) {
  const attrs = product?.attributes
  if (!attrs || typeof attrs !== 'object') return []

  return KNOWN_ATTRIBUTES.flatMap(([key, label]) => {
    const raw = attrs[key]
    if (typeof raw !== 'string') return []
    const value = raw.trim()
    return value ? [{ label, value }] : []
  })
}
