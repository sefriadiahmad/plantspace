import { render } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'

import { CartProvider } from '../context/CartContext'

export function renderWithProviders(ui, { route = '/', ...options } = {}) {
  function Providers({ children }) {
    return (
      <MemoryRouter initialEntries={[route]}>
        <CartProvider>{children}</CartProvider>
      </MemoryRouter>
    )
  }

  return render(ui, { wrapper: Providers, ...options })
}
