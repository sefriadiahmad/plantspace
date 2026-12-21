import { createContext, useContext, useEffect, useMemo, useState } from 'react'

import { addItem as addCartItem, getCartTotal, removeItem as removeCartItem, updateQuantity as updateCartQuantity } from '../utils/cart'
import { readCart, writeCart } from '../utils/storage'

const CartContext = createContext(null)

export function CartProvider({ children }) {
  const [items, setItems] = useState(readCart)

  useEffect(() => {
    writeCart(items)
  }, [items])

  const value = useMemo(
    () => ({
      items,
      itemCount: items.reduce((count, item) => count + item.quantity, 0),
      total: getCartTotal(items),
      addItem: (product, quantity) => setItems((currentItems) => addCartItem(currentItems, product, quantity)),
      updateQuantity: (productId, quantity) =>
        setItems((currentItems) => updateCartQuantity(currentItems, productId, quantity)),
      removeItem: (productId) => setItems((currentItems) => removeCartItem(currentItems, productId)),
      clearCart: () => setItems([]),
    }),
    [items],
  )

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components -- The hook must share CartContext.
export function useCart() {
  const cart = useContext(CartContext)
  if (!cart) throw new Error('useCart must be used within CartProvider.')
  return cart
}
