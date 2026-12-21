import { useCallback, useEffect, useMemo, useRef, useState } from 'react'

import { getProducts } from '../services/products'
import { validateCart } from '../utils/cart'

export function useCartValidation(items) {
  const [serverProducts, setServerProducts] = useState(null)
  const [status, setStatus] = useState(items.length > 0 ? 'loading' : 'idle')
  const [retryKey, setRetryKey] = useState(0)
  const requestIdRef = useRef(0)
  const hasItems = items.length > 0

  const retry = useCallback(() => {
    setStatus('loading')
    setRetryKey((key) => key + 1)
  }, [])

  useEffect(() => {
    if (!hasItems) return undefined

    const controller = new AbortController()
    const requestId = requestIdRef.current + 1
    requestIdRef.current = requestId

    const load = async () => {
      try {
        const products = await getProducts(controller.signal)
        if (requestId !== requestIdRef.current) return
        setServerProducts(products)
        setStatus('success')
      } catch (error) {
        if (error.name === 'AbortError' || requestId !== requestIdRef.current) return
        setStatus('error')
      }
    }

    void load()
    return () => controller.abort()
  }, [hasItems, retryKey])

  const revalidate = useCallback(async () => {
    if (!items.length) return { items: [], isValid: false, issues: [] }

    setStatus('loading')
    try {
      const products = await getProducts()
      setServerProducts(products)
      setStatus('success')
      return validateCart(items, products)
    } catch {
      setStatus('error')
      return null
    }
  }, [items])

  const validation = useMemo(() => {
    if (!hasItems) return { items: [], isValid: false, issues: [] }
    if (!serverProducts) return { items, isValid: false, issues: [] }
    return validateCart(items, serverProducts)
  }, [hasItems, items, serverProducts])

  return {
    validation,
    status: hasItems ? status : 'idle',
    retry,
    revalidate,
  }
}
