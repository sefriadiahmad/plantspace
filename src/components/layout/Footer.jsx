import { NavLink } from 'react-router-dom'

const links = [
  ['Beranda', '/'],
  ['Katalog', '/catalog'],
  ['Keranjang', '/cart'],
  ['Tentang Toko', '/about'],
]

export default function Footer() {
  return (
    <footer className="site-footer">
      <p>Katalog simulasi PlantSpace untuk tanaman, pot, planter, dan perlengkapan berkebun.</p>
      <nav aria-label="Navigasi footer">
        <ul>
          {links.map(([name, to]) => (
            <li key={to}><NavLink to={to}>{name}</NavLink></li>
          ))}
        </ul>
      </nav>
    </footer>
  )
}
