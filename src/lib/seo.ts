import { profile } from '@/data/profile'

const rawSiteUrl = (import.meta.env.VITE_SITE_URL as string | undefined)?.trim()
export const SITE_URL = (rawSiteUrl || 'https://muhammad-arham-portfolio.vercel.app').replace(
  /\/+$/,
  '',
)
export const OG_IMAGE_URL = `${SITE_URL}/images/og/og.png`
export const HOME_TITLE = 'Muhammad Arham | MERN Stack Developer in Lahore'
export const HOME_DESCRIPTION =
  'Final-year Software Engineering student and MERN Stack Developer in Lahore building secure, scalable web apps with React, Node.js, Express, and MongoDB.'

export function resolveOgImageUrl(image?: string): string {
  if (!image) return OG_IMAGE_URL
  if (/^https?:\/\//i.test(image)) return image
  const normalized = image.startsWith('/') ? image : `/${image}`
  return `${SITE_URL}${normalized}`
}

export function buildCanonicalUrl(pathname: string): string {
  const normalized = pathname.startsWith('/') ? pathname : `/${pathname}`
  return normalized === '/' ? `${SITE_URL}/` : `${SITE_URL}${normalized}`
}

export function getPersonJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: profile.name,
    jobTitle: profile.titles[0],
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Lahore',
      addressRegion: 'Punjab',
      addressCountry: 'PK',
    },
    url: `${SITE_URL}/`,
    sameAs: [profile.github, profile.linkedin, profile.instagram],
    alumniOf: {
      '@type': 'CollegeOrUniversity',
      name: profile.education.school,
    },
  }
}
