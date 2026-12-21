import { screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { HttpResponse, delay, http } from 'msw'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import database from '../../db.json'
import App from '../../src/App'
import CatalogPage from '../../src/pages/CatalogPage'
import { formatViolations, getAxeViolations } from '../../src/test/axe'
import { renderWithProviders } from '../../src/test/render'
import { server } from '../../src/test/server'

function mockDesktopViewport(matches = true) {
  Object.defineProperty(window, 'matchMedia', {
    writable: true,
    configurable: true,
    value: vi.fn().mockImplementation((query) => ({
      matches: query.includes('1024') ? matches : false,
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    })),
  })
}

async function renderCatalog() {
  renderWithProviders(<CatalogPage />)
  await screen.findByRole('heading', { name: 'Katalog' })
}

function productNames() {
  return screen.getAllByRole('article').map((card) => within(card).getByRole('heading').textContent)
}

function filtersRegion() {
  return screen.getByRole('search', { name: 'Filter produk' })
}

function resultCount() {
  return screen.getByRole('status', { name: /Menampilkan \d+ produk/ })
}

describe('CatalogPage', () => {
  beforeEach(() => {
    mockDesktopViewport(true)
  })

  it('exposes the catalog route through the application shell', async () => {
    renderWithProviders(<App />, { route: '/catalog' })

    expect(await screen.findByRole('heading', { name: 'Katalog' })).toBeInTheDocument()
  })

  it('shows a loading state while the catalog request is in flight', async () => {
    server.use(
      http.get('*/api/products', async () => {
        await delay('infinite')
        return HttpResponse.json([])
      }),
    )

    renderWithProviders(<CatalogPage />)

    expect(screen.getByRole('status')).toHaveTextContent('Memuat produk')
  })

  it('shows an API error with a working Coba Lagi action', async () => {
    const user = userEvent.setup()
    const handler = vi
      .fn()
      .mockImplementationOnce(() => new HttpResponse(null, { status: 500 }))
      .mockImplementationOnce(() => HttpResponse.json(database.products))
    server.use(http.get('*/api/products', handler))

    renderWithProviders(<CatalogPage />)

    expect(await screen.findByRole('heading', { name: 'Produk belum dapat dimuat' })).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Coba lagi' }))
    expect(await screen.findByRole('heading', { name: 'Katalog' })).toBeInTheDocument()
    expect(handler).toHaveBeenCalledTimes(2)
  })

  it('shows the empty catalog state when the API returns no products', async () => {
    server.use(http.get('*/api/products', () => HttpResponse.json([])))

    renderWithProviders(<CatalogPage />)

    expect(await screen.findByRole('heading', { name: 'Katalog belum tersedia' })).toBeInTheDocument()
  })

  it('searches products by name without distinguishing letter case', async () => {
    const user = userEvent.setup()
    await renderCatalog()

    await user.type(within(filtersRegion()).getByLabelText('Cari produk'), '  MoNsTeRa  ')

    await waitFor(() => expect(productNames()).toEqual(['Monstera Deliciosa']))
    expect(resultCount()).toHaveTextContent('Menampilkan 1 produk')
  })

  it('filters by category and then by a dependent type option', async () => {
    const user = userEvent.setup()
    await renderCatalog()
    const filters = filtersRegion()

    await user.selectOptions(within(filters).getByLabelText('Kategori'), 'Tanaman')
    expect(within(filters).getByLabelText('Jenis')).toHaveDisplayValue('Semua jenis')
    expect(
      [...within(filters).getByLabelText('Jenis').options].map((option) => option.textContent),
    ).toEqual([
      'Semua jenis',
      'Tanaman Indoor',
      'Tanaman Outdoor',
      'Sukulen dan Kaktus',
      'Tanaman Berbunga',
      'Tanaman Herbal dan Obat',
    ])

    await user.selectOptions(within(filters).getByLabelText('Jenis'), 'Tanaman Indoor')

    await waitFor(() => expect(productNames()).toHaveLength(5))
    expect(resultCount()).toHaveTextContent('Menampilkan 5 produk')
  })

  it('resets the type when the category no longer owns the selected type', async () => {
    const user = userEvent.setup()
    await renderCatalog()
    const filters = filtersRegion()

    await user.selectOptions(within(filters).getByLabelText('Kategori'), 'Tanaman')
    await user.selectOptions(within(filters).getByLabelText('Jenis'), 'Tanaman Indoor')
    await user.selectOptions(within(filters).getByLabelText('Kategori'), 'Pot & Planter')

    expect(within(filters).getByLabelText('Jenis')).toHaveDisplayValue('Semua jenis')
    expect(
      [...within(filters).getByLabelText('Jenis').options].map((option) => option.textContent),
    ).toEqual(['Semua jenis', 'Pot', 'Planter'])
  })

  it('applies inclusive minimum and maximum price boundaries', async () => {
    const user = userEvent.setup()
    await renderCatalog()
    const filters = filtersRegion()

    await user.type(within(filters).getByLabelText('Harga minimum'), '65000')
    await user.type(within(filters).getByLabelText('Harga maksimum'), '65000')

    await waitFor(() => expect(productNames()).toEqual(['Sirih Gading Marble Queen']))
  })

  it('filters plant care difficulty and placement together', async () => {
    const user = userEvent.setup()
    await renderCatalog()
    const filters = filtersRegion()

    await user.selectOptions(within(filters).getByLabelText('Tingkat perawatan'), 'Sedang')
    await user.selectOptions(within(filters).getByLabelText('Penempatan'), 'Indoor')

    await waitFor(() =>
      expect(productNames()).toEqual(['Calathea Orbifolia', 'Philodendron Birkin']),
    )
  })

  it('supports multi-select stock status including both, one, and none', async () => {
    const user = userEvent.setup()
    await renderCatalog()
    const filters = filtersRegion()
    const available = within(filters).getByLabelText('Tersedia')
    const unavailable = within(filters).getByLabelText('Stok Habis')

    expect(available).toBeChecked()
    expect(unavailable).toBeChecked()
    expect(resultCount()).toHaveTextContent(`Menampilkan ${database.products.length} produk`)

    await user.click(available)
    await waitFor(() => expect(productNames()).toEqual([
      'Bambu Jepang',
      'Planter Beton Silinder',
      'Gunting Pangkas Mini',
    ]))

    await user.click(unavailable)
    expect(await screen.findByRole('heading', { name: 'Produk tidak ditemukan' })).toBeInTheDocument()
    expect(resultCount()).toHaveTextContent('Menampilkan 0 produk')

    await user.click(available)
    await user.click(unavailable)
    await waitFor(() =>
      expect(resultCount()).toHaveTextContent(`Menampilkan ${database.products.length} produk`),
    )
  })

  it('sorts by price ascending and descending while announcing the result count', async () => {
    const user = userEvent.setup()
    await renderCatalog()
    const filters = filtersRegion()

    await user.selectOptions(within(filters).getByLabelText('Urutkan'), 'Harga terendah')
    await waitFor(() => expect(productNames()[0]).toBe('Pot Plastik Terra'))
    expect(productNames().slice(0, 3)).toEqual([
      'Pot Plastik Terra',
      'Cocopeat Blok',
      'Media Tanam Serbaguna',
    ])

    await user.selectOptions(within(filters).getByLabelText('Urutkan'), 'Harga tertinggi')
    await waitFor(() => expect(productNames()[0]).toBe('Anggrek Bulan Putih'))
    expect(productNames().slice(0, 3)).toEqual([
      'Anggrek Bulan Putih',
      'Monstera Deliciosa',
      'Calathea Orbifolia',
    ])
  })

  it('shows a reverse price-range message and no misleading products', async () => {
    const user = userEvent.setup()
    await renderCatalog()
    const filters = filtersRegion()

    await user.type(within(filters).getByLabelText('Harga minimum'), '150000')
    await user.type(within(filters).getByLabelText('Harga maksimum'), '50000')

    expect(
      await screen.findByText('Harga minimum tidak boleh lebih besar dari harga maksimum.'),
    ).toBeInTheDocument()
    expect(screen.queryAllByRole('article')).toHaveLength(0)
    expect(resultCount()).toHaveTextContent('Menampilkan 0 produk')
  })

  it('shows a zero-result state with reset restoring API order and default filters', async () => {
    const user = userEvent.setup()
    await renderCatalog()
    const filters = filtersRegion()

    await user.type(within(filters).getByLabelText('Cari produk'), 'tidak ada produk ini')
    expect(await screen.findByRole('heading', { name: 'Produk tidak ditemukan' })).toBeInTheDocument()

    await user.click(within(filters).getByRole('button', { name: 'Reset filter' }))

    await waitFor(() =>
      expect(resultCount()).toHaveTextContent(`Menampilkan ${database.products.length} produk`),
    )
    expect(productNames().slice(0, 3)).toEqual([
      'Monstera Deliciosa',
      'Sirih Gading Marble Queen',
      'Lidah Mertua Laurentii',
    ])
    expect(within(filters).getByLabelText('Cari produk')).toHaveValue('')
    expect(within(filters).getByLabelText('Kategori')).toHaveDisplayValue('Semua kategori')
    expect(within(filters).getByLabelText('Urutkan')).toHaveDisplayValue('Urutan katalog')
    expect(within(filters).getByLabelText('Tersedia')).toBeChecked()
    expect(within(filters).getByLabelText('Stok Habis')).toBeChecked()
  })

  it('keeps mobile filter edits as a draft until Terapkan, and reset returns focus', async () => {
    mockDesktopViewport(false)
    const user = userEvent.setup()
    renderWithProviders(<CatalogPage />)
    await screen.findByRole('heading', { name: 'Katalog' })

    const trigger = screen.getByRole('button', { name: 'Buka filter' })
    await user.click(trigger)

    const dialog = screen.getByRole('dialog', { name: 'Filter produk' })
    await user.type(within(dialog).getByLabelText('Cari produk'), 'Monstera')
    expect(productNames().length).toBe(database.products.length)

    await user.click(within(dialog).getByRole('button', { name: 'Terapkan' }))
    await waitFor(() => expect(productNames()).toEqual(['Monstera Deliciosa']))

    await user.click(trigger)
    const openDialog = screen.getByRole('dialog', { name: 'Filter produk' })
    await user.click(within(openDialog).getByRole('button', { name: 'Reset filter' }))

    expect(screen.queryByRole('dialog', { name: 'Filter produk' })).not.toBeInTheDocument()
    expect(trigger).toHaveFocus()
    await waitFor(() =>
      expect(resultCount()).toHaveTextContent(`Menampilkan ${database.products.length} produk`),
    )
  })

  it('has no accessibility violations after products load', async () => {
    const { container } = renderWithProviders(<CatalogPage />)
    await screen.findByRole('heading', { name: 'Katalog' })

    const violations = await getAxeViolations(container)
    expect(formatViolations(violations)).toBe('')
  })
})
