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
    const h1 = page.getByRole('heading', { level: 1, name: new RegExp(profile.name) })
    await expect(h1).toBeVisible()
    const h1Metrics = await h1.evaluate((el) => {
      const range = document.createRange()
      range.selectNodeContents(el)
      const tops = new Set(Array.from(range.getClientRects()).map((r) => Math.round(r.top)))
      return {
        visualLines: tops.size,
        overflows: el.scrollWidth > el.clientWidth,
      }
    })
    expect(h1Metrics.visualLines).toBe(1)
    expect(h1Metrics.overflows).toBe(false)
    await expect(page.getByText(profile.location)).toBeVisible()

    await expect(
      page.locator('#about').getByRole('link', { name: 'University of Central Punjab' }),
    ).toHaveAttribute('href', 'https://www.google.com/search?q=University+of+Central+Punjab')
    await expect(page.locator('#about').getByRole('link', { name: 'React.js' })).toHaveAttribute(
      'href',
      'https://react.dev/',
    )
    await expect(
      page
        .locator('#about')
        .getByRole('link', { name: 'Full Stack / MERN Stack Developer internship' }),
    ).toHaveAttribute('href', '#contact')

    const sectionHeadings = await page.locator('main h2').allTextContents()
    expect(sectionHeadings).toEqual([
      'About',
      'Education',
      'Work Experience',
      'Skills',
      'Check out my latest work',
      'Get in Touch',
    ])

    const hasOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth,
    )
    expect(hasOverflow).toBe(false)
    expect(errors).toEqual([])
  })

  test('dock projects button scrolls to projects section', async ({ page }) => {
    await page.goto('/')

    await page
      .getByRole('navigation', { name: 'Dock navigation' })
      .getByRole('link', { name: 'Projects' })
      .click()

    await expect(page.locator('#projects')).toBeInViewport({ ratio: 0.1 })
  })

  test('theme toggle defaults to light, switches to dark, and persists across reload', async ({
    page,
  }) => {
    await page.goto('/')

    const html = page.locator('html')
    await expect(html).toHaveAttribute('data-theme', 'light')

    const toggleButton = page.getByRole('button', { name: /switch to dark mode/i })
    await toggleButton.click()

    await expect(html).toHaveAttribute('data-theme', 'dark')
    await page.reload()
    await expect(html).toHaveAttribute('data-theme', 'dark')
  })

  test('work experience item expands on click to reveal bullets', async ({ page }) => {
    await page.goto('/')

    const toggle = page.locator('#experience').getByRole('button', { name: /JAB LEATHER/i })
    await expect(toggle).toHaveAttribute('aria-expanded', 'false')
    await toggle.click()

    await expect(toggle).toHaveAttribute('aria-expanded', 'true')
    await expect(page.locator('#experience').getByText(/14-category catalog/i)).toBeVisible()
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
      await expect(page.getByRole('navigation', { name: 'Dock navigation' })).toBeVisible()

      if (project.status === 'in-progress') {
        await expect(page.getByText('In progress', { exact: true }).first()).toBeVisible()
        if (project.slug === 'authentixai') {
          await expect(page.getByText(/planned/i).first()).toBeVisible()
        }
      }
    }

    expect(errors).toEqual([])
  })

  test('gallery lightbox opens on image click and closes on Escape', async ({ page }) => {
    await page.goto('/projects/codecraft-academy')

    const firstThumb = page.locator('article button[aria-label^="Open "]').first()
    await expect(firstThumb).toBeVisible()
    await firstThumb.click()

    const dialog = page.getByRole('dialog')
    await expect(dialog).toBeVisible()

    await page.keyboard.press('Escape')
    await expect(dialog).toBeHidden()
  })

  test('unknown route renders NotFound page', async ({ page }) => {
    await page.goto('/does-not-exist')
    await expect(page.getByRole('heading', { level: 1, name: /page not found/i })).toBeVisible()
  })

  test('verifies resume PDF download, footer, contacts, skills, and live links', async ({
    page,
    request,
  }) => {
    await page.goto('/')
    const resumeHref = await page
      .getByRole('link', { name: /Download Resume/i })
      .first()
      .getAttribute('href')
    expect(resumeHref).toBe(profile.resumeUrl)

    const response = await request.get(profile.resumeUrl)
    expect(response.status()).toBe(200)
    expect(response.headers()['content-type']).toContain('application/pdf')

    await expect(page.getByText(/Built with React, Vite & Tailwind/i)).toHaveCount(0)

    const whatsappLink = page.locator('#contact').getByRole('link', { name: /Chat on WhatsApp/i })
    await expect(whatsappLink).toHaveAttribute('href', 'https://wa.me/923459725016')

    const instagramLink = page.locator('#contact').getByRole('link', { name: /@muhammad_arham_bhatti/i })
    await expect(instagramLink).toHaveAttribute('href', profile.instagram)

    const skillsSection = page.locator('#skills')
    for (const removed of ['Jest', 'Playwright', 'Zod']) {
      await expect(skillsSection.getByText(removed, { exact: true })).toHaveCount(0)
    }
    for (const added of [
      'DevOps',
      'Docker',
      'Machine Learning',
      'Scikit-learn',
      'Pandas',
      'NumPy',
      'Matplotlib',
      'Seaborn',
    ]) {
      await expect(skillsSection.getByText(added, { exact: true })).toBeVisible()
    }

    await expect(
      page.locator('#projects').getByRole('link', { name: 'Flight Ticket Booking App website' }),
    ).toHaveAttribute('href', 'https://flight-ticket-booking-arham.vercel.app/home')
    await expect(
      page
        .locator('#projects')
        .getByRole('link', { name: 'ShopHub: MERN E-Commerce Store website' }),
    ).toHaveAttribute('href', 'https://shophub-arham.vercel.app/')
    await expect(
      page.locator('#projects').getByRole('link', { name: 'ProShop eCommerce Platform website' }),
    ).toHaveAttribute('href', 'https://proshop-umber.vercel.app')
  })

  test('passes axe-core accessibility checks on home and case study', async ({ page }) => {
    await page.goto('/')
    await page.waitForTimeout(450)

    const homeLightResults = await new AxeBuilder({ page }).analyze()
    expect(homeLightResults.violations).toEqual([])

    await page.getByRole('button', { name: /switch to dark mode/i }).click()
    await page.waitForTimeout(150)

    const homeDarkResults = await new AxeBuilder({ page }).analyze()
    expect(homeDarkResults.violations).toEqual([])

    await page.goto(`/projects/${projects[0]?.slug ?? 'jab-leather'}`)
    await page.waitForTimeout(200)

    const detailResults = await new AxeBuilder({ page }).analyze()
    expect(detailResults.violations).toEqual([])
  })
})
