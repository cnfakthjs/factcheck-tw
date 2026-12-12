/**
 * 端對端測試：真的打開瀏覽器去點網站，確認讀者看到的畫面正確。
 * 執行：npm run test:e2e（需要先 npm run seed）
 */
import { expect, test } from '@playwright/test'

test('首頁可以進到核電議題，再進到爭議點', async ({ page }) => {
  await page.goto('http://localhost:3000')
  await expect(page.locator('h1').first()).toHaveText('把爭議攤開來看')

  await page.getByRole('link', { name: /核電/ }).first().click()
  await expect(page.locator('h1')).toHaveText('核電')

  await page.getByText('核三重啟公投有超過七成同意', { exact: false }).first().click()
  await expect(page.getByRole('heading', { name: '證據' })).toBeVisible()
  await expect(page.getByRole('heading', { name: '更正與更新紀錄' })).toBeVisible()
})
