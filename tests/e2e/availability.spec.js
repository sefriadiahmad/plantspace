import { expect, test } from '@playwright/test'

test('handles out-of-stock product, keyboard navigation, reduced motion, and API error retry', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/product/plant-008')

  await expect(page.getByRole('heading', { level: 1, name: 'Bambu Jepang' })).toBeVisible()
  await expect(page.getByText('Stok Habis')).toBeVisible()
  await expect(page.getByRole('button', { name: 'Tanyakan ketersediaan' })).toBeVisible()
  await expect(page.getByRole('button', { name: 'Tambah ke keranjang' })).toHaveCount(0)
  await expect(page.getByRole('button', { name: /Beli langsung/i })).toHaveCount(0)

  // Keyboard navigation from header link to /catalog
  const catalogNav = page.getByRole('navigation', { name: 'Navigasi utama' }).getByRole('link', {
    name: 'Katalog',
  })
  await catalogNav.focus()
  await page.keyboard.press('Enter')
  await expect(page).toHaveURL(/\/catalog/)
  await expect(page.getByRole('heading', { level: 1, name: 'Katalog' })).toBeVisible()

  // API failure shows retry and recovers
  let shouldFail = true
  await page.route('**/api/products', async (route) => {
    if (shouldFail) {
      await route.fulfill({ status: 500, body: 'Server Error' })
    } else {
      await route.continue()
    }
  })

  await page.reload()
  await expect(page.getByRole('heading', { name: 'Produk belum dapat dimuat' })).toBeVisible()
  shouldFail = false
  await page.getByRole('button', { name: 'Coba lagi' }).click()
  await expect(page.getByRole('status', { name: /Menampilkan 28 produk/ })).toBeVisible()
})
