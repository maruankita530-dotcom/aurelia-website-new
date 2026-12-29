import { HandbagCategory, PageRoute } from '../types';
import { JOURNAL_ARTICLES } from './catalog';

export interface PageSeoMeta {
  title: string;
  description: string;
  ogType: 'website' | 'article';
  image?: string;
  imageAlt?: string;
}

export const SITE_NAME = 'AURELIA Handbags';
// Replace with your live Vercel deployment URL once published (keep in sync with index.html, robots.txt & sitemap.xml).
export const SITE_URL = 'https://YOUR-VERCEL-DOMAIN.vercel.app';
export const DEFAULT_OG_IMAGE = '/src/assets/images/bag_camille_structured_1798550927971.jpg';
export const DEFAULT_OG_IMAGE_ALT =
  'The Camille Structured Handle luxury leather handbag by AURELIA in deep burgundy bridle leather.';

export const DEFAULT_SEO: PageSeoMeta = {
  title: "AURELIA | Luxury Women's Handbags & Timeless Journal",
  description:
    "Explore AURELIA luxury women's handbags, elegant everyday silhouettes, shoulder bags, and evening handbags alongside our editorial styling and care journal.",
  ogType: 'website',
};

const CATEGORY_SEO: Record<HandbagCategory, PageSeoMeta> = {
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
        "Discover AURELIA luxury women's handbags in vegetable-tanned leather, suede, and silk. Explore shoulder bags, evening handbags, styling notes, and private enquiries.",
      ogType: 'website',
    };
  }

  if (route === 'shop') {
    if (options.category && options.category !== 'All') {
      return CATEGORY_SEO[options.category];
    }
    return {
      title: "Shop Women's Luxury Handbags | AURELIA Catalogue",
      description:
        'Browse seven timeless women’s handbags including shoulder bags, crossbody satchels, structured top-handles, totes, and evening handbags for private enquiry.',
      ogType: 'website',
    };
  }

  if (route === 'collections') {
    return {
      title: 'Handbag Collections & Seasonal Edits | AURELIA',
      description:
        'Explore curated AURELIA collections uniting designer-inspired leather classics, Italian suede totes, ivory mini bags, and silk evening handbags.',
      ogType: 'website',
    };
  }

  if (route === 'about') {
    return {
      title: 'About Our Leather Atelier | AURELIA Handbags',
      description:
        'Learn how AURELIA crafts luxury women’s handbags across Florence, Paris, and London using vegetable-tanned hides, solid antique brass, and measured small runs.',
      ogType: 'website',
    };
  }

  if (route === 'journal') {
    return {
      title: 'Handbag Styling & Care Journal | AURELIA',
      description:
        'Read The Aurelia Journal for practical handbag styling guides, leather handbag care advice, and essays on seven timeless women’s handbag silhouettes.',
      ogType: 'website',
    };
  }

  if (route === 'contact') {
    return {
      title: 'Private Handbag Enquiry & Appointments | AURELIA',
      description:
        'Book a private appointment in Paris, London, Florence, or by video salon. Enquire about luxury handbags, leather swatches, strap drops, and availability.',
      ogType: 'website',
    };
  }

  const article =
    JOURNAL_ARTICLES.find((a) => a.id === options.articleId) || JOURNAL_ARTICLES[0];

  return {
    title: article.shareTitle,
    description: article.shareDescription,
    ogType: 'article',
    image: article.heroImage,
    imageAlt: article.heroAlt,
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
 * Updates client-side document metadata for the active view while preventing duplicate canonical tags.
 * NOTE: Canonical URL uses the root placeholder domain and intentionally omits `#/...` hash fragments
 * because search engines treat hash URLs as fragments of the same indexable document.
 */
export function updateDocumentSeo(meta: PageSeoMeta): void {
  document.title = meta.title;
  setMetaTag('meta[name="description"]', 'name', 'description', meta.description);
  setMetaTag('meta[property="og:title"]', 'property', 'og:title', meta.title);
  setMetaTag('meta[property="og:description"]', 'property', 'og:description', meta.description);
  setMetaTag('meta[property="og:type"]', 'property', 'og:type', meta.ogType);
  setMetaTag('meta[name="twitter:title"]', 'name', 'twitter:title', meta.title);
  setMetaTag('meta[name="twitter:description"]', 'name', 'twitter:description', meta.description);

  const imagePath = meta.image || DEFAULT_OG_IMAGE;
  const imageUrl = imagePath.startsWith('http') ? imagePath : `${SITE_URL}${imagePath}`;
  const imageAlt = meta.imageAlt || DEFAULT_OG_IMAGE_ALT;

  setMetaTag('meta[property="og:image"]', 'property', 'og:image', imageUrl);
  setMetaTag('meta[property="og:image:alt"]', 'property', 'og:image:alt', imageAlt);
  setMetaTag('meta[name="twitter:image"]', 'name', 'twitter:image', imageUrl);

  const canonicalUrl = `${SITE_URL}/`;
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
}
