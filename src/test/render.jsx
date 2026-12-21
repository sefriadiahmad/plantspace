import { render } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'

import { CartProvider } from '../context/CartContext'

// eslint-disable-next-line react-refresh/only-export-components -- Test-only provider wrapper.
function Providers({ children }) {
  return (
    <MemoryRouter>
      <CartProvider>{children}</CartProvider>
    </MemoryRouter>
  )
}

export function renderWithProviders(ui, options = {}) {
  return render(ui, { wrapper: Providers, ...options })
}
