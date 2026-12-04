import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'
import { profile } from '../../src/data/profile'
import { projects } from '../../src/data/projects'

test.describe('Portfolio smoke & accessibility suite', () => {
  test('renders hero h1 with name, no console errors, and no horizontal overflow', async ({
    page,
  }) => {
    const errors: string[] = []
    page.on('console', (msg) => {
      if (msg.type() === 'error') {
        errors.push(msg.text())
      }
    })
    page.on('pageerror', (err) => {
      errors.push(err.message)
    })

    await page.goto('/')
    await expect(page.getByRole('heading', { level: 1, name: profile.name })).toBeVisible()

    const hasOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth,
    )
    expect(hasOverflow).toBe(false)
    expect(errors).toEqual([])
  })

  test('navigation anchors scroll to target sections', async ({ page, isMobile }) => {
    await page.goto('/')

    const sections = ['about', 'projects', 'experience', 'skills', 'contact'] as const

    for (const sectionId of sections) {
      const label = sectionId.charAt(0).toUpperCase() + sectionId.slice(1)

      if (isMobile) {
        const menuToggle = page.getByRole('button', { name: /navigation menu/i })
        await menuToggle.click()
        await page.locator('#mobile-nav').getByRole('link', { name: label }).click()
      } else {
        await page
          .getByRole('navigation', { name: 'Primary navigation' })
          .getByRole('link', { name: label })
          .click()
      }

      const section = page.locator(`#${sectionId}`)
      await expect(section).toBeInViewport({ ratio: 0.1 })
    }
  })

  test('theme toggle switches theme and persists across reload', async ({ page }) => {
    await page.goto('/')

    const html = page.locator('html')
    const initialTheme = await html.getAttribute('data-theme')
    const expectedNext = initialTheme === 'dark' ? 'light' : 'dark'

    const toggleButton = page.getByRole('button', { name: /switch to (dark|light) mode/i }).first()
    await toggleButton.click()

    await expect(html).toHaveAttribute('data-theme', expectedNext)
    await page.reload()
    await expect(html).toHaveAttribute('data-theme', expectedNext)
  })

  test('each project card opens its case-study page and renders expected details', async ({
    page,
  }) => {
    const errors: string[] = []
    page.on('console', (msg) => {
      if (msg.type() === 'error') errors.push(msg.text())
    })
    page.on('pageerror', (err) => errors.push(err.message))

    for (const project of projects) {
      await page.goto('/')

      const cardHeading = page.locator('#projects').getByRole('heading', { name: project.title })
      await expect(cardHeading).toBeVisible()
      await cardHeading.getByRole('link', { name: project.title }).click()

      await expect(page).toHaveURL(new RegExp(`/projects/${project.slug}$`))
      await expect(page.getByRole('heading', { level: 1, name: project.title })).toBeVisible()

      if (project.status === 'in-progress') {
        await expect(page.getByText('In progress', { exact: true }).first()).toBeVisible()
        await expect(page.getByText(/planned/i).first()).toBeVisible()
      }
    }

    expect(errors).toEqual([])
  })

  test('unknown route renders NotFound page', async ({ page }) => {
    await page.goto('/does-not-exist')
    await expect(page.getByRole('heading', { level: 1, name: /page not found/i })).toBeVisible()
  })

  test('resume PDF link returns HTTP 200', async ({ page, request }) => {
    await page.goto('/')
    const resumeHref = await page
      .getByRole('link', { name: /download resume/i })
      .first()
      .getAttribute('href')
    expect(resumeHref).toBe(profile.resumeUrl)

    const response = await request.get(profile.resumeUrl)
    expect(response.status()).toBe(200)
    expect(response.headers()['content-type']).toContain('application/pdf')
  })

  test('passes axe-core accessibility checks on home and case study', async ({ page }) => {
    await page.goto('/')
    // Wait for initial Framer Motion enter animation to settle before contrast checks
    await page.waitForTimeout(350)

    const homeLightResults = await new AxeBuilder({ page }).analyze()
    expect(homeLightResults.violations).toEqual([])

    const toggleButton = page.getByRole('button', { name: /switch to (dark|light) mode/i }).first()
    await toggleButton.click()
    await page.waitForTimeout(150)

    const homeDarkResults = await new AxeBuilder({ page }).analyze()
    expect(homeDarkResults.violations).toEqual([])

    await page.goto(`/projects/${projects[0]?.slug ?? 'jab-leather'}`)
    await page.waitForTimeout(200)

    const detailResults = await new AxeBuilder({ page }).analyze()
    expect(detailResults.violations).toEqual([])
  })
})
