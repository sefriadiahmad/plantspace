import { useEffect, useRef } from 'react'
import { Outlet, useLocation } from 'react-router-dom'

import Footer from './Footer'
import Header from './Header'

export default function Layout() {
  const { pathname } = useLocation()
  const mainRef = useRef(null)
  const isInitialMount = useRef(true)

  useEffect(() => {
    if (isInitialMount.current) {
      isInitialMount.current = false
      return
    }

    const heading = mainRef.current?.querySelector('h1')
    if (heading) {
      if (!heading.hasAttribute('tabindex')) heading.setAttribute('tabindex', '-1')
      heading.focus()
      return
    }

    mainRef.current?.focus()
  }, [pathname])

  return (
    <>
      <a className="skip-link" href="#main-content">Lewati ke konten utama</a>
      <Header />
      <main id="main-content" ref={mainRef} tabIndex="-1">
        <Outlet />
      </main>
      <Footer />
    </>
  )
}
