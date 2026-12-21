import { CartProvider } from './context/CartContext'

export default function App() {
  return (
    <CartProvider>
      <a className="skip-link" href="#main-content">
        Lewati ke konten utama
      </a>
      <main id="main-content" tabIndex="-1">
        <h1>PlantSpace</h1>
      </main>
    </CartProvider>
  )
}
