const CART_STORAGE_KEY = 'plantspace-cart'

function isValidCartItem(item) {
  return (
    item &&
    typeof item.productId === 'string' &&
    item.productId.length > 0 &&
    typeof item.name === 'string' &&
    item.name.length > 0 &&
    Number.isFinite(item.price) &&
    item.price >= 0 &&
    typeof item.image === 'string' &&
    item.image.length > 0 &&
    Number.isInteger(item.quantity) &&
    item.quantity >= 1 &&
    Number.isInteger(item.stock) &&
    item.stock >= 1 &&
    item.quantity <= item.stock
  )
}

export function readCart() {
  try {
    const storedCart = localStorage.getItem(CART_STORAGE_KEY)
    if (!storedCart) return []

    const items = JSON.parse(storedCart)
    return Array.isArray(items) && items.every(isValidCartItem) ? items : []
  } catch {
    return []
  }
}

export function writeCart(items) {
  try {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items))
  } catch {
    // ponytail: browser-only persistence. Upgrade to server storage only with accounts.
  }
}
