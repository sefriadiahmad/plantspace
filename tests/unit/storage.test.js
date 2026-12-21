import { afterEach, describe, expect, it, vi } from 'vitest'

import { readCart, writeCart } from '../../src/utils/storage'

const validCart = [
  {
    productId: 'plant-001',
    name: 'Monstera Deliciosa',
    price: 185000,
    image: '/images/monstera-deliciosa-1.webp',
    quantity: 2,
    stock: 3,
  },
]

afterEach(() => {
  vi.restoreAllMocks()
  localStorage.clear()
})

describe('cart storage', () => {
  it('restores valid persisted cart items', () => {
    writeCart(validCart)

    expect(readCart()).toEqual(validCart)
  })

  it('returns an empty cart for malformed JSON, a non-array, or invalid item data', () => {
    localStorage.setItem('plantspace-cart', '{')
    expect(readCart()).toEqual([])

    localStorage.setItem('plantspace-cart', JSON.stringify({ productId: 'plant-001' }))
    expect(readCart()).toEqual([])

    localStorage.setItem('plantspace-cart', JSON.stringify([{ productId: '', price: 1 }]))
    expect(readCart()).toEqual([])

    localStorage.setItem('plantspace-cart', JSON.stringify([{ ...validCart[0], quantity: 4, stock: 3 }]))
    expect(readCart()).toEqual([])
  })

  it('does not throw when localStorage access fails', () => {
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new Error('storage unavailable')
    })
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('storage unavailable')
    })

    expect(readCart()).toEqual([])
    expect(() => writeCart(validCart)).not.toThrow()
  })
})
