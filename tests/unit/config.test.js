import { createElement } from 'react'
import { screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import App from '../../src/App'
import { getStoreConfig } from '../../src/config/store'
import { renderWithProviders } from '../../src/test/render'

describe('store configuration', () => {
  it('uses /api when no API base URL is configured', () => {
    expect(getStoreConfig({}).apiBaseUrl).toBe('/api')
  })

  it('marks an empty WhatsApp number as unavailable', () => {
    expect(getStoreConfig({ VITE_WHATSAPP_NUMBER: '   ' }).isWhatsappConfigured).toBe(false)
  })
})

describe('application shell', () => {
  it('provides a skip link and main landmark', () => {
    renderWithProviders(createElement(App))

    expect(screen.getByRole('link', { name: 'Lewati ke konten utama' })).toHaveAttribute(
      'href',
      '#main-content',
    )
    expect(screen.getByRole('main')).toHaveAttribute('id', 'main-content')
  })
})
