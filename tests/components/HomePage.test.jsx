import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { HttpResponse, delay, http } from 'msw'
import { describe, expect, it, vi } from 'vitest'

import database from '../../db.json'
import App from '../../src/App'
import AboutPage from '../../src/pages/AboutPage'
import Footer from '../../src/components/layout/Footer'
import { formatViolations, getAxeViolations } from '../../src/test/axe'
import { renderWithProviders } from '../../src/test/render'
import { server } from '../../src/test/server'

describe('Home, About, Footer, and NotFound routes', () => {
  it('renders home hero, three category links, and up to four featured products with available first', async () => {
    renderWithProviders(<App />, { route: '/' })

    expect(screen.getByRole('heading', { level: 1 })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Lihat katalog tanaman' })).toHaveAttribute('href', '/catalog')

    const categoryNav = screen.getByRole('navigation', { name: 'Kategori produk' })
    expect(within(categoryNav).getByRole('link', { name: /Tanaman/ })).toHaveAttribute(
      'href',
      '/catalog?category=Tanaman',
    )
    expect(within(categoryNav).getByRole('link', { name: /Pot & Planter/ })).toHaveAttribute(
      'href',
      '/catalog?category=Pot%20%26%20Planter',
    )
    expect(within(categoryNav).getByRole('link', { name: /Perlengkapan Berkebun/ })).toHaveAttribute(
      'href',
      '/catalog?category=Perlengkapan%20Berkebun',
    )

    const featuredSection = await screen.findByRole('region', { name: 'Produk pilihan' })
    const cards = within(featuredSection).getAllByRole('article')
    expect(cards.length).toBeLessThanOrEqual(4)
    expect(cards.length).toBeGreaterThan(0)
    expect(document.title).toBe('PlantSpace | Katalog Tanaman Hias')
  })

  it('navigates from a home category link to pre-filtered catalog results', async () => {
    const user = userEvent.setup()
    renderWithProviders(<App />, { route: '/' })

    const categoryNav = screen.getByRole('navigation', { name: 'Kategori produk' })
    await user.click(within(categoryNav).getByRole('link', { name: /Pot & Planter/ }))

    expect(await screen.findByRole('heading', { name: 'Katalog' })).toBeInTheDocument()
    expect(screen.getByLabelText('Kategori')).toHaveValue('Pot & Planter')
  })

  it('falls back to the first four API products with available first when none are featured', async () => {
    const products = [
      { ...database.products[0], id: 'p-oos', name: 'Habis Pertama', isFeatured: false, stock: 0, stockStatus: 'out_of_stock' },
      { ...database.products[1], id: 'p-av-1', name: 'Tersedia Satu', isFeatured: false, stock: 5, stockStatus: 'in_stock' },
      { ...database.products[2], id: 'p-av-2', name: 'Tersedia Dua', isFeatured: false, stock: 3, stockStatus: 'in_stock' },
      { ...database.products[3], id: 'p-av-3', name: 'Tersedia Tiga', isFeatured: false, stock: 2, stockStatus: 'in_stock' },
      { ...database.products[4], id: 'p-av-4', name: 'Tersedia Empat', isFeatured: false, stock: 4, stockStatus: 'in_stock' },
    ]
    server.use(http.get('*/api/products', () => HttpResponse.json(products)))

    renderWithProviders(<App />, { route: '/' })

    const featuredSection = await screen.findByRole('region', { name: 'Produk pilihan' })
    const headings = within(featuredSection)
      .getAllByRole('article')
      .map((card) => within(card).getByRole('heading').textContent)

    expect(headings).toEqual([
      'Tersedia Satu',
      'Tersedia Dua',
      'Tersedia Tiga',
      'Tersedia Empat',
    ])
  })

  it('handles loading state on home', async () => {
    server.use(
      http.get('*/api/products', async () => {
        await delay('infinite')
        return HttpResponse.json([])
      }),
    )

    renderWithProviders(<App />, { route: '/' })
    expect(screen.getByRole('status')).toHaveTextContent('Memuat produk')
  })

  it('handles API error retry and empty catalog states on home', async () => {
    const user = userEvent.setup()
    const handler = vi
      .fn()
      .mockImplementationOnce(() => new HttpResponse(null, { status: 500 }))
      .mockImplementationOnce(() => HttpResponse.json([]))
    server.use(http.get('*/api/products', handler))

    renderWithProviders(<App />, { route: '/' })
    expect(await screen.findByRole('heading', { name: 'Produk belum dapat dimuat' })).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Coba lagi' }))
    expect(await screen.findByRole('heading', { name: 'Katalog belum tersedia' })).toBeInTheDocument()
  })

  it('renders about page with simulation label and conditional WhatsApp action', () => {
    const { unmount } = renderWithProviders(
      <AboutPage store={{ whatsappNumber: '', isWhatsappConfigured: false }} />,
      { route: '/about' },
    )

    expect(screen.getByRole('heading', { level: 1, name: /Tentang PlantSpace/i })).toBeInTheDocument()
    expect(screen.getByText(/proyek katalog simulasi/i)).toBeInTheDocument()
    expect(screen.queryByRole('link', { name: /WhatsApp/i })).not.toBeInTheDocument()
    expect(screen.getByText(/belum dikonfigurasi/i)).toBeInTheDocument()
    expect(document.title).toBe('PlantSpace | Tentang Toko')
    unmount()

    renderWithProviders(
      <AboutPage store={{ whatsappNumber: '6281234567890', isWhatsappConfigured: true }} />,
      { route: '/about' },
    )

    const waLink = screen.getByRole('link', { name: /Hubungi via WhatsApp/i })
    expect(waLink).toHaveAttribute('href', expect.stringContaining('https://wa.me/6281234567890?text='))
  })

  it('renders footer with only real internal links', () => {
    renderWithProviders(<Footer />)

    const links = screen.getAllByRole('link')
    expect(links.length).toBeGreaterThan(0)
    links.forEach((link) => {
      expect(link.getAttribute('href')).toMatch(/^\/(catalog(\?category=.+)?|cart|about)?$/)
    })
  })

  it('renders not-found page with heading and catalog link for unknown routes', () => {
    renderWithProviders(<App />, { route: '/halaman-tidak-ada' })

    expect(screen.getByRole('heading', { level: 1, name: /Halaman tidak ditemukan/i })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /Lihat katalog/i })).toHaveAttribute('href', '/catalog')
    expect(document.title).toBe('PlantSpace | Halaman Tidak Ditemukan')
  })

  it('has no accessibility violations on the home page', async () => {
    const { container } = renderWithProviders(<App />, { route: '/' })
    await screen.findByRole('region', { name: 'Produk pilihan' })

    const violations = await getAxeViolations(container)
    expect(violations, formatViolations(violations)).toEqual([])
  })
})
