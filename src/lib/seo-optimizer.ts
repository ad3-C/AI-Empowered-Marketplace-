import { Metadata } from 'next';

export function generateProductSEO(product: any, baseUrl: string): Metadata {
  const schemaData = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.title,
    description: product.description,
    brand: { '@type': 'Brand', name: 'AURELIA AI' },
    offers: {
      '@type': 'Offer',
      priceCurrency: 'INR',
      price: product.basePrice,
      availability: 'https://schema.org/InStock',
      seller: { '@type': 'Organization', name: product.seller.name }
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: product.qualityScore / 20, // Convert 100-scale to 5-scale
      reviewCount: product.salesCount
    }
  };

  return {
    title: `${product.title} | AI-Generated ${product.category} Content - AURELIA`,
    description: product.description.substring(0, 160), // SEO optimal length
    openGraph: {
      title: product.title,
      description: product.description,
      images: [{ url: product.coverImage, width: 400, height: 600, alt: product.title }],
      type: 'article',
    },
    other: {
      'application/ld+json': JSON.stringify(schemaData), // 🔥 Critical for Google Rich Snippets
    }
  };
}
