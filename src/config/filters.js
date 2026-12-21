export const CATEGORIES = ['Tanaman', 'Pot & Planter', 'Perlengkapan Berkebun']

export const TYPES_BY_CATEGORY = {
  Tanaman: [
    'Tanaman Indoor',
    'Tanaman Outdoor',
    'Sukulen dan Kaktus',
    'Tanaman Berbunga',
    'Tanaman Herbal dan Obat',
  ],
  'Pot & Planter': ['Pot', 'Planter'],
  'Perlengkapan Berkebun': ['Media Tanam', 'Pupuk', 'Alat/Perlengkapan Berkebun'],
}

export const DIFFICULTIES = ['Mudah', 'Sedang', 'Sulit']

export const PLACEMENTS = ['Indoor', 'Semi-outdoor', 'Outdoor']

export const SORT_OPTIONS = [
  { value: '', label: 'Urutan katalog' },
  { value: 'price-asc', label: 'Harga terendah' },
  { value: 'price-desc', label: 'Harga tertinggi' },
]

export const INITIAL_FILTERS = {
  query: '',
  category: '',
  type: '',
  minPrice: '',
  maxPrice: '',
  difficulty: '',
  placement: '',
  stockStatuses: ['in_stock', 'out_of_stock'],
  sort: '',
}

export function getTypesForCategory(category) {
  if (!category) return Object.values(TYPES_BY_CATEGORY).flat()
  return TYPES_BY_CATEGORY[category] ?? []
}

export function applyFilterChange(current, patch) {
  const next = { ...current, ...patch }

  if (Object.prototype.hasOwnProperty.call(patch, 'category')) {
    const allowed = getTypesForCategory(next.category)
    if (next.type && !allowed.includes(next.type)) {
      next.type = ''
    }
  }

  return next
}
