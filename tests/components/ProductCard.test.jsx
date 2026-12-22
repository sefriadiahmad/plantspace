import { fireEvent, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'

import ProductCard from '../../src/components/catalog/ProductCard'
import ProductImage from '../../src/components/common/ProductImage'
import { formatViolations, getAxeViolations } from '../../src/test/axe'
import { renderWithProviders } from '../../src/test/render'

const availableProduct = {
  id: 'plant-001',
  name: 'Monstera Deliciosa',
  category: 'Tanaman',
  type: 'Tanaman Indoor',
  price: 185000,
  images: ['/images/monstera-deliciosa-1.webp'],
  stock: 3,
  stockStatus: 'in_stock',
}

const unavailableProduct = { ...availableProduct, id: 'plant-002', stock: 0, stockStatus: 'out_of_stock' }

describe('ProductCard', () => {
  it('shows product information and links to the exact product detail route', () => {
    renderWithProviders(<ProductCard product={availableProduct} />)

    expect(screen.getByRole('link', { name: /monstera deliciosa/i })).toHaveAttribute('href', '/product/plant-001')
    expect(screen.getByRole('img', { name: 'Monstera Deliciosa' })).toBeInTheDocument()
    expect(screen.getByText('Tanaman · Tanaman Indoor')).toBeInTheDocument()
    expect(screen.getByText((_, element) => element?.textContent?.replace(/\s/g, '') === 'Rp185.000')).toBeInTheDocument()
    expect(screen.getByText('Tersedia')).toBeInTheDocument()
    const addButton = screen.getByRole('button', { name: 'Tambah Monstera Deliciosa ke keranjang' })
    expect(addButton).toBeInTheDocument()
    expect(addButton).toHaveTextContent('Tambah +')
  })

  it('adds an available product and announces the outcome without moving focus', async () => {
    const user = userEvent.setup()
    renderWithProviders(<ProductCard product={availableProduct} />)
    const button = screen.getByRole('button', { name: 'Tambah Monstera Deliciosa ke keranjang' })

    await user.click(button)

    const toast = screen.getByRole('status')
    expect(toast).toHaveTextContent('Monstera Deliciosa ditambahkan ke keranjang.')
    expect(toast.closest('.toast-region')).not.toBeNull()
    expect(button).toHaveFocus()
  })

  it('keeps an unavailable product discoverable but purchase actions are disabled', () => {
    renderWithProviders(<ProductCard product={unavailableProduct} />)

    expect(screen.getByRole('link', { name: /monstera deliciosa/i })).toHaveAttribute('href', '/product/plant-002')
    expect(screen.getByText('Stok Habis')).toBeInTheDocument()
    const addButton = screen.getByRole('button', { name: 'Tambah Monstera Deliciosa ke keranjang' })
    expect(addButton).toBeInTheDocument()
    expect(addButton).toBeDisabled()
  })

  it('has no accessibility violations', async () => {
    const { container } = renderWithProviders(<ProductCard product={availableProduct} />)

    const violations = await getAxeViolations(container)
    expect(formatViolations(violations)).toBe('')
  })
})

describe('ProductImage', () => {
  it('preserves the product alt text and image area when an image fails', () => {
    renderWithProviders(<ProductImage images={availableProduct.images} alt="Monstera Deliciosa" />)
    const image = screen.getByRole('img', { name: 'Monstera Deliciosa' })

    fireEvent.error(image)

    expect(screen.getByRole('img', { name: 'Monstera Deliciosa' })).toHaveAttribute('data-fallback', 'true')
  })
})
