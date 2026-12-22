import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { HttpResponse, delay, http } from 'msw'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import database from '../../db.json'
import App from '../../src/App'
import ProductActions from '../../src/components/product/ProductActions'
import { formatViolations, getAxeViolations } from '../../src/test/axe'
import { renderWithProviders } from '../../src/test/render'
import { server } from '../../src/test/server'

const plantProduct = database.products.find((p) => p.id === 'plant-001')
const potProduct = database.products.find((p) => p.id === 'pot-001')
const outOfStockProduct = database.products.find((p) => p.stock === 0)

describe('ProductPage and ProductActions', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  it('fetches the exact product ID, renders non-lazy primary image, gallery thumbnails, and plant care details', async () => {
    const user = userEvent.setup()
    const multiImagePlant = {
      ...plantProduct,
      images: ['/images/monstera-1.webp', '/images/monstera-2.webp'],
      attributes: {
        material: null,
        unknownKey: 'abaikan',
      },
    }

    const requestSpy = vi.fn(() => HttpResponse.json(multiImagePlant))
    server.use(http.get('*/api/products/plant-001', requestSpy))

    renderWithProviders(<App />, { route: '/product/plant-001' })

    expect(await screen.findByRole('heading', { level: 1, name: 'Monstera Deliciosa' })).toBeInTheDocument()
    expect(requestSpy).toHaveBeenCalledTimes(1)
    expect(document.title).toBe('Monstera Deliciosa | PlantSpace')

    const primaryImg = screen.getByRole('img', { name: /Monstera Deliciosa/i })
    expect(primaryImg).toHaveAttribute('loading', 'eager')

    const thumbButtons = screen.getAllByRole('button', { name: /Tampilkan foto/i })
    expect(thumbButtons).toHaveLength(2)
    expect(thumbButtons[0]).toHaveAttribute('aria-pressed', 'true')
    await user.click(thumbButtons[1])
    expect(thumbButtons[1]).toHaveAttribute('aria-pressed', 'true')
    expect(screen.getByRole('img', { name: /Monstera Deliciosa/i })).toHaveAttribute(
      'src',
      '/images/monstera-2.webp',
    )

    const main = screen.getByRole('main')
    expect(within(main).getByText(/Rp\s?185\.000/)).toBeInTheDocument()
    expect(within(main).getByText('Tanaman')).toBeInTheDocument()
    expect(within(main).getByText('Tanaman Indoor')).toBeInTheDocument()
    expect(within(main).getByText(plantProduct.size)).toBeInTheDocument()
    expect(within(main).getByText('Tersedia')).toBeInTheDocument()

    // Plant care attributes appear for a plant
    expect(screen.getByText('Mudah')).toBeInTheDocument()
    expect(screen.getByText(plantProduct.care.lightRequirement)).toBeInTheDocument()
    expect(screen.getByText(plantProduct.care.wateringFrequency)).toBeInTheDocument()
    expect(screen.getByText('Indoor')).toBeInTheDocument()

    // Null or unknown attributes are ignored
    expect(screen.queryByText('Bahan')).not.toBeInTheDocument()
    expect(screen.queryByText('abaikan')).not.toBeInTheDocument()
  })

  it('renders material attribute for non-plant products and omits plant care section', async () => {
    server.use(http.get('*/api/products/pot-001', () => HttpResponse.json(potProduct)))

    renderWithProviders(<App />, { route: '/product/pot-001' })

    expect(await screen.findByRole('heading', { level: 1, name: 'Pot Terracotta Klasik' })).toBeInTheDocument()
    expect(screen.getByText('Bahan')).toBeInTheDocument()
    expect(screen.getByText('Terracotta')).toBeInTheDocument()
    expect(screen.queryByRole('heading', { name: /Panduan Perawatan/i })).not.toBeInTheDocument()
  })

  it('clamps quantity to stock, adds to cart, and opens direct-order WhatsApp URL when configured', async () => {
    const user = userEvent.setup()
    const openSpy = vi.spyOn(window, 'open').mockImplementation(() => null)
    const limitedProduct = { ...plantProduct, stock: 2 }

    renderWithProviders(
      <ProductActions
        product={limitedProduct}
        store={{ whatsappNumber: '6281234567890', isWhatsappConfigured: true }}
      />,
    )

    const addBtn = screen.getByRole('button', { name: /Tambah Jumlah/i })
    const subtractBtn = screen.getByRole('button', { name: /Kurangi Jumlah/i })
    expect(subtractBtn).toBeDisabled()

    await user.click(addBtn)
    expect(addBtn).toBeDisabled()
    expect(within(screen.getByRole('group', { name: 'Jumlah' })).getByText('2')).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: /Tambah ke keranjang/i }))
    expect(screen.getByRole('status')).toHaveTextContent(/ditambahkan ke keranjang/i)

    await user.click(screen.getByRole('button', { name: /Beli langsung via WhatsApp/i }))
    expect(openSpy).toHaveBeenCalledWith(
      expect.stringContaining('https://wa.me/6281234567890?text='),
      '_blank',
      'noopener,noreferrer',
    )

    openSpy.mockRestore()
  })

  it('disables direct-order WhatsApp CTA with clear message when unconfigured', () => {
    renderWithProviders(
      <ProductActions
        product={plantProduct}
        store={{ whatsappNumber: '', isWhatsappConfigured: false }}
      />,
    )

    expect(screen.getByRole('button', { name: /Beli langsung via WhatsApp/i })).toBeDisabled()
    expect(screen.getByText(/WhatsApp toko belum dikonfigurasi/i)).toBeInTheDocument()
  })

  it('shows only availability action for out-of-stock products', async () => {
    const user = userEvent.setup()
    const openSpy = vi.spyOn(window, 'open').mockImplementation(() => null)

    renderWithProviders(
      <ProductActions
        product={outOfStockProduct}
        store={{ whatsappNumber: '6281234567890', isWhatsappConfigured: true }}
      />,
    )

    expect(screen.queryByRole('group', { name: 'Jumlah' })).not.toBeInTheDocument()
    expect(screen.queryByRole('button', { name: /Tambah ke keranjang/i })).not.toBeInTheDocument()
    expect(screen.queryByRole('button', { name: /Beli langsung/i })).not.toBeInTheDocument()

    const askBtn = screen.getByRole('button', { name: /Tanyakan ketersediaan/i })
    await user.click(askBtn)
    expect(openSpy).toHaveBeenCalledWith(
      expect.stringContaining('https://wa.me/6281234567890?text='),
      '_blank',
      'noopener,noreferrer',
    )

    openSpy.mockRestore()
  })

  it('shows loading, API error retry, and not-found recovery link to catalog', async () => {
    const user = userEvent.setup()
    server.use(
      http.get('*/api/products/plant-001', async () => {
        await delay('infinite')
        return HttpResponse.json(null)
      }),
    )

    const { unmount } = renderWithProviders(<App />, { route: '/product/plant-001' })
    expect(screen.getByRole('status')).toHaveTextContent('Memuat produk')
    unmount()

    const errorThenMissing = vi
      .fn()
      .mockImplementationOnce(() => new HttpResponse(null, { status: 500 }))
      .mockImplementationOnce(() => new HttpResponse(null, { status: 404 }))
    server.use(http.get('*/api/products/tidak-ada', errorThenMissing))

    renderWithProviders(<App />, { route: '/product/tidak-ada' })
    expect(await screen.findByRole('heading', { name: 'Produk belum dapat dimuat' })).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Coba lagi' }))
    expect(await screen.findByRole('heading', { name: 'Produk tidak ditemukan' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /Kembali ke katalog/i })).toHaveAttribute('href', '/catalog')
  })

  it('has no accessibility violations on the product detail page', async () => {
    server.use(http.get('*/api/products/plant-001', () => HttpResponse.json(plantProduct)))

    const { container } = renderWithProviders(<App />, { route: '/product/plant-001' })
    await screen.findByRole('heading', { level: 1, name: 'Monstera Deliciosa' })

    const violations = await getAxeViolations(container)
    expect(violations, formatViolations(violations)).toEqual([])
  })
})
