import { render } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { formatViolations, getAxeViolations } from '../../src/test/axe'

describe('axe harness sanity', () => {
  it('detects a known violation', async () => {
    const { container } = render(
      <div>
        <img src="/x.png" />
      </div>,
    )

    const violations = await getAxeViolations(container)
    expect(violations.length).toBeGreaterThan(0)
    expect(formatViolations(violations)).toContain('image-alt')
  })
})
