import { storeConfig } from '../config/store'

function getApiUrl(path) {
  const baseUrl = storeConfig.apiBaseUrl.replace(/\/+$/, '') || '/api'
  const endpoint = `${baseUrl}/${path.replace(/^\/+/, '')}`
  return new URL(endpoint, window.location.origin).toString()
}

async function getJson(path, signal, nullOnNotFound = false) {
  try {
    const response = await fetch(getApiUrl(path), { signal })

    if (nullOnNotFound && response.status === 404) return null
    if (!response.ok) throw new Error('request_failed')

    return response.json()
  } catch (error) {
    if (error.name === 'AbortError') throw error
    throw new Error('Produk belum dapat dimuat. Coba lagi.', { cause: error })
  }
}

export async function getProducts(signal) {
  const products = await getJson('products', signal)
  return Array.isArray(products) ? products : []
}

export function getProduct(id, signal) {
  return getJson(`products/${encodeURIComponent(id)}`, signal, true)
}
