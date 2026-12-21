import { formatRupiah } from './currency'

function normalizeWhatsappNumber(number) {
  return String(number ?? '').replace(/[\s+-]/g, '')
}

export function isWhatsappConfigured(number) {
  return /^\d+$/.test(normalizeWhatsappNumber(number))
}

export function buildWhatsappUrl(number, message) {
  const normalizedNumber = normalizeWhatsappNumber(number)

  if (!isWhatsappConfigured(normalizedNumber)) return null

  return `https://wa.me/${normalizedNumber}?text=${encodeURIComponent(message)}`
}

export function buildDirectOrderMessage(product, quantity) {
  return `Halo PlantSpace, saya tertarik memesan produk berikut:\n\nProduk: ${product.name}\nJumlah: ${quantity}\nHarga: ${formatRupiah(product.price)}\n\nMohon informasi ketersediaan dan proses pemesanan selanjutnya. Terima kasih.`
}

export function buildAvailabilityMessage(product) {
  return `Halo PlantSpace, saya ingin menanyakan ketersediaan produk berikut:\n\nProduk: ${product.name}\n\nApakah produk tersebut tersedia kembali atau dapat dipesan? Terima kasih.`
}

export function buildCartCheckoutMessage(items) {
  const orderLines = items.map((item, index) => {
    const subtotal = item.price * item.quantity
    return `${index + 1}. ${item.name}\n   Jumlah: ${item.quantity}\n   Harga: ${formatRupiah(item.price)}\n   Subtotal: ${formatRupiah(subtotal)}`
  })
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0)

  return `Halo PlantSpace, saya ingin memesan produk berikut:\n\n${orderLines.join('\n\n')}\n\nEstimasi total: ${formatRupiah(total)}\n\nMohon informasi ketersediaan dan proses pemesanan selanjutnya. Terima kasih.`
}
