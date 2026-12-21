import { useEffect, useRef, useState } from 'react'
import { NavLink } from 'react-router-dom'

import { useCart } from '../../context/CartContext'

const links = [
  ['Beranda', '/'],
  ['Katalog', '/catalog'],
  ['Keranjang', '/cart'],
  ['Tentang Toko', '/about'],
]

const FOCUSABLE = 'a[href], button:not([disabled])'

function NavLinks({ cartLabel, onNavigate }) {
  return (
    <ul>
      {links.map(([name, to]) => (
        <li key={to}>
          <NavLink to={to} onClick={onNavigate} aria-label={to === '/cart' ? cartLabel : undefined}>
            {name}
          </NavLink>
        </li>
      ))}
    </ul>
  )
}

export default function Header() {
  const { itemCount } = useCart()
  const [open, setOpen] = useState(false)
  const triggerRef = useRef(null)
  const dialogRef = useRef(null)
  const cartLabel = `Keranjang, ${itemCount} item`

  function closeMenu() {
    setOpen(false)
    triggerRef.current?.focus()
  }

  useEffect(() => {
    if (!open) return undefined

    const focusable = dialogRef.current?.querySelectorAll(FOCUSABLE)
    focusable?.[0]?.focus()

    function onKeyDown(event) {
      if (event.key === 'Escape') {
        closeMenu()
        return
      }

      if (event.key !== 'Tab') return

      const items = [...(dialogRef.current?.querySelectorAll(FOCUSABLE) ?? [])]
      if (!items.length) return

      const current = items.indexOf(document.activeElement)
      const next = event.shiftKey
        ? (current <= 0 ? items.length - 1 : current - 1)
        : (current === items.length - 1 || current === -1 ? 0 : current + 1)

      event.preventDefault()
      items[next].focus()
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [open])

  return (
    <header className="site-header">
      <NavLink to="/" className="site-header__brand">PlantSpace</NavLink>
      <nav className="site-header__desktop" aria-label="Navigasi utama">
        <NavLinks cartLabel={cartLabel} />
      </nav>
      <button
        ref={triggerRef}
        type="button"
        className="site-header__menu"
        aria-expanded={open}
        onClick={() => setOpen(true)}
      >
        Buka menu navigasi
      </button>
      {open ? (
        <div
          ref={dialogRef}
          className="site-header__dialog"
          role="dialog"
          aria-modal="true"
          aria-label="Navigasi utama"
        >
          <button type="button" className="site-header__close" onClick={closeMenu}>Tutup menu</button>
          <nav aria-label="Navigasi utama mobile">
            <NavLinks cartLabel={cartLabel} onNavigate={closeMenu} />
          </nav>
        </div>
      ) : null}
    </header>
  )
}
