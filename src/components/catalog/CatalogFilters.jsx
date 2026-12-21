import {
  CATEGORIES,
  DIFFICULTIES,
  PLACEMENTS,
  SORT_OPTIONS,
} from '../../config/filters'

function toggleStockStatus(statuses, value) {
  return statuses.includes(value)
    ? statuses.filter((status) => status !== value)
    : [...statuses, value]
}

export default function CatalogFilters({
  filters,
  onChange,
  onReset,
  types,
  showActions = true,
  idPrefix = 'catalog',
}) {
  const queryId = `${idPrefix}-query`
  const categoryId = `${idPrefix}-category`
  const typeId = `${idPrefix}-type`
  const minPriceId = `${idPrefix}-min-price`
  const maxPriceId = `${idPrefix}-max-price`
  const difficultyId = `${idPrefix}-difficulty`
  const placementId = `${idPrefix}-placement`
  const sortId = `${idPrefix}-sort`

  return (
    <form
      className="catalog-filters"
      role="search"
      aria-label="Filter produk"
      onSubmit={(event) => event.preventDefault()}
    >
      <div className="catalog-filters__field">
        <label htmlFor={queryId}>Cari produk</label>
        <input
          id={queryId}
          type="search"
          value={filters.query}
          onChange={(event) => onChange({ query: event.target.value })}
          autoComplete="off"
        />
      </div>

      <div className="catalog-filters__field">
        <label htmlFor={categoryId}>Kategori</label>
        <select
          id={categoryId}
          value={filters.category}
          onChange={(event) => onChange({ category: event.target.value })}
        >
          <option value="">Semua kategori</option>
          {CATEGORIES.map((category) => (
            <option key={category} value={category}>{category}</option>
          ))}
        </select>
      </div>

      <div className="catalog-filters__field">
        <label htmlFor={typeId}>Jenis</label>
        <select
          id={typeId}
          value={filters.type}
          onChange={(event) => onChange({ type: event.target.value })}
        >
          <option value="">Semua jenis</option>
          {types.map((type) => (
            <option key={type} value={type}>{type}</option>
          ))}
        </select>
      </div>

      <div className="catalog-filters__field">
        <label htmlFor={minPriceId}>Harga minimum</label>
        <input
          id={minPriceId}
          type="number"
          inputMode="numeric"
          min="0"
          value={filters.minPrice}
          onChange={(event) => onChange({ minPrice: event.target.value })}
        />
      </div>

      <div className="catalog-filters__field">
        <label htmlFor={maxPriceId}>Harga maksimum</label>
        <input
          id={maxPriceId}
          type="number"
          inputMode="numeric"
          min="0"
          value={filters.maxPrice}
          onChange={(event) => onChange({ maxPrice: event.target.value })}
        />
      </div>

      <div className="catalog-filters__field">
        <label htmlFor={difficultyId}>Tingkat perawatan</label>
        <select
          id={difficultyId}
          value={filters.difficulty}
          onChange={(event) => onChange({ difficulty: event.target.value })}
        >
          <option value="">Semua tingkat</option>
          {DIFFICULTIES.map((difficulty) => (
            <option key={difficulty} value={difficulty}>{difficulty}</option>
          ))}
        </select>
      </div>

      <div className="catalog-filters__field">
        <label htmlFor={placementId}>Penempatan</label>
        <select
          id={placementId}
          value={filters.placement}
          onChange={(event) => onChange({ placement: event.target.value })}
        >
          <option value="">Semua penempatan</option>
          {PLACEMENTS.map((placement) => (
            <option key={placement} value={placement}>{placement}</option>
          ))}
        </select>
      </div>

      <fieldset className="catalog-filters__fieldset">
        <legend>Ketersediaan</legend>
        <label>
          <input
            type="checkbox"
            checked={filters.stockStatuses.includes('in_stock')}
            onChange={() => onChange({
              stockStatuses: toggleStockStatus(filters.stockStatuses, 'in_stock'),
            })}
          />
          Tersedia
        </label>
        <label>
          <input
            type="checkbox"
            checked={filters.stockStatuses.includes('out_of_stock')}
            onChange={() => onChange({
              stockStatuses: toggleStockStatus(filters.stockStatuses, 'out_of_stock'),
            })}
          />
          Stok Habis
        </label>
      </fieldset>

      <div className="catalog-filters__field">
        <label htmlFor={sortId}>Urutkan</label>
        <select
          id={sortId}
          value={filters.sort}
          onChange={(event) => onChange({ sort: event.target.value })}
        >
          {SORT_OPTIONS.map((option) => (
            <option key={option.value || 'default'} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>

      {showActions ? (
        <button type="button" onClick={onReset}>Reset filter</button>
      ) : null}
    </form>
  )
}
