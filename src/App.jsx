import { Route, Routes } from 'react-router-dom'

import Layout from './components/layout/Layout'
import { CartProvider } from './context/CartContext'

export default function App() {
  return (
    <CartProvider>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<h1>PlantSpace</h1>} />
        </Route>
      </Routes>
    </CartProvider>
  )
}
