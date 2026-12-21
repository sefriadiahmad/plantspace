import { Route, Routes } from 'react-router-dom'

import Layout from './components/layout/Layout'
import { CartProvider } from './context/CartContext'
import CatalogPage from './pages/CatalogPage'

export default function App() {
  return (
    <CartProvider>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<h1>PlantSpace</h1>} />
          <Route path="catalog" element={<CatalogPage />} />
        </Route>
      </Routes>
    </CartProvider>
  )
}
