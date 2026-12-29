export type PageRoute =
  | 'home'
  | 'shop'
  | 'collections'
  | 'about'
  | 'journal'
  | 'article'
  | 'contact';

export type HandbagCategory =
  | 'Shoulder Bags'
  | 'Crossbody Bags'
  | 'Mini Bags'
  | 'Structured Bags'
  | 'Hobo Bags'
  | 'Tote Bags'
  | 'Evening Bags';

export interface ColorSwatch {
  name: string;
  hex: string;
}

export interface Handbag {
  id: string;
  name: string;
  subtitle: string;
  category: HandbagCategory;
  collection: string;
  price: number;
  currency: 'EUR';
  image?: string;
  imageAlt: string;
  plateCode?: string;
  material: string;
  lining: string;
  hardware: string;
  dimensions: string;
  strapDrop: string;
  weight: string;
  origin: string;
  editionNote: string;
  description: string;
  careNote: string;
  colorways: ColorSwatch[];
  availability: 'Available to Enquire' | 'Private Allocation' | 'Made to Order';
  featured?: boolean;
}

export interface CollectionItem {
  id: string;
  slug: string;
  title: string;
  season: string;
  subtitle: string;
  description: string;
  categories: HandbagCategory[];
  heroImage?: string;
  heroAlt: string;
  featuredBagId: string;
  palette: ColorSwatch[];
}

export interface ArticleBlock {
  type: 'paragraph' | 'heading' | 'figure' | 'quote' | 'callout';
  text?: string;
  dropCap?: boolean;
  linkedCategory?: HandbagCategory;
  linkedText?: string;
  linkToShop?: boolean;
  shopLinkText?: string;
  image?: string;
  imageAlt?: string;
  caption?: string;
  figureLabel?: string;
  featuredBagId?: string;
  attribution?: string;
  items?: { label: string; detail: string }[];
}

export interface JournalArticle {
  id: string;
  slug: string;
  section: string;
  title: string;
  shortTitle: string;
  shareTitle: string;
  shareDescription: string;
  excerpt: string;
  author: string;
  readTime: string;
  publishedDate: string;
  heroImage?: string;
  heroAlt: string;
  heroCaption: string;
  blocks: ArticleBlock[];
  relatedIds: string[];
}

export interface EnquiryItem {
  bagId: string;
  colorway: string;
  quantity: number;
}

export interface SubmittedEnquiry {
  reference: string;
  createdAt: string;
  name: string;
  email: string;
  phone: string;
  appointmentType: string;
  preferredSalon: string;
  preferredDate: string;
  notes: string;
  items: { bagName: string; colorway: string; quantity: number; price: number }[];
  estimatedTotal: number;
}
