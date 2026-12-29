import React, { useMemo, useState } from 'react';
import { Check, Plus } from 'lucide-react';
import { HANDBAGS, HANDBAG_CATEGORIES, formatPrice } from '../data/catalog';
import { Handbag, HandbagCategory, PageRoute } from '../types';
import { ProductMedia } from './ProductMedia';
import { InternalLink } from './InternalLink';

interface ShopViewProps {
  selectedCategory: HandbagCategory | 'All';
  onNavigate: (route: PageRoute, options?: { category?: string; articleId?: string }) => void;
  onSelectCategory: (category: HandbagCategory | 'All') => void;
  onInspectBag: (bag: Handbag) => void;
  onAddToEnquiry: (bag: Handbag, colorway: string) => void;
}

export const ShopView: React.FC<ShopViewProps> = ({
  selectedCategory,
  onNavigate,
  onSelectCategory,
  onInspectBag,
  onAddToEnquiry,
}) => {
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc'>('featured');
  const [recentlyAddedId, setRecentlyAddedId] = useState<string | null>(null);

  const filteredBags = useMemo(() => {
    const base =
      selectedCategory === 'All'
        ? HANDBAGS
        : HANDBAGS.filter((b) => b.category === selectedCategory);

    if (sortBy === 'price-asc') return [...base].sort((a, b) => a.price - b.price);
    if (sortBy === 'price-desc') return [...base].sort((a, b) => b.price - a.price);
    return base;
  }, [selectedCategory, sortBy]);

  const handleQuickAdd = (e: React.MouseEvent, bag: Handbag) => {
    e.stopPropagation();
    onAddToEnquiry(bag, bag.colorways[0]?.name || '');
    setRecentlyAddedId(bag.id);
    setTimeout(() => {
      setRecentlyAddedId((prev) => (prev === bag.id ? null : prev));
    }, 1500);
  };

  return (
    <section className="py-14 lg:py-20 px-page-margin">
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <div className="pb-8 border-b border-outline-variant flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <p className="font-body text-label-sm uppercase tracking-[0.16em] text-primary mb-2">
              Boutique Catalogue
            </p>
            <h1 className="font-headline text-[38px] md:text-[52px] font-medium leading-[1.08] text-on-surface">
              {selectedCategory === 'All' ? 'The Seven Timeless Silhouettes' : selectedCategory}
            </h1>
            <p className="font-body text-body-md text-on-surface-variant mt-2 max-w-2xl">
              Each luxury women’s handbag is numbered and prepared for private enquiry. Select any silhouette to inspect dimensions, hide provenance, handbag care notes, and leather tones.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <label htmlFor="shop-sort" className="font-body text-label-sm uppercase tracking-[0.12em] text-on-surface-variant whitespace-nowrap">
              Sort
            </label>
            <select
              id="shop-sort"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
              className="bg-surface border border-outline-variant rounded-sm px-3 py-2 font-body text-body-sm text-on-surface focus:outline-none focus:border-primary cursor-pointer"
            >
              <option value="featured">Curated Order</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>

        {/* Category Filter Bar (Functional Buttons) */}
        <div
          className="py-6 flex items-center gap-2 overflow-x-auto border-b border-outline-variant/60"
          role="tablist"
          aria-label="Filter handbags by silhouette"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === 'All'}
            onClick={() => onSelectCategory('All')}
            className={`px-4 py-2 text-label-sm uppercase tracking-[0.12em] rounded-sm border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              selectedCategory === 'All'
                ? 'bg-primary text-on-primary border-primary'
                : 'bg-transparent text-on-surface border-outline-variant hover:border-primary hover:text-primary'
            }`}
          >
            All ({HANDBAGS.length})
          </button>
          {HANDBAG_CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onSelectCategory(category)}
                className={`px-4 py-2 text-label-sm uppercase tracking-[0.12em] rounded-sm border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-primary text-on-primary border-primary'
                    : 'bg-transparent text-on-surface border-outline-variant hover:border-primary hover:text-primary'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Active Filter Context Line */}
        {selectedCategory !== 'All' && (
          <div className="pt-6 flex items-center justify-between gap-4 font-body text-body-sm text-on-surface-variant">
            <span className="tabular-nums">
              Showing {filteredBags.length} silhouette{filteredBags.length === 1 ? '' : 's'} in {selectedCategory}
            </span>
            <button
              type="button"
              onClick={() => onSelectCategory('All')}
              className="text-primary underline underline-offset-4 hover:text-on-surface transition-colors cursor-pointer"
            >
              View all {HANDBAGS.length} styles
            </button>
          </div>
        )}

        {/* 3-Column Product Grid */}
        <div className={`${selectedCategory !== 'All' ? 'mt-6' : 'mt-10'} grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12`}>
          {filteredBags.map((bag) => {
            const justAdded = recentlyAddedId === bag.id;
            return (
              <article
                key={bag.id}
                onClick={() => onInspectBag(bag)}
                className="flex flex-col h-full cursor-pointer group"
              >
                <div className="aspect-[3/4] w-full overflow-hidden rounded-sm border border-outline-variant bg-surface-container-low relative">
                  <ProductMedia
                    bag={bag}
                    imgClassName="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                </div>

                <div className="pt-4 flex-1 flex flex-col justify-between gap-4">
                  <div className="space-y-1">
                    <div className="flex items-center justify-between gap-2 text-[12px] uppercase tracking-[0.12em] text-on-surface-variant">
                      <span>{bag.category}</span>
                      <span className="text-on-surface font-medium tabular-nums">
                        {formatPrice(bag.price)}
                      </span>
                    </div>
                    <h2 className="font-headline text-[24px] font-medium text-on-surface group-hover:text-primary transition-colors leading-snug">
                      {bag.name}
                    </h2>
                    <p className="font-body text-body-sm text-on-surface-variant italic">
                      {bag.subtitle}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-outline-variant/60 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-1.5" aria-label={`${bag.colorways.length} leather tones available`}>
                      {bag.colorways.map((swatch) => (
                        <span
                          key={swatch.name}
                          title={swatch.name}
                          className="w-3.5 h-3.5 rounded-full border border-chocolate-brown/25"
                          style={{ backgroundColor: swatch.hex }}
                        />
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={(e) => handleQuickAdd(e, bag)}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 font-body text-[11px] uppercase tracking-[0.12em] rounded-sm border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        justAdded
                          ? 'bg-primary text-on-primary border-primary'
                          : 'border-outline-variant text-on-surface hover:border-primary hover:text-primary'
                      }`}
                    >
                      {justAdded ? (
                        <>
                          <Check className="w-3 h-3" strokeWidth={2} />
                          <span>Added</span>
                        </>
                      ) : (
                        <>
                          <Plus className="w-3 h-3" strokeWidth={1.8} />
                          <span>Enquire</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Material & Fit Overview */}
        <div className="mt-14 pt-10 border-t border-outline-variant max-w-3xl space-y-3">
          <h2 className="font-headline text-[28px] font-medium text-on-surface leading-snug">
            Selecting a Silhouette Built for Daily Wear
          </h2>
          <p className="font-body text-body-md text-on-surface-variant leading-relaxed">
            Every AURELIA handbag is proportioned around what you actually carry—from compact evening clutches that frame formal tailoring to structured top-handles and flax-linen totes engineered for books, travel notes, and daily essentials. Vegetable-tanned European bridle hides soften gradually with age, while brushed antique brass hardware develops a quiet patina rather than peeling or tarnishing under regular wear.
          </p>
        </div>

        {/* Helpful Internal Links Strip */}
        <div className="mt-10 pt-10 border-t border-outline-variant grid grid-cols-1 md:grid-cols-3 gap-6 text-body-sm">
          <div>
            <h2 className="font-headline text-[22px] text-on-surface mb-1">Seasonal Capsules</h2>
            <p className="text-on-surface-variant mb-2">
              Compare how shoulder bags, suede totes, and evening handbags pair across palettes.
            </p>
            <InternalLink route="collections" onNavigate={onNavigate} className="text-primary underline underline-offset-4 hover:text-on-surface">
              View Collections
            </InternalLink>
          </div>
          <div>
            <h2 className="font-headline text-[22px] text-on-surface mb-1">Styling &amp; Care Guides</h2>
            <p className="text-on-surface-variant mb-2">
              Explore practical handbag styling tips and leather handbag care instructions.
            </p>
            <InternalLink route="journal" onNavigate={onNavigate} className="text-primary underline underline-offset-4 hover:text-on-surface">
              Read The Aurelia Journal
            </InternalLink>
          </div>
          <div>
            <h2 className="font-headline text-[22px] text-on-surface mb-1">Private Appointments</h2>
            <p className="text-on-surface-variant mb-2">
              Request complimentary leather swatches or reserve bespoke strap drops with our salon.
            </p>
            <InternalLink route="contact" onNavigate={onNavigate} className="text-primary underline underline-offset-4 hover:text-on-surface">
              Contact Our Concierge
            </InternalLink>
          </div>
        </div>
      </div>
    </section>
  );
};
