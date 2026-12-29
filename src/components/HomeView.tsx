import React from 'react';
import { ArrowRight } from 'lucide-react';
import { HANDBAGS, IMAGE_CAMILLE, IMAGE_SERAPHINE, JOURNAL_ARTICLES, formatPrice } from '../data/catalog';
import { Handbag, HandbagCategory, PageRoute } from '../types';
import { ProductMedia, SafeImage } from './ProductMedia';
import { InternalLink } from './InternalLink';
import { FaqSection } from './FaqSection';

interface HomeViewProps {
  onNavigate: (route: PageRoute, options?: { category?: string; articleId?: string }) => void;
  onOpenArticle: (articleId: string) => void;
  onBrowseShop: (category?: HandbagCategory) => void;
  onOpenCollections: () => void;
  onOpenAbout: () => void;
  onOpenContact: () => void;
  onInspectBag: (bag: Handbag) => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  onNavigate,
  onOpenArticle,
  onBrowseShop,
  onInspectBag,
}) => {
  const signaturePieces = HANDBAGS.filter((b) =>
    ['camille-structured', 'margaux-shoulder', 'colette-crossbody'].includes(b.id)
  );
  const flagshipEssay = JOURNAL_ARTICLES[0];

  return (
    <div className="flex flex-col">
      {/* Storefront Split Hero */}
      <section className="px-page-margin py-12 lg:py-20 border-b border-outline-variant">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center gap-6">
            <p className="font-body text-label-sm uppercase tracking-[0.16em] text-primary">
              Autumn / Winter Archive · Paris &amp; Florence
            </p>
            <h1 className="font-headline text-[40px] sm:text-[52px] lg:text-[64px] font-medium leading-[1.06] tracking-[-0.02em] text-on-surface text-balance">
              Luxury Women’s Handbags Crafted to Endure Across Decades.
            </h1>
            <p className="font-body text-body-lg text-on-surface-variant leading-relaxed max-w-xl">
              Explore seven designer-inspired silhouettes sculpted in vegetable-tanned bridle leather, Italian suede, and Lyons silk—from elegant everyday handbags and shoulder bags to luminous evening handbags available for private salon enquiry.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <InternalLink
                route="shop"
                onNavigate={onNavigate}
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-primary text-on-primary font-body text-label-md uppercase tracking-[0.14em] rounded-sm hover:bg-chocolate-brown transition-colors whitespace-nowrap"
              >
                <span>Explore Catalogue</span>
                <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.6} />
              </InternalLink>
              <InternalLink
                route="article"
                articleId={flagshipEssay.id}
                onNavigate={onNavigate}
                className="inline-flex items-center gap-2 px-6 py-3.5 border border-outline-variant text-on-surface font-body text-label-md uppercase tracking-[0.14em] rounded-sm hover:border-primary hover:text-primary transition-colors whitespace-nowrap"
              >
                <span>Read The Handbag Edit</span>
              </InternalLink>
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col">
            <div
              className="aspect-[3/4] max-h-[600px] w-full overflow-hidden rounded-sm border border-outline-variant bg-surface-container-low cursor-pointer group"
              onClick={() => onInspectBag(HANDBAGS[0])}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onInspectBag(HANDBAGS[0]);
                }
              }}
              aria-label="Inspect The Camille Structured Handle"
            >
              <SafeImage
                src={IMAGE_CAMILLE}
                alt="AURELIA Camille dark chocolate brown vegetable-tanned leather structured top-handle luxury handbag on an antique ivory limestone pedestal"
                fallbackTitle="The Camille Structured Handle"
                eager
                className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
              />
            </div>
            <p className="font-body text-body-sm text-on-surface-variant italic mt-2.5 text-right">
              The Camille Structured Handle — bridle leather, Florence
            </p>
          </div>
        </div>
      </section>

      {/* Featured Silhouettes — 3-Column Uniform Grid */}
      <section className="px-page-margin py-16 lg:py-20">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-outline-variant">
            <div>
              <p className="font-body text-label-sm uppercase tracking-[0.16em] text-primary mb-2">
                Signature Silhouettes
              </p>
              <h2 className="font-headline text-[34px] md:text-[42px] font-medium leading-[1.12] text-on-surface">
                From the Permanent Archive
              </h2>
            </div>
            <InternalLink
              route="shop"
              onNavigate={onNavigate}
              className="self-start sm:self-auto inline-flex items-center gap-1.5 font-body text-label-md uppercase tracking-[0.14em] text-primary border-b border-primary pb-0.5 hover:text-chocolate-brown hover:border-chocolate-brown transition-colors whitespace-nowrap"
            >
              <span>View All 7 Styles</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </InternalLink>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-8">
            {signaturePieces.map((bag) => (
              <article
                key={bag.id}
                onClick={() => onInspectBag(bag)}
                className="flex flex-col cursor-pointer group"
              >
                <div className="aspect-[3/4] w-full overflow-hidden rounded-sm border border-outline-variant bg-surface-container-low">
                  <ProductMedia
                    bag={bag}
                    imgClassName="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                </div>
                <div className="pt-4 flex flex-col gap-1">
                  <div className="flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onBrowseShop(bag.category);
                      }}
                      className="font-body text-[12px] uppercase tracking-[0.12em] text-on-surface-variant hover:text-primary transition-colors cursor-pointer"
                    >
                      {bag.category}
                    </button>
                    <span className="font-body text-[14px] text-on-surface tabular-nums">
                      {formatPrice(bag.price)}
                    </span>
                  </div>
                  <h3 className="font-headline text-[24px] font-medium text-on-surface group-hover:text-primary transition-colors leading-snug">
                    {bag.name}
                  </h3>
                  <p className="font-body text-body-sm text-on-surface-variant italic">
                    {bag.subtitle}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Editorial Journal Spotlight */}
      <section className="px-page-margin py-16 lg:py-20 bg-surface-container-low border-y border-outline-variant">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-5">
            <div
              className="aspect-[3/4] max-w-md mx-auto w-full overflow-hidden rounded-sm border border-outline-variant bg-surface cursor-pointer group"
              onClick={() => onOpenArticle(flagshipEssay.id)}
            >
              <SafeImage
                src={IMAGE_SERAPHINE}
                alt="AURELIA Séraphine soft sage Italian suede crescent hobo everyday handbag draped gracefully over a vintage walnut wooden chair"
                fallbackTitle="The Séraphine Suede Hobo"
                className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
              />
            </div>
          </div>
          <div className="lg:col-span-7 flex flex-col gap-5">
            <p className="font-body text-label-sm uppercase tracking-[0.16em] text-primary">
              The Aurelia Journal · {flagshipEssay.section}
            </p>
            <h2 className="font-headline text-[34px] sm:text-[42px] font-medium leading-[1.12] text-on-surface text-balance">
              {flagshipEssay.title}
            </h2>
            <p className="font-body text-body-lg text-on-surface-variant leading-relaxed max-w-2xl">
              {flagshipEssay.excerpt} Explore practical notes on handbag styling, proportion, and leather handbag care across our editorial archive.
            </p>
            <p className="font-body text-body-sm uppercase tracking-[0.14em] text-on-surface-variant">
              {flagshipEssay.author} · {flagshipEssay.readTime}
            </p>
            <div className="flex flex-wrap items-center gap-5 pt-2">
              <InternalLink
                route="article"
                articleId={flagshipEssay.id}
                onNavigate={onNavigate}
                className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-on-primary font-body text-label-md uppercase tracking-[0.14em] rounded-sm hover:bg-chocolate-brown transition-colors"
              >
                <span>Read the Essay</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </InternalLink>
              <InternalLink
                route="collections"
                onNavigate={onNavigate}
                className="font-body text-label-md uppercase tracking-[0.14em] text-on-surface border-b border-outline hover:text-primary hover:border-primary pb-0.5 transition-colors"
              >
                View Seasonal Collections
              </InternalLink>
            </div>
          </div>
        </div>
      </section>

      {/* Quiet Atelier Invitation */}
      <section className="px-page-margin py-16 lg:py-20 text-center">
        <div className="max-w-2xl mx-auto flex flex-col items-center gap-5">
          <p className="font-body text-label-sm uppercase tracking-[0.16em] text-primary">
            Private Appointments
          </p>
          <h2 className="font-headline text-[32px] sm:text-[40px] font-medium leading-tight text-on-surface text-balance">
            Personalised Fittings in Paris, London &amp; Worldwide by Video Salon
          </h2>
          <p className="font-body text-body-md text-on-surface-variant leading-relaxed">
            Every Aurelia piece is released in measured numbers. Request leather swatch books, confirm bespoke strap drops for your everyday shoulder bags or evening handbags, or reserve an upcoming allocation directly with our atelier concierge.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <InternalLink
              route="contact"
              onNavigate={onNavigate}
              className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-on-primary font-body text-label-md uppercase tracking-[0.14em] rounded-sm hover:bg-chocolate-brown transition-colors"
            >
              <span>Request Private Enquiry</span>
            </InternalLink>
            <InternalLink
              route="about"
              onNavigate={onNavigate}
              className="inline-flex items-center gap-2 px-6 py-3 border border-outline-variant text-on-surface font-body text-label-md uppercase tracking-[0.14em] rounded-sm hover:border-primary hover:text-primary transition-colors"
            >
              <span>Our Atelier Story</span>
            </InternalLink>
          </div>
        </div>
      </section>

      {/* H2 Frequently Asked Questions Section */}
      <FaqSection onNavigate={onNavigate} />
    </div>
  );
};

