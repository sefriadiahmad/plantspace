import { useCallback, useEffect, useRef, useState } from 'react'

import { getProducts } from '../services/products'

const initialState = { products: [], status: 'loading', error: null }

export function useProducts() {
  const [state, setState] = useState(initialState)
  const [retryKey, setRetryKey] = useState(0)
  const requestIdRef = useRef(0)

  const retry = useCallback(() => {
    setState(initialState)
    setRetryKey((key) => key + 1)
  }, [])

  useEffect(() => {
    const controller = new AbortController()
    const requestId = requestIdRef.current + 1
    requestIdRef.current = requestId

    const request = async () => {
      try {
        const products = await getProducts(controller.signal)
        if (requestId !== requestIdRef.current) return
        setState({ products, status: products.length ? 'success' : 'empty', error: null })
      } catch (error) {
        if (error.name === 'AbortError' || requestId !== requestIdRef.current) return
        setState({ products: [], status: 'error', error })
      }
    }

    void request()
    return () => controller.abort()
  }, [retryKey])

  return { ...state, retry }
}
