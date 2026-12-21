import { createElement } from 'react'
import { render, renderHook, screen, waitFor } from '@testing-library/react'
import { HttpResponse, http } from 'msw'
import { describe, expect, it, vi } from 'vitest'

import AsyncState from '../../src/components/common/AsyncState'
import { useProducts } from '../../src/hooks/useProducts'
import { getProduct, getProducts } from '../../src/services/products'
import { server } from '../../src/test/server'

const products = [{ id: 'plant-001', name: 'Monstera Deliciosa' }]

describe('product API service', () => {
  it('returns products from the configured API route', async () => {
    server.use(http.get('*/api/products', () => HttpResponse.json(products)))

    await expect(getProducts()).resolves.toEqual(products)
  })

  it('returns null for a missing product', async () => {
    server.use(http.get('*/api/products/:id', () => new HttpResponse(null, { status: 404 })))

    await expect(getProduct('missing')).resolves.toBeNull()
  })

  it('treats a missing products collection as an API error', async () => {
    server.use(http.get('*/api/products', () => new HttpResponse(null, { status: 404 })))

    await expect(getProducts()).rejects.toThrow('Produk belum dapat dimuat. Coba lagi.')
  })

  it('throws a user-safe error for a failed response', async () => {
    server.use(http.get('*/api/products', () => new HttpResponse(null, { status: 500 })))

    await expect(getProducts()).rejects.toThrow('Produk belum dapat dimuat. Coba lagi.')
  })
})

describe('useProducts', () => {
  it('moves from loading to success after the API resolves', async () => {
    server.use(http.get('*/api/products', () => HttpResponse.json(products)))

    const { result } = renderHook(() => useProducts())

    expect(result.current.status).toBe('loading')
    await waitFor(() => expect(result.current.status).toBe('success'))
    expect(result.current.products).toEqual(products)
  })

  it('sets empty status for an empty API response', async () => {
    server.use(http.get('*/api/products', () => HttpResponse.json([])))

    const { result } = renderHook(() => useProducts())

    await waitFor(() => expect(result.current.status).toBe('empty'))
    expect(result.current.products).toEqual([])
  })

  it('retries after a failed API response', async () => {
    const retryHandler = vi
      .fn()
      .mockImplementationOnce(() => new HttpResponse(null, { status: 500 }))
      .mockImplementationOnce(() => HttpResponse.json(products))
    server.use(http.get('*/api/products', retryHandler))

    const { result } = renderHook(() => useProducts())

    await waitFor(() => expect(result.current.status).toBe('error'))
    result.current.retry()
    await waitFor(() => expect(result.current.status).toBe('success'))
    expect(retryHandler).toHaveBeenCalledTimes(2)
  })

  it('does not let an aborted request replace a newer retry result', async () => {
    let calls = 0
    server.use(
      http.get('*/api/products', () => {
        calls += 1
        if (calls === 1) {
          return new Promise((resolve) => {
            setTimeout(() => resolve(HttpResponse.json([{ id: 'stale' }])), 50)
          })
        }
        return HttpResponse.json([{ id: 'fresh' }])
      }),
    )

    const { result } = renderHook(() => useProducts())

    result.current.retry()
    await waitFor(() => expect(result.current.status).toBe('success'))
    expect(result.current.products).toEqual([{ id: 'fresh' }])
  })
})

describe('AsyncState', () => {
  it('renders semantic loading, error, empty, filter-empty, and not-found states', () => {
    const onRetry = vi.fn()
    const onReset = vi.fn()
    const { rerender } = render(createElement(AsyncState, { status: 'loading' }))

    expect(screen.getByRole('status')).toHaveTextContent('Memuat produk')
    rerender(createElement(AsyncState, { status: 'error', onRetry }))
    expect(screen.getByRole('button', { name: 'Coba lagi' })).toBeInTheDocument()
    rerender(createElement(AsyncState, { status: 'empty' }))
    expect(screen.getByRole('heading', { name: 'Katalog belum tersedia' })).toBeInTheDocument()
    rerender(createElement(AsyncState, { status: 'filter-empty', onReset }))
    expect(screen.getByRole('button', { name: 'Reset filter' })).toBeInTheDocument()
    rerender(createElement(AsyncState, { status: 'not-found' }))
    expect(screen.getByRole('heading', { name: 'Produk tidak ditemukan' })).toBeInTheDocument()
  })
})
