import { NavLink } from 'react-router-dom'

import { CATEGORIES } from '../../config/filters'

const navLinks = [
  ['Beranda', '/'],
  ['Katalog', '/catalog'],
  ['Keranjang', '/cart'],
  ['Tentang Toko', '/about'],
]

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <div className="site-footer__columns">
          <div className="site-footer__col">
            <h2>Navigasi</h2>
            <nav aria-label="Navigasi footer">
              <ul>
                {navLinks.map(([name, to]) => (
                  <li key={to}><NavLink to={to}>{name}</NavLink></li>
                ))}
              </ul>
            </nav>
          </div>

          <div className="site-footer__col">
            <h2>Kategori</h2>
            <ul className="site-footer__list">
              {CATEGORIES.map((category) => (
                <li key={category}>
                  <NavLink to={`/catalog?category=${encodeURIComponent(category)}`}>
                    {category}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>

          <div className="site-footer__col">
            <h2>Toko Simulasi</h2>
            <p className="site-footer__meta">
              Katalog simulasi PlantSpace untuk tanaman hias, pot, planter, dan perlengkapan berkebun.
            </p>
            <p className="site-footer__meta">Senin sampai Sabtu, 09.00 - 17.00 WIB</p>
            <NavLink className="site-footer__about-link" to="/about">
              Lihat informasi toko
            </NavLink>
          </div>
        </div>

        <div className="site-footer__bottom">
          <p>Studio Katalog PlantSpace (proyek demonstrasi daring).</p>
          <p>© 2026 PlantSpace. Katalog simulasi portofolio.</p>
        </div>
      </div>

      <p className="site-footer__wordmark" aria-hidden="true">PlantSpace</p>
    </footer>
  )
}
