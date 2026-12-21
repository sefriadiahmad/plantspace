import { isPurchasable } from './catalog'
import { formatRupiah } from './currency'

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

export function validateCart(items, products = []) {
  const productMap = new Map(
    (Array.isArray(products) ? products : []).map((product) => [product.id, product]),
  )
  const issues = []

  const validatedItems = items.map((item) => {
    const serverProduct = productMap.get(item.productId)

    if (!serverProduct) {
      const issue = {
        productId: item.productId,
        name: item.name,
        type: 'missing',
        blocking: true,
        message: `${item.name} tidak lagi tersedia di katalog. Hapus item ini untuk melanjutkan.`,
      }
      issues.push(issue)
      return { ...item, status: 'missing', issue }
    }

    if (!isPurchasable(serverProduct)) {
      const issue = {
        productId: item.productId,
        name: serverProduct.name,
        type: 'out_of_stock',
        blocking: true,
        message: `${serverProduct.name} sedang habis stok. Hapus item ini untuk melanjutkan.`,
      }
      issues.push(issue)
      return {
        ...item,
        name: serverProduct.name,
        price: serverProduct.price,
        stock: 0,
        status: 'out_of_stock',
        issue,
      }
    }

    if (item.quantity > serverProduct.stock) {
      const issue = {
        productId: item.productId,
        name: serverProduct.name,
        type: 'excess_quantity',
        blocking: true,
        message: `Stok ${serverProduct.name} tersisa ${serverProduct.stock}. Kurangi jumlah atau hapus item ini untuk melanjutkan.`,
      }
      issues.push(issue)
      return {
        ...item,
        name: serverProduct.name,
        price: serverProduct.price,
        stock: serverProduct.stock,
        status: 'excess_quantity',
        issue,
      }
    }

    if (serverProduct.price !== item.price) {
      const issue = {
        productId: item.productId,
        name: serverProduct.name,
        type: 'price_changed',
        blocking: false,
        message: `Harga ${serverProduct.name} diperbarui menjadi ${formatRupiah(serverProduct.price)}.`,
      }
      issues.push(issue)
      return {
        ...item,
        name: serverProduct.name,
        price: serverProduct.price,
        stock: serverProduct.stock,
        status: 'price_changed',
        issue,
      }
    }

    return {
      ...item,
      name: serverProduct.name,
      price: serverProduct.price,
      stock: serverProduct.stock,
      status: 'valid',
      issue: null,
    }
  })

  const hasBlockingIssue = issues.some((issue) => issue.blocking)

  return {
    items: validatedItems,
    isValid: items.length > 0 && !hasBlockingIssue,
    issues,
  }
}
