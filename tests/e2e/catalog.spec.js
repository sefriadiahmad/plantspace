import { expect, test } from '@playwright/test'

test('browses catalog, searches, filters by category/type/price/stock, resets, and opens product detail', async ({
  page,
}) => {
  const consoleErrors = []
  page.on('console', (msg) => {
    if (msg.type() === 'error') consoleErrors.push(msg.text())
  })

  await page.goto('/catalog')
  await expect(page.getByRole('heading', { level: 1, name: 'Katalog' })).toBeVisible()
  await expect(page).toHaveTitle('PlantSpace | Katalog Tanaman Hias')

  // Search by name
  const searchInput = page.getByLabel('Cari produk')
  await searchInput.fill('Monstera')
  await expect(page.getByRole('status', { name: /Menampilkan 1 produk/ })).toBeVisible()

  // Reset restores full catalog
  await page.getByRole('button', { name: 'Reset filter' }).click()
  await expect(page.getByRole('status', { name: /Menampilkan 28 produk/ })).toBeVisible()

  // Filter by category, type, price, and stock
  await page.getByLabel('Kategori').selectOption('Pot & Planter')
  await page.getByLabel('Jenis').selectOption('Pot')
  await page.getByLabel('Harga minimum').fill('40000')
  await page.getByLabel('Harga maksimum').fill('90000')
  await page.getByLabel('Stok Habis').uncheck()

  await expect(page.getByRole('status', { name: /Menampilkan 2 produk/ })).toBeVisible()

  // Navigate to product detail
  await page.getByRole('link', { name: /Pot Terracotta Klasik/i }).first().click()
  await expect(page).toHaveURL(/\/product\/pot-001/)
  await expect(page.getByRole('heading', { level: 1, name: 'Pot Terracotta Klasik' })).toBeVisible()
  await expect(page).toHaveTitle('Pot Terracotta Klasik | PlantSpace')
  expect(consoleErrors).toEqual([])
})
