import { test, expect } from '@playwright/test'

const BASE_URL = 'http://localhost:3000'

test.describe('SPM Professionals Public Website E2E', () => {
  test('Homepage loads with hero, no placeholders, and no horizontal overflow across viewports', async ({
    page,
  }) => {
    for (const width of [360, 768, 1280]) {
      await page.setViewportSize({ width, height: 800 })
      await page.goto(BASE_URL)
      await expect(page.locator('h1')).toContainText('Research. Intelligence. Policy. Impact.')

      const bodyText = await page.locator('body').innerText()
      expect(bodyText).not.toContain('[Year]')
      expect(bodyText).not.toContain('lorem ipsum')
      expect(bodyText).not.toContain('1,262')

      const hasHorizontalOverflow = await page.evaluate(
        () => document.documentElement.scrollWidth > window.innerWidth,
      )
      expect(hasHorizontalOverflow).toBe(false)
    }
  })

  test('Knowledge & Engagement dropdown works via keyboard and links to 3 landing pages', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 800 })
    await page.goto(BASE_URL)

    const trigger = page.getByRole('button', { name: /KNOWLEDGE & ENGAGEMENT submenu/i })
    await trigger.focus()
    await trigger.press('Enter')
    await expect(page.getByRole('link', { name: 'SPM Journal', exact: true })).toBeVisible()
    await expect(page.getByRole('link', { name: 'Paul Alaje Colloquium', exact: true })).toBeVisible()
    await expect(page.getByRole('link', { name: 'SPM-Academy', exact: true })).toBeVisible()

    // Escape closes dropdown
    await page.keyboard.press('Escape')
    await expect(page.getByRole('link', { name: 'SPM Journal', exact: true })).toBeHidden()
  })

  test('Mobile menu drawer opens and shows Knowledge & Engagement children', async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 800 })
    await page.goto(BASE_URL)

    await page.getByRole('button', { name: /Open navigation menu/i }).click()
    await page.getByRole('button', { name: /Toggle KNOWLEDGE & ENGAGEMENT submenu/i }).click()
    await expect(page.getByRole('link', { name: 'SPM Journal' })).toBeVisible()
    await expect(page.getByRole('link', { name: 'Paul Alaje Colloquium' })).toBeVisible()
    await expect(page.getByRole('link', { name: 'SPM-Academy' })).toBeVisible()
  })

  test('Core routes resolve cleanly without 500 errors', async ({ page }) => {
    const routes = [
      '/about',
      '/about/vision-mission-values',
      '/about/leadership',
      '/about/partners',
      '/services',
      '/services/economic-research',
      '/research',
      '/research/economic-intelligence',
      '/research/indices/emi',
      '/research/reports',
      '/knowledge-engagement',
      '/journal',
      '/journal/editorial-board',
      '/colloquium',
      '/academy',
      '/insight',
      '/track-record',
      '/track-record/projects',
      '/contact',
      '/search',
    ]
    for (const r of routes) {
      const res = await page.goto(`${BASE_URL}${r}`)
      expect(res?.status()).toBeLessThan(400)
      await expect(page.locator('h1').first()).toBeVisible()
    }
  })

  test('Search page shows empty and no-results states', async ({ page }) => {
    await page.goto(`${BASE_URL}/search?q=xyznonexistentterm123`)
    await expect(page.locator('body')).toContainText('We could not find a result matching your search')
  })

  test('404 page renders verbatim copy', async ({ page }) => {
    const res = await page.goto(`${BASE_URL}/definitely-does-not-exist-xyz`)
    expect(res?.status()).toBe(404)
    await expect(page.locator('body')).toContainText('Page not found')
  })
})
