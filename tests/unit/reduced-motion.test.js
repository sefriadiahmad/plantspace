import { act, renderHook } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'

import { useReducedMotion } from '../../src/hooks/useReducedMotion'

describe('useReducedMotion', () => {
  it('reads prefers-reduced-motion and updates on media query change', () => {
    let listener = null
    let matches = true

    Object.defineProperty(window, 'matchMedia', {
      writable: true,
      configurable: true,
      value: vi.fn().mockImplementation(() => ({
        get matches() {
          return matches
        },
        addEventListener: (_event, cb) => {
          listener = cb
        },
        removeEventListener: vi.fn(),
      })),
    })

    const { result } = renderHook(() => useReducedMotion())
    expect(result.current).toBe(true)

    act(() => {
      matches = false
      listener?.()
    })
    expect(result.current).toBe(false)
  })
})
