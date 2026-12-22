import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { HttpResponse, delay, http } from 'msw'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import database from '../../db.json'
import App from '../../src/App'
import CartPage from '../../src/pages/CartPage'
import { formatViolations, getAxeViolations } from '../../src/test/axe'
import { renderWithProviders } from '../../src/test/render'
import { server } from '../../src/test/server'

const plant1 = database.products.find((p) => p.id === 'plant-001') // price 185000, stock 8
const pot1 = database.products.find((p) => p.id === 'pot-001') // price 45000, stock 15

function seedCart(items) {
  localStorage.setItem('plantspace-cart', JSON.stringify(items))
}

describe('CartPage', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  it('shows empty cart state with a link to catalog', () => {
    renderWithProviders(<App />, { route: '/cart' })

    expect(screen.getByRole('heading', { level: 1, name: 'Keranjang' })).toBeInTheDocument()
    expect(screen.getByText(/Keranjang Anda masih kosong/i)).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /Lihat katalog/i })).toHaveAttribute('href', '/catalog')
    expect(document.title).toBe('PlantSpace | Keranjang')
  })

  it('renders cart items with image, name, price, subtotal, quantity bounds, remove, and total recalculation', async () => {
    const user = userEvent.setup()
    seedCart([
      {
        productId: plant1.id,
        name: plant1.name,
        price: plant1.price,
        image: plant1.images[0],
        quantity: 1,
        stock: 2,
      },
      {
        productId: pot1.id,
        name: pot1.name,
        price: pot1.price,
        image: pot1.images[0],
        quantity: 2,
        stock: 15,
      },
    ])

    server.use(
      http.get('*/api/products', () =>
        HttpResponse.json([
          { ...plant1, stock: 2 },
          { ...pot1, stock: 15 },
        ]),
      ),
    )

    renderWithProviders(<App />, { route: '/cart' })

    expect(await screen.findByText(plant1.name)).toBeInTheDocument()
    expect(screen.getByText(pot1.name)).toBeInTheDocument()
    expect(screen.getByText(/Rp\s?275\.000/)).toBeInTheDocument() // 185000 + 2*45000

    const plantRow = screen.getByRole('listitem', { name: plant1.name })
    const decrementBtn = within(plantRow).getByRole('button', { name: /Kurangi Jumlah/i })
    const incrementBtn = within(plantRow).getByRole('button', { name: /Tambah Jumlah/i })

    expect(decrementBtn).toBeDisabled()
    await user.click(incrementBtn)
    expect(incrementBtn).toBeDisabled() // clamped at stock 2
    expect(screen.getByText(/Rp\s?460\.000/)).toBeInTheDocument() // 2*185000 + 2*45000

    await user.click(within(plantRow).getByRole('button', { name: new RegExp(`Hapus ${plant1.name}`, 'i') }))
    expect(screen.queryByText(plant1.name)).not.toBeInTheDocument()
    const toast = screen.getByRole('status')
    expect(toast).toHaveTextContent(`${plant1.name} dihapus dari keranjang.`)
    expect(toast.closest('.toast-region')).not.toBeNull()
    const summary = screen.getByRole('complementary', { name: 'Ringkasan Belanja' })
    expect(within(summary).getByText(/Rp\s?90\.000/)).toBeInTheDocument()
  })

  it('shows loading state while validating cart', () => {
    seedCart([
      {
        productId: plant1.id,
        name: plant1.name,
        price: plant1.price,
        image: plant1.images[0],
        quantity: 1,
        stock: plant1.stock,
      },
    ])

    server.use(
      http.get('*/api/products', async () => {
        await delay('infinite')
        return HttpResponse.json([])
      }),
    )

    renderWithProviders(
      <CartPage store={{ whatsappNumber: '6281234567890', isWhatsappConfigured: true }} />,
      { route: '/cart' },
    )
    expect(screen.getByRole('status')).toHaveTextContent(/Memeriksa ketersediaan/i)
    expect(screen.getByRole('button', { name: /Checkout via WhatsApp/i })).toBeDisabled()
  })

  it('handles API validation error with retry', async () => {
    const user = userEvent.setup()
    seedCart([
      {
        productId: plant1.id,
        name: plant1.name,
        price: plant1.price,
        image: plant1.images[0],
        quantity: 1,
        stock: plant1.stock,
      },
    ])

    const handler = vi
      .fn()
      .mockImplementationOnce(() => new HttpResponse(null, { status: 500 }))
      .mockImplementationOnce(() => HttpResponse.json([plant1]))
    server.use(http.get('*/api/products', handler))

    renderWithProviders(
      <CartPage store={{ whatsappNumber: '6281234567890', isWhatsappConfigured: true }} />,
      { route: '/cart' },
    )

    expect(await screen.findByRole('alert')).toHaveTextContent(/belum dapat divalidasi/i)
    expect(screen.getByRole('button', { name: /Checkout via WhatsApp/i })).toBeDisabled()

    await user.click(screen.getByRole('button', { name: 'Coba lagi' }))
    expect(await screen.findByRole('button', { name: /Checkout via WhatsApp/i })).toBeEnabled()
  })

  it('warns on price change and recalculates total using latest server price', async () => {
    seedCart([
      {
        productId: plant1.id,
        name: plant1.name,
        price: 150000,
        image: plant1.images[0],
        quantity: 2,
        stock: plant1.stock,
      },
    ])

    server.use(http.get('*/api/products', () => HttpResponse.json([{ ...plant1, price: 200000 }])))

    renderWithProviders(
      <CartPage store={{ whatsappNumber: '6281234567890', isWhatsappConfigured: true }} />,
      { route: '/cart' },
    )

    expect(await screen.findByRole('alert')).toHaveTextContent(/Harga Monstera Deliciosa diperbarui/i)
    expect(screen.getAllByText(/Rp\s?400\.000/).length).toBeGreaterThan(0)
    expect(screen.getByRole('button', { name: /Checkout via WhatsApp/i })).toBeEnabled()
  })

  it('blocks checkout when an item is missing, out of stock, or exceeds stock without silently altering items', async () => {
    const user = userEvent.setup()
    seedCart([
      {
        productId: 'missing-id',
        name: 'Tanaman Lama',
        price: 50000,
        image: '/images/missing.webp',
        quantity: 1,
        stock: 3,
      },
      {
        productId: plant1.id,
        name: plant1.name,
        price: plant1.price,
        image: plant1.images[0],
        quantity: 5,
        stock: 8,
      },
      {
        productId: pot1.id,
        name: pot1.name,
        price: pot1.price,
        image: pot1.images[0],
        quantity: 1,
        stock: 5,
      },
    ])

    server.use(
      http.get('*/api/products', () =>
        HttpResponse.json([
          { ...plant1, stock: 2 },
          { ...pot1, stock: 0, stockStatus: 'out_of_stock' },
        ]),
      ),
    )

    renderWithProviders(
      <CartPage store={{ whatsappNumber: '6281234567890', isWhatsappConfigured: true }} />,
      { route: '/cart' },
    )

    const alert = await screen.findByRole('alert')
    expect(alert).toHaveTextContent(/Tanaman Lama tidak lagi tersedia/i)
    expect(alert).toHaveTextContent(/Stok Monstera Deliciosa tersisa 2/i)
    expect(alert).toHaveTextContent(/Pot Terracotta Klasik sedang habis stok/i)
    expect(screen.getByRole('button', { name: /Checkout via WhatsApp/i })).toBeDisabled()

    // Items are preserved in localStorage until user explicitly acts
    expect(JSON.parse(localStorage.getItem('plantspace-cart'))).toHaveLength(3)

    // Removing missing & out-of-stock items and reducing excess quantity restores valid checkout
    await user.click(screen.getByRole('button', { name: /Hapus Tanaman Lama/i }))
    await user.click(screen.getByRole('button', { name: /Hapus Pot Terracotta Klasik/i }))
    await user.click(screen.getByRole('button', { name: /Sesuaikan jumlah Monstera Deliciosa ke 2/i }))

    expect(screen.getByRole('button', { name: /Checkout via WhatsApp/i })).toBeEnabled()
  })

  it('revalidates immediately before checkout and opens WhatsApp URL with all items and total', async () => {
    const user = userEvent.setup()
    const openSpy = vi.spyOn(window, 'open').mockImplementation(() => null)

    seedCart([
      {
        productId: plant1.id,
        name: plant1.name,
        price: plant1.price,
        image: plant1.images[0],
        quantity: 1,
        stock: plant1.stock,
      },
      {
        productId: pot1.id,
        name: pot1.name,
        price: pot1.price,
        image: pot1.images[0],
        quantity: 2,
        stock: pot1.stock,
      },
    ])

    const apiSpy = vi.fn(() => HttpResponse.json([plant1, pot1]))
    server.use(http.get('*/api/products', apiSpy))

    renderWithProviders(
      <CartPage store={{ whatsappNumber: '6281234567890', isWhatsappConfigured: true }} />,
      { route: '/cart' },
    )

    const checkoutBtn = await screen.findByRole('button', { name: /Checkout via WhatsApp/i })
    expect(checkoutBtn).toBeEnabled()
    await user.click(checkoutBtn)

    expect(apiSpy).toHaveBeenCalledTimes(2)
    expect(openSpy).toHaveBeenCalledTimes(1)
    const [url] = openSpy.mock.calls[0]
    expect(url).toContain('https://wa.me/6281234567890?text=')
    const decoded = decodeURIComponent(url.split('?text=')[1])
    expect(decoded).toContain(plant1.name)
    expect(decoded).toContain(pot1.name)
    expect(decoded).toContain('275.000')

    openSpy.mockRestore()
  })

  it('never opens WhatsApp URL when WhatsApp number is unconfigured', async () => {
    const openSpy = vi.spyOn(window, 'open').mockImplementation(() => null)

    seedCart([
      {
        productId: plant1.id,
        name: plant1.name,
        price: plant1.price,
        image: plant1.images[0],
        quantity: 1,
        stock: plant1.stock,
      },
    ])

    server.use(http.get('*/api/products', () => HttpResponse.json([plant1])))

    renderWithProviders(
      <CartPage store={{ whatsappNumber: '', isWhatsappConfigured: false }} />,
      { route: '/cart' },
    )

    const checkoutBtn = await screen.findByRole('button', { name: /Checkout via WhatsApp/i })
    expect(checkoutBtn).toBeDisabled()
    expect(screen.getByText(/WhatsApp toko belum dikonfigurasi/i)).toBeInTheDocument()
    expect(openSpy).not.toHaveBeenCalled()

    openSpy.mockRestore()
  })

  it('has no accessibility violations on the cart page', async () => {
    seedCart([
      {
        productId: plant1.id,
        name: plant1.name,
        price: plant1.price,
        image: plant1.images[0],
        quantity: 1,
        stock: plant1.stock,
      },
    ])

    server.use(http.get('*/api/products', () => HttpResponse.json([plant1])))

    const { container } = renderWithProviders(
      <CartPage store={{ whatsappNumber: '6281234567890', isWhatsappConfigured: true }} />,
      { route: '/cart' },
    )

    await screen.findByText(plant1.name)
    const violations = await getAxeViolations(container)
    expect(violations, formatViolations(violations)).toEqual([])
  })
})
