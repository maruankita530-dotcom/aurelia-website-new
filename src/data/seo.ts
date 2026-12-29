import { HandbagCategory, PageRoute } from '../types';
import { JOURNAL_ARTICLES } from './catalog';

export interface PageSeoMeta {
  title: string;
  description: string;
  ogType: 'website' | 'article';
  canonicalPath: string;
  image?: string;
  imageAlt?: string;
}

export interface PrerenderRouteEntry {
  outputPath: string;
  route: PageRoute;
  articleId?: string;
  canonicalPath: string;
  lastmod: string;
  changefreq: 'weekly' | 'monthly';
  priority: string;
}

export const SITE_NAME = 'AURELIA Handbags';
export const SITE_URL = 'https://aurelia-website-new.vercel.app';
export const DEFAULT_OG_IMAGE = '/src/assets/images/bag_camille_structured_1798550927971.jpg';
export const DEFAULT_OG_IMAGE_ALT =
  'The Camille Structured Handle luxury leather handbag by AURELIA in deep burgundy bridle leather.';
export const ORGANIZATION_DESCRIPTION =
  "AURELIA crafts timeless luxury women's handbags in vegetable-tanned leather, Italian suede, and Lyons silk, presented alongside an editorial styling and care journal.";

export const PRERENDER_ROUTES: PrerenderRouteEntry[] = [
  {
    outputPath: 'index.html',
    route: 'article',
    articleId: '7-timeless-handbag-styles',
    canonicalPath: '/',
    lastmod: '2026-12-29',
    changefreq: 'weekly',
    priority: '1.0',
  },
  {
    outputPath: 'home/index.html',
    route: 'home',
    canonicalPath: '/home',
    lastmod: '2026-12-29',
    changefreq: 'weekly',
    priority: '0.9',
  },
  {
    outputPath: 'shop/index.html',
    route: 'shop',
    canonicalPath: '/shop',
    lastmod: '2026-12-29',
    changefreq: 'weekly',
    priority: '0.9',
  },
  {
    outputPath: 'collections/index.html',
    route: 'collections',
    canonicalPath: '/collections',
    lastmod: '2026-12-29',
    changefreq: 'monthly',
    priority: '0.8',
  },
  {
    outputPath: 'about/index.html',
    route: 'about',
    canonicalPath: '/about',
    lastmod: '2026-12-29',
    changefreq: 'monthly',
    priority: '0.7',
  },
  {
    outputPath: 'journal/index.html',
    route: 'journal',
    canonicalPath: '/journal',
    lastmod: '2026-12-29',
    changefreq: 'weekly',
    priority: '0.8',
  },
  {
    outputPath: 'contact/index.html',
    route: 'contact',
    canonicalPath: '/contact',
    lastmod: '2026-12-29',
    changefreq: 'monthly',
    priority: '0.7',
  },
  {
    outputPath: 'article/choosing-perfect-handbag/index.html',
    route: 'article',
    articleId: 'choosing-perfect-handbag',
    canonicalPath: '/article/choosing-perfect-handbag',
    lastmod: '2026-12-29',
    changefreq: 'monthly',
    priority: '0.8',
  },
  {
    outputPath: 'article/day-to-night-styling/index.html',
    route: 'article',
    articleId: 'day-to-night-styling',
    canonicalPath: '/article/day-to-night-styling',
    lastmod: '2026-12-29',
    changefreq: 'monthly',
    priority: '0.8',
  },
];

export const DEFAULT_SEO: PageSeoMeta = {
  title: '7 Timeless Handbag Styles Every Woman Should Know | AURELIA',
  description:
    "From structured top-handles and crescent shoulder bags to silk evening clutches—discover the seven enduring women's handbag silhouettes worth knowing.",
  ogType: 'article',
  canonicalPath: '/',
  image: DEFAULT_OG_IMAGE,
  imageAlt: DEFAULT_OG_IMAGE_ALT,
};

const FAQ_ENTITIES = [
  {
    '@type': 'Question',
    name: 'How do I choose between shoulder bags and structured everyday handbags?',
    acceptedAnswer: {
      '@type': 'Answer',
      text: 'Crescent shoulder bags sit closely beneath the arm for effortless movement during commutes and casual dinners, while structured top-handle handbags maintain a crisp architectural profile suited to tailored outerwear and formal workdays.',
    },
  },
  {
    '@type': 'Question',
    name: 'What makes AURELIA luxury handbags different from seasonal trends?',
    acceptedAnswer: {
      '@type': 'Answer',
      text: 'Each piece is a timeless, designer-inspired silhouette produced in small measured runs using vegetable-tanned European bridle hides, Tuscan calf suede, and solid antique brass clasps.',
    },
  },
  {
    '@type': 'Question',
    name: 'How should I handle handbag care for leather, suede, and silk?',
    acceptedAnswer: {
      '@type': 'Answer',
      text: 'Store leather and everyday handbags upright inside breathable cotton dust bags stuffed lightly with acid-free tissue, brush suede hobo bags gently with a soft crepe brush, and keep perfume away from delicate silk satin evening handbags.',
    },
  },
  {
    '@type': 'Question',
    name: "Which women's handbags work best for day-to-night handbag styling?",
    acceptedAnswer: {
      '@type': 'Answer',
      text: 'Quilted crossbody bags with convertible chains and petite mini bags adapt seamlessly from daylight appointments to evening suppers.',
    },
  },
  {
    '@type': 'Question',
    name: 'How do private handbag enquiries and worldwide appointments work?',
    acceptedAnswer: {
      '@type': 'Answer',
      text: 'Select preferred silhouettes into your Enquiry List and submit your request via the Contact & Private Enquiry page for video salons, leather swatches, or insured worldwide delivery.',
    },
  },
];

const CATEGORY_SEO: Record<HandbagCategory, Omit<PageSeoMeta, 'canonicalPath'>> = {
  'Shoulder Bags': {
    title: "Women's Leather Shoulder Bags | AURELIA Handbags",
    description:
      'Discover designer-inspired crescent shoulder bags in Italian box calfskin. Elegant everyday handbags designed for effortless Parisian handbag styling.',
    ogType: 'website',
  },
  'Crossbody Bags': {
    title: 'Quilted Crossbody Bags for Women | AURELIA Handbags',
    description:
      'Explore hands-free luxury women’s crossbody bags crafted in quilted plongé lambskin with antique brass straps for polished daytime and evening wear.',
    ogType: 'website',
  },
  'Mini Bags': {
    title: 'Luxury Mini Bags & Petite Drawstrings | AURELIA',
    description:
      'View petite leather mini bags finished with silk ribbon handles. Thoughtful silhouettes tailored to hold pure essentials from morning errands to evening dinners.',
    ogType: 'website',
  },
  'Structured Bags': {
    title: 'Structured Top-Handle Handbags | AURELIA Handbags',
    description:
      'Shop architectural structured handbags built in vegetable-tanned bridle leather. Timeless women’s luxury handbags shaped for formal and everyday wardrobes.',
    ogType: 'website',
  },
  'Hobo Bags': {
    title: 'Italian Suede Hobo Bags for Women | AURELIA',
    description:
      'Discover supple crescent hobo bags in soft sage Italian suede. Relaxed yet refined everyday handbags offering generous room with romantic drape.',
    ogType: 'website',
  },
  'Tote Bags': {
    title: 'Linen & Leather Tote Bags | AURELIA Handbags',
    description:
      'Explore heavyweight Belgian linen and bridle leather tote bags crafted for workdays and weekend travel—elegant everyday carryalls tailored to last.',
    ogType: 'website',
  },
  'Evening Bags': {
    title: 'Silk Evening Handbags & Clutches | AURELIA Handbags',
    description:
      'Browse luminous duchesse silk evening handbags and sculpted kiss-lock clutches designed for twilight gatherings, formal events, and timeless styling.',
    ogType: 'website',
  },
};

export function getPageSeoMeta(
  route: PageRoute,
  options: { category?: HandbagCategory | 'All'; articleId?: string } = {}
): PageSeoMeta {
  if (route === 'home') {
    return {
      title: "AURELIA | Luxury Women's Handbags & Timeless Journal",
      description:
        "Discover AURELIA luxury women's handbags in leather, suede, and silk. Explore shoulder bags, evening handbags, styling notes, and private enquiries.",
      ogType: 'website',
      canonicalPath: '/home',
      image: DEFAULT_OG_IMAGE,
      imageAlt: DEFAULT_OG_IMAGE_ALT,
    };
  }

  if (route === 'shop') {
    if (options.category && options.category !== 'All') {
      return {
        ...CATEGORY_SEO[options.category],
        canonicalPath: '/shop',
        image: DEFAULT_OG_IMAGE,
        imageAlt: DEFAULT_OG_IMAGE_ALT,
      };
    }
    return {
      title: "Shop Women's Luxury Handbags | AURELIA Catalogue",
      description:
        'Browse seven timeless women’s handbags including shoulder bags, crossbody satchels, structured top-handles, totes, and evening handbags for private enquiry.',
      ogType: 'website',
      canonicalPath: '/shop',
      image: DEFAULT_OG_IMAGE,
      imageAlt: DEFAULT_OG_IMAGE_ALT,
    };
  }

  if (route === 'collections') {
    return {
      title: 'Handbag Collections & Seasonal Edits | AURELIA',
      description:
        'Explore curated AURELIA collections uniting designer-inspired leather classics, Italian suede totes, ivory mini bags, and silk evening handbags.',
      ogType: 'website',
      canonicalPath: '/collections',
      image: '/src/assets/images/bag_seraphine_hobo_1798550925139.jpg',
      imageAlt: 'AURELIA Séraphine soft sage Italian suede crescent hobo handbag.',
    };
  }

  if (route === 'about') {
    return {
      title: 'About Our Leather Atelier | AURELIA Handbags',
      description:
        'Learn how AURELIA crafts luxury women’s handbags using vegetable-tanned European hides, solid antique brass hardware, and measured small-batch releases.',
      ogType: 'website',
      canonicalPath: '/about',
      image: '/src/assets/images/bag_elise_mini_1798550927444.jpg',
      imageAlt: 'AURELIA Élise ivory leather mini bucket handbag with dusty rose silk ribbon.',
    };
  }

  if (route === 'journal') {
    return {
      title: 'Handbag Styling & Care Journal | AURELIA',
      description:
        'Read The Aurelia Journal for practical handbag styling guides, leather handbag care advice, and essays on seven timeless women’s handbag silhouettes.',
      ogType: 'website',
      canonicalPath: '/journal',
      image: DEFAULT_OG_IMAGE,
      imageAlt: DEFAULT_OG_IMAGE_ALT,
    };
  }

  if (route === 'contact') {
    return {
      title: 'Private Handbag Enquiry & Appointments | AURELIA',
      description:
        'Arrange a private handbag enquiry or video salon consultation. Request leather swatches, strap-drop guidance, care advice, and silhouette availability.',
      ogType: 'website',
      canonicalPath: '/contact',
      image: DEFAULT_OG_IMAGE,
      imageAlt: DEFAULT_OG_IMAGE_ALT,
    };
  }

  const article =
    JOURNAL_ARTICLES.find((a) => a.id === options.articleId) || JOURNAL_ARTICLES[0];
  const canonicalPath =
    article.id === '7-timeless-handbag-styles' ? '/' : `/article/${article.id}`;

  return {
    title: article.shareTitle,
    description: article.shareDescription,
    ogType: 'article',
    canonicalPath,
    image: article.heroImage || DEFAULT_OG_IMAGE,
    imageAlt: article.heroAlt,
  };
}

function buildAbsoluteImageUrl(imagePath?: string): string {
  const path = imagePath || DEFAULT_OG_IMAGE;
  return path.startsWith('http') ? path : `${SITE_URL}${path}`;
}

/**
 * Generates accurate, Google-compliant JSON-LD structured data for each page.
 * Intentionally avoids unverified postal addresses, phone numbers, prices, reviews, or ratings.
 */
export function buildPageJsonLd(
  route: PageRoute,
  options: { articleId?: string; category?: HandbagCategory | 'All' } = {}
): Record<string, unknown> {
  const meta = getPageSeoMeta(route, options);
  const pageUrl = `${SITE_URL}${meta.canonicalPath}`;
  const orgId = `${SITE_URL}/#organization`;
  const websiteId = `${SITE_URL}/#website`;
  const logoUrl = buildAbsoluteImageUrl(DEFAULT_OG_IMAGE);

  const graph: Record<string, unknown>[] = [
    {
      '@type': 'Organization',
      '@id': orgId,
      name: SITE_NAME,
      url: `${SITE_URL}/`,
      logo: {
        '@type': 'ImageObject',
        url: logoUrl,
      },
      description: ORGANIZATION_DESCRIPTION,
    },
    {
      '@type': 'WebSite',
      '@id': websiteId,
      name: SITE_NAME,
      url: `${SITE_URL}/`,
      description:
        "Luxury women's handbags catalogue, seasonal collections, private enquiries, and editorial styling and care journal.",
      inLanguage: 'en',
      publisher: { '@id': orgId },
    },
  ];

  // BreadcrumbList for sub-pages
  const breadcrumbItems: { '@type': 'ListItem'; position: number; name: string; item: string }[] = [
    { '@type': 'ListItem', position: 1, name: 'AURELIA', item: `${SITE_URL}/` },
  ];

  if (route === 'home') {
    breadcrumbItems.push({ '@type': 'ListItem', position: 2, name: 'Home', item: pageUrl });
  } else if (route === 'shop') {
    breadcrumbItems.push({ '@type': 'ListItem', position: 2, name: 'Shop', item: pageUrl });
  } else if (route === 'collections') {
    breadcrumbItems.push({ '@type': 'ListItem', position: 2, name: 'Collections', item: pageUrl });
  } else if (route === 'about') {
    breadcrumbItems.push({ '@type': 'ListItem', position: 2, name: 'About', item: pageUrl });
  } else if (route === 'journal') {
    breadcrumbItems.push({ '@type': 'ListItem', position: 2, name: 'Journal', item: pageUrl });
  } else if (route === 'contact') {
    breadcrumbItems.push({ '@type': 'ListItem', position: 2, name: 'Contact', item: pageUrl });
  } else if (route === 'article') {
    const article =
      JOURNAL_ARTICLES.find((a) => a.id === options.articleId) || JOURNAL_ARTICLES[0];
    if (article.id !== '7-timeless-handbag-styles') {
      breadcrumbItems.push({
        '@type': 'ListItem',
        position: 2,
        name: 'Journal',
        item: `${SITE_URL}/journal`,
      });
      breadcrumbItems.push({
        '@type': 'ListItem',
        position: 3,
        name: article.shortTitle,
        item: pageUrl,
      });
    }

    graph.push({
      '@type': 'Article',
      headline: article.title,
      description: article.shareDescription,
      image: buildAbsoluteImageUrl(article.heroImage),
      mainEntityOfPage: pageUrl,
      url: pageUrl,
      inLanguage: 'en',
      author: {
        '@type': 'Organization',
        name: SITE_NAME,
      },
      publisher: { '@id': orgId },
    });
  }

  if (breadcrumbItems.length > 1) {
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: breadcrumbItems,
    });
  }

  // Include FAQPage strictly on pages that render the visible FaqSection
  if (
    route === 'home' ||
    (route === 'article' &&
      (options.articleId === undefined || options.articleId === '7-timeless-handbag-styles'))
  ) {
    graph.push({
      '@type': 'FAQPage',
      mainEntity: FAQ_ENTITIES,
    });
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}

function setMetaTag(selector: string, attribute: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector(selector) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attribute, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

/**
 * Updates client-side document metadata, canonical URL, and JSON-LD for the active route.
 */
export function updateDocumentSeo(
  meta: PageSeoMeta,
  jsonLd?: Record<string, unknown>
): void {
  document.title = meta.title;
  setMetaTag('meta[name="description"]', 'name', 'description', meta.description);
  setMetaTag('meta[property="og:title"]', 'property', 'og:title', meta.title);
  setMetaTag('meta[property="og:description"]', 'property', 'og:description', meta.description);
  setMetaTag('meta[property="og:type"]', 'property', 'og:type', meta.ogType);
  setMetaTag('meta[name="twitter:title"]', 'name', 'twitter:title', meta.title);
  setMetaTag('meta[name="twitter:description"]', 'name', 'twitter:description', meta.description);

  const imageUrl = buildAbsoluteImageUrl(meta.image);
  const imageAlt = meta.imageAlt || DEFAULT_OG_IMAGE_ALT;

  setMetaTag('meta[property="og:image"]', 'property', 'og:image', imageUrl);
  setMetaTag('meta[property="og:image:alt"]', 'property', 'og:image:alt', imageAlt);
  setMetaTag('meta[name="twitter:image"]', 'name', 'twitter:image', imageUrl);

  const canonicalUrl = `${SITE_URL}${meta.canonicalPath}`;
  const existingCanonicals = Array.from(
    document.head.querySelectorAll('link[rel="canonical"]')
  ) as HTMLLinkElement[];

  if (existingCanonicals.length > 0) {
    existingCanonicals[0].setAttribute('href', canonicalUrl);
    for (let i = 1; i < existingCanonicals.length; i += 1) {
      existingCanonicals[i].remove();
    }
  } else {
    const canonical = document.createElement('link');
    canonical.setAttribute('rel', 'canonical');
    canonical.setAttribute('href', canonicalUrl);
    document.head.appendChild(canonical);
  }
  setMetaTag('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);

  if (jsonLd) {
    let script = document.getElementById('aurelia-jsonld') as HTMLScriptElement | null;
    if (!script) {
      script = document.head.querySelector('script[type="application/ld+json"]') as HTMLScriptElement | null;
    }
    if (!script) {
      script = document.createElement('script');
      script.type = 'application/ld+json';
      document.head.appendChild(script);
    }
    script.id = 'aurelia-jsonld';
    script.textContent = JSON.stringify(jsonLd);
  }
}
