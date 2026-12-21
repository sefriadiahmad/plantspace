import { expect, test } from '@playwright/test'

test('adds two products, updates quantity, removes an item, checks out via WhatsApp, and fits 375px viewport', async ({
  page,
}) => {
  await page.setViewportSize({ width: 375, height: 812 })
  await page.goto('/product/plant-001')

  await page.getByRole('button', { name: 'Tambah ke keranjang' }).click()
  await expect(page.getByRole('status')).toContainText('ditambahkan ke keranjang')

  await page.goto('/product/pot-001')
  await page.getByRole('button', { name: 'Tambah ke keranjang' }).click()

  await page.goto('/cart')
  await expect(page.getByRole('heading', { level: 1, name: 'Keranjang' })).toBeVisible()
  await expect(page).toHaveTitle('PlantSpace | Keranjang')

  const plantRow = page.getByRole('listitem', { name: 'Monstera Deliciosa' })
  await plantRow.getByRole('button', { name: 'Tambah Jumlah' }).click()

  const potRow = page.getByRole('listitem', { name: 'Pot Terracotta Klasik' })
  await potRow.getByRole('button', { name: /Hapus Pot Terracotta Klasik/i }).click()
  await expect(page.getByText('Pot Terracotta Klasik')).toHaveCount(0)

  // Verify no horizontal overflow at 375px
  const hasOverflow = await page.evaluate(
    () => document.documentElement.scrollWidth > window.innerWidth,
  )
  expect(hasOverflow).toBe(false)

  // Capture window.open URL on checkout
  await page.evaluate(() => {
    window.__openedUrl = null
    window.open = (url) => {
      window.__openedUrl = url
      return null
    }
  })

  const checkoutBtn = page.getByRole('button', { name: 'Checkout via WhatsApp' })
  await expect(checkoutBtn).toBeEnabled()
  await checkoutBtn.click()

  await expect
    .poll(() => page.evaluate(() => window.__openedUrl))
    .toContain('https://wa.me/')

  const openedUrl = await page.evaluate(() => window.__openedUrl)
  const decoded = decodeURIComponent(openedUrl.split('?text=')[1])
  expect(decoded).toContain('Monstera Deliciosa')
  expect(decoded).toContain('370.000')
})
