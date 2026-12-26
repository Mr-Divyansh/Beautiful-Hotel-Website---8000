import { useEffect } from 'react';
import { HOTEL_CONFIG } from '../config/hotelConfig';

interface SeoProps {
  title: string;
  description: string;
  path: string;
  pageName: string;
  ogType?: 'website' | 'article';
}

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertCanonical(url: string) {
  let link = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', url);
}

function upsertJsonLd(data: Record<string, unknown>) {
  const scriptId = 'hotel-gulmarg-jsonld';
  let script = document.getElementById(scriptId) as HTMLScriptElement | null;
  if (!script) {
    script = document.createElement('script');
    script.id = scriptId;
    script.type = 'application/ld+json';
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(data);
}

export function SeoHead({ title, description, path, pageName, ogType = 'website' }: SeoProps) {
  useEffect(() => {
    const baseUrl =
      HOTEL_CONFIG.siteUrl ??
      (typeof window !== 'undefined' ? window.location.origin : '');
    const normalizedBase = baseUrl.replace(/\/$/, '');
    const normalizedPath = path.startsWith('/') ? path : `/${path}`;
    const canonicalUrl = `${normalizedBase}${normalizedPath}`;
    const ogImageUrl = `${normalizedBase}${HOTEL_CONFIG.ogImagePath}`;

    document.title = title;

    upsertMeta('name', 'description', description);
    upsertCanonical(canonicalUrl);

    // Open Graph
    upsertMeta('property', 'og:type', ogType);
    upsertMeta('property', 'og:site_name', HOTEL_CONFIG.seoDefaults.siteName);
    upsertMeta('property', 'og:title', title);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('property', 'og:image', ogImageUrl);
    upsertMeta('property', 'og:image:width', String(HOTEL_CONFIG.ogImageWidth));
    upsertMeta('property', 'og:image:height', String(HOTEL_CONFIG.ogImageHeight));
    upsertMeta(
      'property',
      'og:image:alt',
      'Hotel Gulmarg, Aligarh, Uttar Pradesh — forest green and ivory hospitality brand card'
    );

    // Twitter / X
    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', title);
    upsertMeta('name', 'twitter:description', description);
    upsertMeta('name', 'twitter:image', ogImageUrl);

    // Schema.org JSON-LD (only verified / non-fabricated facts)
    const hotelEntity: Record<string, unknown> = {
      '@type': 'Hotel',
      '@id': `${normalizedBase}/#hotel`,
      name: HOTEL_CONFIG.name,
      url: `${normalizedBase}/`,
      image: ogImageUrl,
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Aligarh',
        addressRegion: 'Uttar Pradesh',
        addressCountry: 'IN',
        ...(HOTEL_CONFIG.contact.streetAddress
          ? { streetAddress: HOTEL_CONFIG.contact.streetAddress }
          : {}),
      },
      ...(HOTEL_CONFIG.contact.phoneDisplay
        ? { telephone: HOTEL_CONFIG.contact.phoneDisplay }
        : {}),
      ...(HOTEL_CONFIG.contact.email ? { email: HOTEL_CONFIG.contact.email } : {}),
    };

    const breadcrumbItems = [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: `${normalizedBase}/`,
      },
    ];

    if (normalizedPath !== '/') {
      breadcrumbItems.push({
        '@type': 'ListItem',
        position: 2,
        name: pageName,
        item: canonicalUrl,
      });
    }

    upsertJsonLd({
      '@context': 'https://schema.org',
      '@graph': [
        hotelEntity,
        {
          '@type': 'WebPage',
          url: canonicalUrl,
          name: title,
          description,
          isPartOf: {
            '@id': `${normalizedBase}/#hotel`,
          },
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: breadcrumbItems,
        },
      ],
    });
  }, [title, description, path, pageName, ogType]);

  return null;
}
