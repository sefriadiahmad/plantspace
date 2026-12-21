import { createElement } from 'react'
import { renderHook, act } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { CartProvider, useCart } from '../../src/context/CartContext'
import { addItem, getCartTotal, removeItem, updateQuantity } from '../../src/utils/cart'

const availableProduct = {
  id: 'plant-001',
  name: 'Monstera Deliciosa',
  price: 185000,
  images: ['/images/monstera-deliciosa-1.webp'],
  stock: 3,
}

const outOfStockProduct = { ...availableProduct, id: 'plant-002', stock: 0 }

const cartItem = {
  productId: 'plant-001',
  name: 'Monstera Deliciosa',
  price: 185000,
  image: '/images/monstera-deliciosa-1.webp',
  quantity: 1,
  stock: 3,
}

describe('cart domain', () => {
  it('adds an available product and caps added quantity at known stock', () => {
    expect(addItem([], availableProduct, 9)).toEqual([{ ...cartItem, quantity: 3 }])
  })

  it('merges same product IDs without exceeding stock', () => {
    expect(addItem([{ ...cartItem, quantity: 2 }], availableProduct, 2)).toEqual([
      { ...cartItem, quantity: 3 },
    ])
  })

  it('rejects an out-of-stock product', () => {
    expect(addItem([], outOfStockProduct, 1)).toEqual([])
  })

  it('keeps quantity between one and known stock', () => {
    expect(updateQuantity([cartItem], 'plant-001', 0)).toEqual([{ ...cartItem, quantity: 1 }])
    expect(updateQuantity([cartItem], 'plant-001', 9)).toEqual([{ ...cartItem, quantity: 3 }])
  })

  it('removes an item and recalculates the cart total', () => {
    const items = [cartItem, { ...cartItem, productId: 'pot-001', price: 45000, quantity: 2 }]

    expect(removeItem(items, 'plant-001')).toEqual([{ ...cartItem, productId: 'pot-001', price: 45000, quantity: 2 }])
    expect(getCartTotal(items)).toBe(275000)
  })
})

describe('CartProvider', () => {
  it('derives count and total after adding and removing an item', () => {
    const wrapper = ({ children }) => createElement(CartProvider, null, children)
    const { result } = renderHook(() => useCart(), { wrapper })

    act(() => result.current.addItem(availableProduct, 2))
    expect(result.current.itemCount).toBe(2)
    expect(result.current.total).toBe(370000)

    act(() => result.current.removeItem('plant-001'))
    expect(result.current.items).toEqual([])
  })
})
