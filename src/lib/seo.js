/**
 * SEO Utilities
 * Helper functions for generating SEO metadata and structured data
 */

const SITE_URL = 'https://nexgenworkplace.com';
const SITE_NAME = 'NexGen Virtual Workplace';
const DEFAULT_IMAGE = 'https://horizons-cdn.hostinger.com/40c5e642-7286-4efc-9977-6fafba669628/nexgenvirtualoffice1-16rGq.png';

/**
 * Generate Organization schema
 */
export function getOrganizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: SITE_NAME,
    url: SITE_URL,
    logo: DEFAULT_IMAGE,
    sameAs: [
      'https://linkedin.com/company/nexgen-virtual-workplace',
      'https://twitter.com/nexgenworkplace'
    ],
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: '+1-561-270-0227',
      contactType: 'sales',
      email: 'sales@ngvw.io',
      areaServed: 'Global',
      availableLanguage: 'English'
    },
    address: {
      '@type': 'PostalAddress',
      streetAddress: '2234 N. Federal HWY, Ste. 1034',
      addressLocality: 'Boca Raton',
      addressRegion: 'FL',
      postalCode: '33431',
      addressCountry: 'US'
    }
  };
}

/**
 * Generate WebSite schema with search action
 */
export function getWebSiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE_NAME,
    url: SITE_URL,
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: `${SITE_URL}/blog?search={search_term_string}`
      },
      'query-input': 'required name=search_term_string'
    }
  };
}

/**
 * Generate WebPage schema
 */
export function getWebPageSchema({
  title,
  description,
  url,
  image = DEFAULT_IMAGE,
  datePublished,
  dateModified
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: title,
    description,
    url: `${SITE_URL}${url}`,
    image,
    isPartOf: {
      '@type': 'WebSite',
      name: SITE_NAME,
      url: SITE_URL
    },
    publisher: getOrganizationSchema(),
    ...(datePublished && { datePublished }),
    ...(dateModified && { dateModified })
  };
}

/**
 * Generate BlogPosting schema for blog posts
 */
export function getBlogPostSchema(post) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.excerpt,
    image: post.image || DEFAULT_IMAGE,
    url: `${SITE_URL}/blog/${post.slug}`,
    datePublished: post.date,
    dateModified: post.updatedAt || post.date,
    author: {
      '@type': 'Person',
      name: post.author,
      url: SITE_URL
    },
    publisher: getOrganizationSchema(),
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `${SITE_URL}/blog/${post.slug}`
    },
    keywords: post.tags?.join(', '),
    articleSection: post.category,
    wordCount: post.content?.split(/\s+/).length || 0
  };
}

/**
 * Generate BreadcrumbList schema
 */
export function getBreadcrumbSchema(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url ? `${SITE_URL}${item.url}` : undefined
    }))
  };
}

/**
 * Generate FAQPage schema
 */
export function getFAQSchema(faqs) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(faq => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer
      }
    }))
  };
}

/**
 * Generate Product schema for pricing pages
 */
export function getProductSchema({
  name,
  description,
  price,
  priceCurrency = 'USD',
  image = DEFAULT_IMAGE
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name,
    description,
    image,
    brand: {
      '@type': 'Brand',
      name: SITE_NAME
    },
    offers: {
      '@type': 'Offer',
      price,
      priceCurrency,
      availability: 'https://schema.org/InStock',
      seller: getOrganizationSchema()
    }
  };
}

/**
 * Generate SoftwareApplication schema
 */
export function getSoftwareApplicationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: SITE_NAME,
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Web Browser',
    description: 'Virtual workplace platform for remote team collaboration and productivity',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
      description: 'Free trial available'
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '4.8',
      ratingCount: '150'
    }
  };
}

/**
 * Generate LocalBusiness schema
 */
export function getLocalBusinessSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: SITE_NAME,
    image: DEFAULT_IMAGE,
    '@id': SITE_URL,
    url: SITE_URL,
    telephone: '+1-561-270-0227',
    address: {
      '@type': 'PostalAddress',
      streetAddress: '2234 N. Federal HWY, Ste. 1034',
      addressLocality: 'Boca Raton',
      addressRegion: 'FL',
      postalCode: '33431',
      addressCountry: 'US'
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 26.3683,
      longitude: -80.0831
    },
    openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '09:00',
      closes: '18:00'
    }
  };
}

/**
 * Generate standard meta tags object for React Helmet
 */
export function generateMetaTags({
  title,
  description,
  url,
  image = DEFAULT_IMAGE,
  type = 'website',
  twitterCard = 'summary_large_image',
  keywords = []
}) {
  const fullTitle = `${title} | ${SITE_NAME}`;
  const fullUrl = `${SITE_URL}${url}`;

  return {
    title: fullTitle,
    meta: [
      { name: 'description', content: description },
      { name: 'keywords', content: keywords.join(', ') },
      // Open Graph
      { property: 'og:title', content: fullTitle },
      { property: 'og:description', content: description },
      { property: 'og:url', content: fullUrl },
      { property: 'og:image', content: image },
      { property: 'og:type', content: type },
      { property: 'og:site_name', content: SITE_NAME },
      // Twitter
      { name: 'twitter:card', content: twitterCard },
      { name: 'twitter:title', content: fullTitle },
      { name: 'twitter:description', content: description },
      { name: 'twitter:image', content: image }
    ],
    link: [
      { rel: 'canonical', href: fullUrl }
    ]
  };
}

export { SITE_URL, SITE_NAME, DEFAULT_IMAGE };
