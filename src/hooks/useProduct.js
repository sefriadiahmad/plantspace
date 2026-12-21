import { useCallback, useEffect, useRef, useState } from 'react'

import { getProduct } from '../services/products'

const initialState = { product: null, status: 'loading', error: null }

export function useProduct(id) {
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
        const product = await getProduct(id, controller.signal)
        if (requestId !== requestIdRef.current) return
        setState({
          product,
          status: product ? 'success' : 'not-found',
          error: null,
        })
      } catch (error) {
        if (error.name === 'AbortError' || requestId !== requestIdRef.current) return
        setState({ product: null, status: 'error', error })
      }
    }

    void request()
    return () => controller.abort()
  }, [id, retryKey])

  return { ...state, retry }
}
