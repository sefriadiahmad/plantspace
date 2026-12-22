import { useEffect, useRef, useState } from 'react'
import { NavLink } from 'react-router-dom'

import { useCart } from '../../context/CartContext'

const desktopNavLinks = [
  ['Beranda', '/'],
  ['Katalog', '/catalog'],
  ['Tentang Toko', '/about'],
]

const allLinks = [
  ['Beranda', '/'],
  ['Katalog', '/catalog'],
  ['Keranjang', '/cart'],
  ['Tentang Toko', '/about'],
]

const FOCUSABLE = 'a[href], button:not([disabled])'

function LeafMark() {
  return (
    <svg
      className="site-header__leaf"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
      <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
    </svg>
  )
}

function CartIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="9" cy="21" r="1" />
      <circle cx="20" cy="21" r="1" />
      <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
    </svg>
  )
}

function MenuIcon({ open }) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {open ? (
        <>
          <path d="M18 6L6 18" />
          <path d="M6 6l12 12" />
        </>
      ) : (
        <>
          <path d="M4 6h16" />
          <path d="M4 12h16" />
          <path d="M4 18h16" />
        </>
      )}
    </svg>
  )
}

function MobileNavLinks({ cartLabel, onNavigate }) {
  return (
    <ul>
      {allLinks.map(([name, to]) => (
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
      <div className="site-header__inner">
        <NavLink to="/" className="site-header__brand">
          <LeafMark />
          <span>PlantSpace</span>
        </NavLink>

        <div className="site-header__right">
          <nav className="site-header__desktop" aria-label="Navigasi utama">
            <ul>
              {desktopNavLinks.map(([name, to]) => (
                <li key={to}>
                  <NavLink to={to}>{name}</NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="site-header__actions">
            <NavLink to="/cart" className="site-header__cart" aria-label={cartLabel}>
              <CartIcon />
              <span className="site-header__cart-text">Keranjang</span>
              {itemCount > 0 ? <span className="site-header__badge">{itemCount}</span> : null}
            </NavLink>

            <button
              ref={triggerRef}
              type="button"
              className="site-header__menu"
              aria-label={open ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
              aria-expanded={open}
              onClick={() => setOpen((prev) => !prev)}
            >
              <MenuIcon open={open} />
            </button>
          </div>
        </div>
      </div>

      {open ? (
        <div
          ref={dialogRef}
          className="site-header__dialog"
          role="dialog"
          aria-modal="false"
          aria-label="Navigasi utama"
        >
          <nav aria-label="Navigasi utama mobile">
            <MobileNavLinks cartLabel={cartLabel} onNavigate={closeMenu} />
          </nav>
        </div>
      ) : null}
    </header>
  )
}
