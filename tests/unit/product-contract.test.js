import { describe, expect, it } from 'vitest'

import database from '../../db.json'

const expectedCategories = ['Tanaman', 'Pot & Planter', 'Perlengkapan Berkebun']
const expectedTypes = [
  'Tanaman Indoor',
  'Tanaman Outdoor',
  'Sukulen dan Kaktus',
  'Tanaman Berbunga',
  'Tanaman Herbal dan Obat',
  'Pot',
  'Planter',
  'Media Tanam',
  'Pupuk',
  'Alat/Perlengkapan Berkebun',
]

describe('PlantSpace product API fixture', () => {
  it('provides a complete and consistent product contract', () => {
    expect(database.products).toHaveLength(28)

    database.products.forEach((product) => {
      expect(product).toMatchObject({
        id: expect.any(String),
        name: expect.any(String),
        slug: expect.any(String),
        category: expect.any(String),
        type: expect.any(String),
        description: expect.any(String),
        price: expect.any(Number),
        images: expect.any(Array),
        stock: expect.any(Number),
        stockStatus: expect.any(String),
        attributes: expect.any(Object),
        isFeatured: expect.any(Boolean),
      })
      expect(product.name).not.toBe('')
      expect(product.slug).not.toBe('')
      expect(product.description).not.toBe('')
      expect(product.price).toBeGreaterThanOrEqual(0)
      expect(product.images).toHaveLength(1)
      expect(product.images[0]).toMatch(/^\/images\/[a-z0-9-]+-1\.(webp|avif|jpg)$/)
      expect(Number.isInteger(product.stock)).toBe(true)
      expect(product.stock).toBeGreaterThanOrEqual(0)
      expect(product.stockStatus).toBe(product.stock > 0 ? 'in_stock' : 'out_of_stock')

      if (product.category === 'Tanaman') {
        expect(product.care).toMatchObject({
          difficulty: expect.any(String),
          lightRequirement: expect.any(String),
          wateringFrequency: expect.any(String),
          placement: expect.any(String),
        })
      } else {
        expect(product.care).toBeNull()
      }
    })
  })

  it('covers every catalog category and filter option', () => {
    const products = database.products
    const categories = new Set(products.map((product) => product.category))
    const types = new Set(products.map((product) => product.type))
    const difficulties = new Set(products.flatMap((product) => (product.care ? [product.care.difficulty] : [])))
    const placements = new Set(products.flatMap((product) => (product.care ? [product.care.placement] : [])))

    expect([...categories].sort()).toEqual([...expectedCategories].sort())
    expect([...types].sort()).toEqual([...expectedTypes].sort())
    expect([...difficulties].sort()).toEqual(['Mudah', 'Sedang', 'Sulit'])
    expect([...placements].sort()).toEqual(['Indoor', 'Outdoor', 'Semi-outdoor'])
    expect(products.some((product) => product.stock === 0)).toBe(true)
    expect(products.some((product) => product.isFeatured)).toBe(true)
    expectedCategories.forEach((category) => {
      expect(products.some((product) => product.category === category && product.stock === 0)).toBe(true)
    })
  })
})
