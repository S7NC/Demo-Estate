import { test, expect } from '@playwright/test'

test('all 21 properties are available across three pages', async ({ page }) => {
  await page.goto('/')
  await expect(page.locator('.results-toolbar strong')).toHaveText('21 properties')
  await expect(page.locator('.property-card')).toHaveCount(9)
  await expect(page.locator('.property-price').nth(0)).toHaveText('€8,950,000')
  await expect(page.locator('.property-price').nth(1)).toHaveText('€24,500 / month')
  await expect(page.getByLabel('Maximum price').locator('option').nth(1)).toHaveText(
    'Up to €3 million',
  )
  const slugs = new Set(
    await page
      .locator('.property-photo > a')
      .evaluateAll((links) => links.map((link) => link.getAttribute('href'))),
  )
  await page.getByRole('button', { name: 'Page 2', exact: true }).click()
  await expect(page).toHaveURL(/page=2/)
  await expect(page.locator('.property-card')).toHaveCount(9)
  for (const slug of await page
    .locator('.property-photo > a')
    .evaluateAll((links) => links.map((link) => link.getAttribute('href'))))
    slugs.add(slug)
  await page.getByRole('button', { name: 'Page 3', exact: true }).click()
  await expect(page.locator('.property-card')).toHaveCount(3)
  for (const slug of await page
    .locator('.property-photo > a')
    .evaluateAll((links) => links.map((link) => link.getAttribute('href'))))
    slugs.add(slug)
  expect(slugs.size).toBe(21)
})

test('sale, rental and industrial browsing filters listings', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('button', { name: 'Rent a home', exact: true }).click()
  await expect(page.locator('.results-toolbar strong')).toHaveText('8 properties')
  await expect(page.locator('.status-badge.rent')).toHaveCount(8)
  await expect(page.getByLabel('Maximum price').locator('option').nth(1)).toHaveText(
    'Up to €15,000 / month',
  )
  await page.getByRole('button', { name: 'Find a workspace', exact: true }).click()
  await expect(page.locator('.results-toolbar strong')).toHaveText('4 properties')
  await expect(page.locator('.property-card')).toHaveCount(4)
  await expect(page.locator('.photo-type')).toHaveText([
    'Industrial',
    'Industrial',
    'Industrial',
    'Industrial',
  ])
  await page.getByRole('button', { name: 'Clear filters' }).click()
  await page.getByRole('button', { name: 'Buy a home', exact: true }).click()
  await expect(page.locator('.results-toolbar strong')).toHaveText('13 properties')
})

test('suburb search, property type and empty results work', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('combobox', { name: 'City, suburb or neighbourhood' }).fill('Sea Point')
  await page.getByRole('button', { name: 'Find my place', exact: true }).click()
  await expect(page.locator('.property-card').first()).toBeVisible()
  for (const text of await page.locator('.property-location').allTextContents())
    expect(text).toContain('Sea Point')
  await page
    .getByRole('combobox', { name: 'City, suburb or neighbourhood' })
    .fill('No such neighbourhood')
  await page.getByRole('button', { name: 'Find my place', exact: true }).click()
  await expect(page.locator('.empty-state')).toBeVisible()
  await page.getByRole('button', { name: 'Explore all properties' }).click()
  await page.getByRole('button', { name: 'Apartments', exact: true }).click()
  await expect(page.locator('.property-card')).toHaveCount(6)
})

test('advanced filters, price sorting and list view work', async ({ page }) => {
  await page.goto('/?intent=sale')
  await page.getByRole('button', { name: 'Filters', exact: true }).click()
  await page.getByLabel('Maximum price (EUR)').fill('7000000')
  await page.getByLabel('Minimum bedrooms').selectOption('3')
  await page.locator('.filter-dialog').getByRole('button', { name: 'Find my place' }).click()
  await expect(page.locator('.filter-dialog')).not.toBeVisible()
  await expect(page.locator('.property-card').first()).toBeVisible()
  await page.getByLabel('Sort properties').selectOption('price-low')
  await expect(page).toHaveURL(/sort=price-low/)
  const prices = (await page.locator('.property-price').allTextContents()).map((text) =>
    Number(text.replace(/[^0-9]/g, '')),
  )
  expect(prices).toEqual([...prices].sort((a, b) => a - b))
  expect(prices.every((price) => price <= 7000000)).toBe(true)
  await page.getByRole('button', { name: 'List view', exact: true }).click()
  await expect(page.locator('.property-grid')).toHaveClass(/list-view/)
})

test('saved properties persist after a reload and can be removed', async ({ page }) => {
  const errors: string[] = []
  page.on('console', (message) => {
    if (/hydration/i.test(message.text())) errors.push(message.text())
  })
  await page.goto('/')
  await page.getByRole('button', { name: 'Save The art of coastal living', exact: true }).click()
  await expect(page.locator('.saved-count')).toHaveText('1')
  await page.locator('.saved-nav').click()
  await expect(page.locator('.property-card')).toHaveCount(1)
  await page.reload()
  await expect(page.locator('.property-card')).toHaveCount(1)
  await page.getByRole('button', { name: 'Unsave The art of coastal living', exact: true }).click()
  await expect(page.locator('.empty-state')).toBeVisible()
  expect(errors).toEqual([])
})

test('detail gallery and mortgage calculator work', async ({ page }) => {
  await page.goto('/properties/the-art-of-coastal-living-camps-bay')
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('The art of coastal living.')
  await expect(page.locator('.detail-price')).toHaveText('€8,950,000')
  await expect(page.locator('.detail-loan-breakdown dd')).toHaveText(['€895,000', '€8,055,000'])
  await page.getByRole('button', { name: 'View all 3 photos' }).click()
  await expect(page.locator('.detail-lightbox')).toBeVisible()
  await page.getByRole('button', { name: 'Next photo' }).click()
  await expect(page.locator('.detail-lightbox-footer p')).toContainText('2')
  await page.getByRole('button', { name: 'Close photo gallery' }).click()
  await page.getByLabel('Annual interest').fill('0')
  await page.getByLabel('Deposit %', { exact: true }).fill('100')
  await expect(page.locator('.detail-mortgage-result output')).toHaveText('€0 / month')
  await page.getByLabel('Deposit %', { exact: true }).fill('10')
  await expect(page.locator('.detail-mortgage-result output')).toHaveText('€33,563 / month')
})

test('viewing form submits and confirms that this is a demo', async ({ page }) => {
  await page.goto('/properties/the-art-of-coastal-living-camps-bay')
  await page.getByRole('button', { name: 'Arrange a viewing' }).click()
  await expect(page.locator('.contact-dialog')).toBeVisible()
  await page.getByLabel('Your name').fill('Demo Visitor')
  await page.getByLabel('Email address').fill('demo@example.com')
  await page.getByRole('button', { name: 'Request a viewing' }).click()
  await expect(page.getByRole('heading', { name: "You're on the list." })).toBeVisible()
  await expect(page.locator('.demo-callout')).toHaveText(
    'This is a demo. No agent will contact you.',
  )
  await page.getByRole('button', { name: 'Keep exploring' }).click()
  await expect(page.locator('.contact-dialog')).toHaveCount(0)
})

test('header navigation and general enquiries work at every size', async ({ page }, testInfo) => {
  await page.goto('/')
  if (testInfo.project.name === 'mobile') {
    await page.getByRole('button', { name: 'Open menu' }).click()
    await page.locator('.mobile-nav').getByRole('link', { name: 'Find a rental' }).click()
    await expect(page.locator('.mobile-nav')).toHaveCount(0)
    await page.getByRole('button', { name: 'Open menu' }).click()
    await page.getByRole('button', { name: 'Talk to our team' }).click()
  } else {
    await page
      .getByRole('navigation', { name: 'Main navigation' })
      .getByRole('link', { name: 'Rent', exact: true })
      .click()
    await page.getByRole('button', { name: "Let's talk" }).click()
  }
  await expect(page.locator('.results-toolbar strong')).toHaveText('8 properties')
  await expect(page.getByRole('dialog')).toBeVisible()
  await page.getByLabel('Your name').fill('Demo Visitor')
  await page.getByLabel('Email address').fill('demo@example.com')
  await page
    .getByLabel('A little more about what you need')
    .fill('I am looking for a new place to call home.')
  await page.getByRole('button', { name: 'Send your enquiry', exact: true }).click()
  await expect(page.getByRole('heading', { name: "You're on the list." })).toBeVisible()
})

test('server validates enquiries and missing properties return 404', async ({ request }) => {
  const invalid = await request.post('/api/enquiries', {
    data: { name: 'A', email: 'bad', message: 'short' },
  })
  expect(invalid.status()).toBe(400)
  const missing = await request.get('/properties/this-does-not-exist')
  expect(missing.status()).toBe(404)
})

test('layout stays within the viewport and has no runtime errors', async ({ page }, testInfo) => {
  const errors: string[] = []
  page.on('pageerror', (error) => errors.push(error.message))
  await page.goto('/')
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(
    true,
  )
  await page.screenshot({
    path: testInfo.outputPath(`haven-${testInfo.project.name}.png`),
    fullPage: true,
  })
  await page.goto('/properties/the-art-of-coastal-living-camps-bay')
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(
    true,
  )
  expect(errors).toEqual([])
})
