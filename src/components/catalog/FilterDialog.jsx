import { useEffect, useRef, useState } from 'react'

import { INITIAL_FILTERS, applyFilterChange, getTypesForCategory } from '../../config/filters'
import CatalogFilters from './CatalogFilters'

const FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled])'

export default function FilterDialog({
  open,
  filters,
  onApply,
  onReset,
  onClose,
}) {
  if (!open) return null

  return (
    <FilterDialogPanel
      filters={filters}
      onApply={onApply}
      onReset={onReset}
      onClose={onClose}
    />
  )
}

function FilterDialogPanel({
  filters,
  onApply,
  onReset,
  onClose,
}) {
  const dialogRef = useRef(null)
  const [draft, setDraft] = useState(filters)

  useEffect(() => {
    const focusable = dialogRef.current?.querySelectorAll(FOCUSABLE)
    focusable?.[0]?.focus()

    function onKeyDown(event) {
      if (event.key === 'Escape') {
        onClose()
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
  }, [onClose])

  function updateDraft(patch) {
    setDraft((current) => applyFilterChange(current, patch))
  }

  function handleReset() {
    setDraft(INITIAL_FILTERS)
    onReset()
  }

  return (
    <div
      ref={dialogRef}
      className="filter-dialog"
      role="dialog"
      aria-modal="true"
      aria-labelledby="filter-dialog-title"
    >
      <div className="filter-dialog__header">
        <h2 id="filter-dialog-title">Filter produk</h2>
        <button type="button" onClick={onClose}>Tutup filter</button>
      </div>

      <CatalogFilters
        filters={draft}
        onChange={updateDraft}
        onReset={handleReset}
        types={getTypesForCategory(draft.category)}
        showActions={false}
        idPrefix="mobile-filter"
      />

      <div className="filter-dialog__actions">
        <button type="button" onClick={handleReset}>Reset filter</button>
        <button
          type="button"
          onClick={() => {
            onApply(draft)
            onClose()
          }}
        >
          Terapkan
        </button>
      </div>
    </div>
  )
}
