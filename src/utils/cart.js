import { isPurchasable } from './catalog'

function clampQuantity(quantity, stock) {
  const requested = Number.parseInt(quantity, 10)
  const safeRequested = Number.isInteger(requested) ? requested : 1
  return Math.min(Math.max(safeRequested, 1), stock)
}

function toCartItem(product, quantity) {
  return {
    productId: product.id,
    name: product.name,
    price: product.price,
    image: product.images[0],
    quantity: clampQuantity(quantity, product.stock),
    stock: product.stock,
  }
}

export function addItem(items, product, quantity = 1) {
  if (!isPurchasable(product)) return items

  const existingItem = items.find((item) => item.productId === product.id)
  if (!existingItem) return [...items, toCartItem(product, quantity)]

  return items.map((item) =>
    item.productId === product.id
      ? { ...item, quantity: clampQuantity(item.quantity + Number(quantity), product.stock), stock: product.stock }
      : item,
  )
}

export function updateQuantity(items, productId, quantity) {
  return items.map((item) =>
    item.productId === productId
      ? { ...item, quantity: clampQuantity(quantity, Math.max(item.stock, 1)) }
      : item,
  )
}

export function removeItem(items, productId) {
  return items.filter((item) => item.productId !== productId)
}

export function getCartTotal(items) {
  return items.reduce((total, item) => total + item.price * item.quantity, 0)
}
