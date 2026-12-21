import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'

import Header from '../../src/components/layout/Header'
import { formatViolations, getAxeViolations } from '../../src/test/axe'
import { renderWithProviders } from '../../src/test/render'

const expectedLinks = [
  ['Beranda', '/'],
  ['Katalog', '/catalog'],
  ['Tentang Toko', '/about'],
]

describe('Header', () => {
  it('contains only real route links and a contextual cart count', () => {
    renderWithProviders(<Header />)

    expectedLinks.forEach(([name, href]) => {
      expect(screen.getAllByRole('link', { name })[0]).toHaveAttribute('href', href)
    })
    expect(screen.getByRole('link', { name: 'Keranjang, 0 item' })).toHaveAttribute('href', '/cart')
  })

  it('opens mobile navigation, closes it with Escape, and returns focus to its trigger', async () => {
    const user = userEvent.setup()
    renderWithProviders(<Header />)
    const trigger = screen.getByRole('button', { name: 'Buka menu navigasi' })

    await user.click(trigger)
    expect(screen.getByRole('dialog', { name: 'Navigasi utama' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Tutup menu' })).toHaveFocus()

    await user.keyboard('{Escape}')
    expect(screen.queryByRole('dialog', { name: 'Navigasi utama' })).not.toBeInTheDocument()
    expect(trigger).toHaveFocus()
  })

  it('keeps keyboard focus inside the open mobile menu', async () => {
    const user = userEvent.setup()
    renderWithProviders(<Header />)

    await user.click(screen.getByRole('button', { name: 'Buka menu navigasi' }))

    const dialog = screen.getByRole('dialog', { name: 'Navigasi utama' })
    const closeButton = within(dialog).getByRole('button', { name: 'Tutup menu' })
    const cartLink = within(dialog).getByRole('link', { name: 'Keranjang, 0 item' })

    await user.tab()
    expect(within(dialog).getByRole('link', { name: 'Beranda' })).toHaveFocus()

    await user.tab()
    expect(within(dialog).getByRole('link', { name: 'Katalog' })).toHaveFocus()

    await user.tab()
    expect(cartLink).toHaveFocus()

    await user.tab()
    expect(within(dialog).getByRole('link', { name: 'Tentang Toko' })).toHaveFocus()

    await user.tab()
    expect(closeButton).toHaveFocus()

    await user.tab()
    expect(within(dialog).getByRole('link', { name: 'Beranda' })).toHaveFocus()

    await user.tab({ shift: true })
    expect(closeButton).toHaveFocus()
  })

  it('has no accessibility violations in its closed and open menu states', async () => {
    const user = userEvent.setup()
    const { container } = renderWithProviders(<Header />)

    expect(await getAxeViolations(container)).toEqual([])

    await user.click(screen.getByRole('button', { name: 'Buka menu navigasi' }))

    const violations = await getAxeViolations(container)
    expect(formatViolations(violations)).toBe('')
  })
})
