import { screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Route, Routes } from 'react-router-dom'

import Footer from '../../src/components/layout/Footer'
import Layout from '../../src/components/layout/Layout'
import { renderWithProviders } from '../../src/test/render'

const expectedLinks = [
  ['Beranda', '/'],
  ['Katalog', '/catalog'],
  ['Keranjang', '/cart'],
  ['Tentang Toko', '/about'],
]

describe('Footer', () => {
  it('contains only real internal route links', () => {
    renderWithProviders(<Footer />)

    expectedLinks.forEach(([name, href]) => {
      expect(screen.getByRole('link', { name })).toHaveAttribute('href', href)
    })
  })
})

describe('Layout', () => {
  it('renders the outlet content inside the main landmark with a skip link', () => {
    renderWithProviders(
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<h2>Katalog Tanaman</h2>} />
        </Route>
      </Routes>,
    )

    expect(screen.getByRole('link', { name: 'Lewati ke konten utama' })).toHaveAttribute('href', '#main-content')
    expect(screen.getByRole('main')).toHaveAttribute('id', 'main-content')
    expect(screen.getByRole('heading', { name: 'Katalog Tanaman' })).toBeInTheDocument()
  })
})
