import React, { useState, useEffect, useRef, useMemo } from 'react';
import { X, Search, ArrowRight } from 'lucide-react';
import { HANDBAGS, JOURNAL_ARTICLES, formatPrice } from '../data/catalog';
import { Handbag } from '../types';
import { ProductMedia } from './ProductMedia';

interface SearchOverlayProps {
  isOpen: boolean;
  onClose: () => void;
  onInspectBag: (bag: Handbag) => void;
  onOpenArticle: (articleId: string) => void;
}

export const SearchOverlay: React.FC<SearchOverlayProps> = ({
  isOpen,
  onClose,
  onInspectBag,
  onOpenArticle,
}) => {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 60);
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
    };
  }, [isOpen, onClose]);

  const normalized = query.trim().toLowerCase();

  const matchedBags = useMemo(() => {
    if (!normalized) return HANDBAGS.slice(0, 4);
    return HANDBAGS.filter(
      (b) =>
        b.name.toLowerCase().includes(normalized) ||
        b.category.toLowerCase().includes(normalized) ||
        b.material.toLowerCase().includes(normalized) ||
        b.collection.toLowerCase().includes(normalized) ||
        b.subtitle.toLowerCase().includes(normalized)
    );
  }, [normalized]);

  const matchedArticles = useMemo(() => {
    if (!normalized) return JOURNAL_ARTICLES;
    return JOURNAL_ARTICLES.filter(
      (a) =>
        a.title.toLowerCase().includes(normalized) ||
        a.excerpt.toLowerCase().includes(normalized) ||
        a.section.toLowerCase().includes(normalized)
    );
  }, [normalized]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-chocolate-brown/45 backdrop-blur-[2px] flex flex-col"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Search Aurelia catalogue and journal"
    >
      <div
        className="w-full bg-surface border-b border-outline-variant shadow-sm"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="max-w-5xl mx-auto px-page-margin py-6">
          <div className="flex items-center gap-4 border-b border-primary pb-3">
            <Search className="w-5 h-5 text-primary shrink-0" strokeWidth={1.6} />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search silhouettes, leather tones, or journal essays..."
              className="flex-1 bg-transparent font-headline text-[24px] sm:text-[28px] text-on-surface placeholder:text-outline/75 focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                className="font-body text-label-sm uppercase tracking-[0.12em] text-on-surface-variant hover:text-primary cursor-pointer"
              >
                Clear
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close search"
              className="p-2 text-on-surface hover:text-primary transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" strokeWidth={1.6} />
            </button>
          </div>

          <div className="mt-6 max-h-[65vh] overflow-y-auto grid grid-cols-1 md:grid-cols-12 gap-8 pb-2">
            {/* Handbags */}
            <div className="md:col-span-7">
              <p className="font-body text-label-sm uppercase tracking-[0.14em] text-on-surface-variant mb-4">
                {normalized ? `Handbags (${matchedBags.length})` : 'Featured Silhouettes'}
              </p>
              {matchedBags.length === 0 ? (
                <p className="font-body text-body-sm text-on-surface-variant italic">
                  No handbags matched “{query}”. Try searching for suede, bridle, silk, or structured.
                </p>
              ) : (
                <ul className="divide-y divide-outline-variant/50">
                  {matchedBags.map((bag) => (
                    <li key={bag.id}>
                      <button
                        type="button"
                        onClick={() => {
                          onClose();
                          onInspectBag(bag);
                        }}
                        className="w-full py-3 flex items-center gap-4 text-left group cursor-pointer"
                      >
                        <div className="w-14 h-[72px] shrink-0 overflow-hidden rounded-sm border border-outline-variant bg-surface-container-low">
                          <ProductMedia bag={bag} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-body text-[11px] uppercase tracking-[0.12em] text-primary">
                            {bag.category}
                          </p>
                          <p className="font-headline text-[21px] text-on-surface group-hover:text-primary transition-colors truncate">
                            {bag.name}
                          </p>
                          <p className="font-body text-[12px] text-on-surface-variant truncate">
                            {bag.material}
                          </p>
                        </div>
                        <span className="font-body text-body-sm text-on-surface tabular-nums shrink-0">
                          {formatPrice(bag.price)}
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Journal */}
            <div className="md:col-span-5">
              <p className="font-body text-label-sm uppercase tracking-[0.14em] text-on-surface-variant mb-4">
                The Aurelia Journal ({matchedArticles.length})
              </p>
              {matchedArticles.length === 0 ? (
                <p className="font-body text-body-sm text-on-surface-variant italic">
                  No journal essays matched “{query}”.
                </p>
              ) : (
                <ul className="space-y-3">
                  {matchedArticles.map((art) => (
                    <li key={art.id}>
                      <button
                        type="button"
                        onClick={() => {
                          onClose();
                          onOpenArticle(art.id);
                        }}
                        className="w-full text-left p-4 bg-surface-container-low border border-outline-variant rounded-sm hover:border-primary transition-colors cursor-pointer group"
                      >
                        <span className="font-body text-[11px] uppercase tracking-[0.12em] text-primary block mb-1">
                          {art.section} · {art.readTime}
                        </span>
                        <p className="font-headline text-[19px] text-on-surface group-hover:text-primary leading-snug">
                          {art.shortTitle}
                        </p>
                        <span className="inline-flex items-center gap-1 mt-2 text-[12px] text-on-surface-variant">
                          Read essay <ArrowRight className="w-3 h-3" />
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
