import { render } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'

import { CartProvider } from '../context/CartContext'
import { ToastProvider } from '../context/ToastContext'

export function renderWithProviders(ui, { route = '/', ...options } = {}) {
  function Providers({ children }) {
    return (
      <MemoryRouter initialEntries={[route]}>
        <CartProvider>
          <ToastProvider>{children}</ToastProvider>
        </CartProvider>
      </MemoryRouter>
    )
  }

  return render(ui, { wrapper: Providers, ...options })
}
