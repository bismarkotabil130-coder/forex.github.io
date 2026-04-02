import { Helmet } from 'react-helmet-async'

export default function SEO({ 
  title = 'Forex ProTips - Trading Analysis & Market News',
  description = 'Professional Forex news, trading analysis, and market insights. Get daily analysis and trading tips from expert traders.',
  canonical = 'https://forexprotips.com',
  ogImage = 'https://forexprotips.com/og-image.jpg',
  ogType = 'website',
  keywords = 'forex trading, forex news, trading analysis, market insights, currency trading'
}) {
  return (
    <Helmet>
      {/* Title and Meta Tags */}
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      
      {/* Canonical URL */}
      <link rel="canonical" href={canonical} />

      {/* Open Graph / Facebook */}
      <meta property="og:type" content={ogType} />
      <meta property="og:url" content={canonical} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={ogImage} />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:url" content={canonical} />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImage} />

      {/* Additional SEO */}
      <meta name="author" content="Forex ProTips Team" />
      <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
      <meta name="language" content="English" />
      <meta name="revisit-after" content="7 days" />
      
      {/* Structured Data - JSON-LD */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebSite",
          "name": "Forex ProTips",
          "description": description,
          "url": canonical,
          "potentialAction": {
            "@type": "SearchAction",
            "target": {
              "@type": "EntryPoint",
              "urlTemplate": `${canonical}/search?q={search_term_string}`
            }
          }
        })}
      </script>
    </Helmet>
  )
}
