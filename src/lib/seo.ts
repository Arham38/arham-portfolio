import { profile } from '@/data/profile'

const rawSiteUrl = (import.meta.env.VITE_SITE_URL as string | undefined)?.trim()
export const SITE_URL = (rawSiteUrl || 'https://muhammad-arham-portfolio.vercel.app').replace(
  /\/+$/,
  '',
)
export const OG_IMAGE_URL = `${SITE_URL}/images/og/og.png`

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
    url: `${SITE_URL}/`,
    sameAs: [profile.github, profile.linkedin, profile.instagram],
    alumniOf: {
      '@type': 'CollegeOrUniversity',
      name: profile.education.school,
    },
  }
}
