import { Outlet } from 'react-router-dom'

import Footer from './Footer'
import Header from './Header'

export default function Layout() {
  return (
    <>
      <a className="skip-link" href="#main-content">Lewati ke konten utama</a>
      <Header />
      <main id="main-content" tabIndex="-1">
        <Outlet />
      </main>
      <Footer />
    </>
  )
}
