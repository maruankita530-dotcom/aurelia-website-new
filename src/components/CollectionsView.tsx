import React from 'react';
import { ArrowRight } from 'lucide-react';
import { COLLECTIONS, HANDBAGS } from '../data/catalog';
import { Handbag, HandbagCategory, PageRoute } from '../types';
import { ProductMedia } from './ProductMedia';
import { InternalLink } from './InternalLink';

interface CollectionsViewProps {
  onNavigate: (route: PageRoute, options?: { category?: string; articleId?: string }) => void;
  onBrowseCategory: (category: HandbagCategory) => void;
  onInspectBag: (bag: Handbag) => void;
}

export const CollectionsView: React.FC<CollectionsViewProps> = ({
  onNavigate,
  onInspectBag,
}) => {
  return (
    <section className="py-14 lg:py-20 px-page-margin">
      <div className="max-w-7xl mx-auto">
        <div className="pb-10 border-b border-outline-variant max-w-3xl">
          <p className="font-body text-label-sm uppercase tracking-[0.16em] text-primary mb-2">
            Seasonal Capsules &amp; Archive
          </p>
          <h1 className="font-headline text-[38px] md:text-[52px] font-medium leading-[1.08] text-on-surface text-balance">
            Curated Editions Across Leather, Suede &amp; Silk
          </h1>
          <p className="font-body text-body-lg text-on-surface-variant mt-3 leading-relaxed">
            Four thematic chapters unite Aurelia’s luxury women’s handbags—from elegant everyday leather classics and Italian suede totes to silk evening handbags in our romantic muted palette.
          </p>
        </div>

        <div className="divide-y divide-outline-variant">
          {COLLECTIONS.map((col, idx) => {
            const reversed = idx % 2 === 1;
            const featuredBag = HANDBAGS.find((b) => b.id === col.featuredBagId);
            return (
              <div
                key={col.id}
                className="py-14 lg:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center"
              >
                <div className={`lg:col-span-5 ${reversed ? 'lg:order-2' : ''}`}>
                  <div
                    className="aspect-[3/4] max-w-md mx-auto w-full overflow-hidden rounded-sm border border-outline-variant bg-surface-container-low cursor-pointer group"
                    onClick={() => featuredBag && onInspectBag(featuredBag)}
                  >
                    <ProductMedia
                      bag={{
                        name: col.title,
                        image: col.heroImage,
                        imageAlt: col.heroAlt,
                        category: col.categories[0],
                      }}
                      imgClassName="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                    />
                  </div>
                </div>

                <div className={`lg:col-span-7 flex flex-col gap-5 ${reversed ? 'lg:order-1' : ''}`}>
                  <div className="flex items-center gap-3 font-body text-label-sm uppercase tracking-[0.14em] text-on-surface-variant">
                    <span className="text-primary">0{idx + 1}. {col.season}</span>
                    <span aria-hidden="true">·</span>
                    <span>{col.categories.join(' & ')}</span>
                  </div>

                  <h2 className="font-headline text-[34px] md:text-[44px] font-medium leading-[1.1] text-on-surface">
                    {col.title}
                  </h2>

                  <p className="font-headline italic text-[21px] text-on-surface-variant leading-snug">
                    {col.subtitle}
                  </p>

                  <p className="font-body text-body-md text-on-surface-variant leading-relaxed max-w-xl">
                    {col.description}
                  </p>

                  {/* Palette study */}
                  <div className="pt-2 flex flex-wrap items-center gap-4">
                    <span className="font-body text-label-sm uppercase tracking-[0.12em] text-on-surface-variant">
                      Palette Study
                    </span>
                    <div className="flex items-center gap-2.5">
                      {col.palette.map((tone) => (
                        <span key={tone.name} className="inline-flex items-center gap-1.5 text-[12px] text-on-surface-variant">
                          <span
                            className="w-3.5 h-3.5 rounded-full border border-chocolate-brown/25"
                            style={{ backgroundColor: tone.hex }}
                            aria-hidden="true"
                          />
                          <span>{tone.name}</span>
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-4 pt-3">
                    {col.categories.map((cat, catIdx) => (
                      <InternalLink
                        key={cat}
                        route="shop"
                        category={cat}
                        onNavigate={onNavigate}
                        className={
                          catIdx === 0
                            ? 'inline-flex items-center gap-2 px-6 py-3 bg-primary text-on-primary font-body text-label-md uppercase tracking-[0.14em] rounded-sm hover:bg-chocolate-brown transition-colors'
                            : 'inline-flex items-center gap-2 px-5 py-3 border border-outline-variant text-on-surface font-body text-label-md uppercase tracking-[0.14em] rounded-sm hover:border-primary hover:text-primary transition-colors'
                        }
                      >
                        <span>Explore {cat}</span>
                        {catIdx === 0 && <ArrowRight className="w-3.5 h-3.5" />}
                      </InternalLink>
                    ))}
                    {featuredBag && (
                      <button
                        type="button"
                        onClick={() => onInspectBag(featuredBag)}
                        className="font-body text-label-md uppercase tracking-[0.14em] text-on-surface border-b border-outline hover:text-primary hover:border-primary pb-0.5 transition-colors cursor-pointer"
                      >
                        Inspect {featuredBag.name}
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
