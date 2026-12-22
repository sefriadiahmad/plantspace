import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'

const ToastContext = createContext(null)

export function ToastProvider({ children }) {
  const [toast, setToast] = useState(null)
  const [offset, setOffset] = useState(0)

  const showToast = useCallback((message) => {
    const header = document.querySelector('.site-header')
    setOffset(header ? header.offsetHeight : 0)
    setToast({ id: Date.now(), message })
  }, [])

  useEffect(() => {
    if (!toast) return undefined

    const update = () => {
      const header = document.querySelector('.site-header')
      if (header) setOffset(header.offsetHeight)
    }
    update()
    window.addEventListener('resize', update)

    const timer = setTimeout(() => setToast(null), 4000)
    return () => {
      clearTimeout(timer)
      window.removeEventListener('resize', update)
    }
  }, [toast])

  const value = useMemo(() => ({ showToast }), [showToast])

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div className="toast-region" style={{ top: `${offset + 12}px` }}>
        {toast ? (
          <p key={toast.id} className="toast" role="status">
            {toast.message}
          </p>
        ) : null}
      </div>
    </ToastContext.Provider>
  )
}

// eslint-disable-next-line react-refresh/only-export-components -- The hook must share ToastContext.
export function useToast() {
  const toast = useContext(ToastContext)
  if (!toast) throw new Error('useToast must be used within ToastProvider.')
  return toast
}
