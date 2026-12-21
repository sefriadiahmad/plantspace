import { describe, expect, it } from 'vitest'

import {
  buildAvailabilityMessage,
  buildCartCheckoutMessage,
  buildDirectOrderMessage,
  buildWhatsappUrl,
  isWhatsappConfigured,
} from '../../src/utils/whatsapp'

const product = {
  name: 'Monstera & #1',
  price: 185000,
}

describe('WhatsApp configuration', () => {
  it('accepts a public phone number after normalizing spaces, plus signs, and hyphens', () => {
    expect(isWhatsappConfigured('+62 812-3456-7890')).toBe(true)
  })

  it('rejects blank and non-digit numbers', () => {
    expect(isWhatsappConfigured('   ')).toBe(false)
    expect(isWhatsappConfigured('nomor-demo')).toBe(false)
  })
})

describe('WhatsApp messages', () => {
  it('builds a direct order message with product, quantity, and price', () => {
    const message = buildDirectOrderMessage(product, 2)

    expect(message).toContain('Produk: Monstera & #1')
    expect(message).toContain('Jumlah: 2')
    expect(message).toContain('Harga: Rp 185.000')
    expect(message).toContain('Mohon informasi ketersediaan dan proses pemesanan selanjutnya. Terima kasih.')
  })

  it('builds an availability message with the product name', () => {
    expect(buildAvailabilityMessage(product)).toContain('Produk: Monstera & #1')
  })

  it('builds a numbered cart checkout message with prices, subtotals, total, and closing', () => {
    const message = buildCartCheckoutMessage([
      { name: 'Monstera & #1', price: 185000, quantity: 2 },
      { name: 'Pot Tanah', price: 45000, quantity: 1 },
    ])

    expect(message).toContain('1. Monstera & #1')
    expect(message).toContain('2. Pot Tanah')
    expect(message).toContain('Harga: Rp 185.000')
    expect(message).toContain('Subtotal: Rp 370.000')
    expect(message).toContain('Estimasi total: Rp 415.000')
    expect(message).toContain('Mohon informasi ketersediaan dan proses pemesanan selanjutnya. Terima kasih.')
  })
})

describe('buildWhatsappUrl', () => {
  it('encodes line breaks, ampersands, hashes, and Indonesian currency punctuation', () => {
    const message = 'Baris satu\nMonstera & #1\nHarga: Rp 185.000'
    const url = buildWhatsappUrl('+62 812-3456-7890', message)

    expect(url).toBe(
      `https://wa.me/6281234567890?text=${encodeURIComponent('Baris satu\nMonstera & #1\nHarga: Rp 185.000')}`,
    )
  })

  it('returns null for an invalid target number', () => {
    expect(buildWhatsappUrl('bukan nomor', 'Halo')).toBeNull()
  })
})
