import { Helmet } from 'react-helmet-async'
import { buildCanonicalUrl, resolveOgImageUrl } from '@/lib/seo'
import { profile } from '@/data/profile'

export interface SeoProps {
  title: string
  description: string
  pathname: string
  image?: string
  type?: 'website' | 'article'
  noindex?: boolean
  jsonLd?: Record<string, unknown>
}

export function Seo({
  title,
  description,
  pathname,
  image,
  type = 'website',
  noindex = false,
  jsonLd,
}: SeoProps) {
  const canonicalUrl = buildCanonicalUrl(pathname)
  const ogImageUrl = resolveOgImageUrl(image)

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={canonicalUrl} />
      {noindex && <meta name="robots" content="noindex, nofollow" />}

      <meta property="og:type" content={type} />
      <meta property="og:site_name" content={profile.name} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:image" content={ogImageUrl} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImageUrl} />

      {jsonLd && <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>}
    </Helmet>
  )
}
