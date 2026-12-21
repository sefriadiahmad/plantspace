import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'

import QuantityControl from '../../src/components/common/QuantityControl'
import { renderWithProviders } from '../../src/test/render'

describe('QuantityControl', () => {
  it('increments and decrements within the given bounds', async () => {
    const user = userEvent.setup()
    const onChange = vi.fn()
    renderWithProviders(<QuantityControl value={2} min={1} max={3} onChange={onChange} />)

    await user.click(screen.getByRole('button', { name: 'Tambah Jumlah' }))
    expect(onChange).toHaveBeenCalledWith(3)

    await user.click(screen.getByRole('button', { name: 'Kurangi Jumlah' }))
    expect(onChange).toHaveBeenCalledWith(1)
  })

  it('disables the buttons that would leave the allowed range', () => {
    renderWithProviders(<QuantityControl value={1} min={1} max={3} onChange={vi.fn()} />)

    expect(screen.getByRole('button', { name: 'Kurangi Jumlah' })).toBeDisabled()
    expect(screen.getByRole('button', { name: 'Tambah Jumlah' })).not.toBeDisabled()
  })
})
