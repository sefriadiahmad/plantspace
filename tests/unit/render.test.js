import { createElement } from 'react'
import { screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { useCart } from '../../src/context/CartContext'
import { renderWithProviders } from '../../src/test/render'

function CartCount() {
  return createElement('p', null, useCart().itemCount)
}

describe('renderWithProviders', () => {
  it('provides the cart context and a memory router', () => {
    renderWithProviders(createElement(CartCount))

    expect(screen.getByText('0')).toBeInTheDocument()
  })
})
