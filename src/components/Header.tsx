import React, { useState, useEffect } from 'react';
import { Menu, X, Search, ShoppingBag } from 'lucide-react';
import { PageRoute } from '../types';
import { InternalLink } from './InternalLink';

interface HeaderProps {
  currentRoute: PageRoute;
  enquiryCount: number;
  readingProgress?: number;
  onNavigate: (route: PageRoute, options?: { category?: string; articleId?: string }) => void;
  onOpenSearch: () => void;
  onOpenEnquiry: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentRoute,
  enquiryCount,
  readingProgress,
  onNavigate,
  onOpenSearch,
  onOpenEnquiry,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [currentRoute]);

  const isActive = (target: PageRoute) => {
    if (target === 'journal') {
      return currentRoute === 'journal' || currentRoute === 'article';
    }
    return currentRoute === target;
  };

  const navLinkClass = (target: PageRoute) =>
    `font-body text-label-md uppercase tracking-widest transition-colors duration-150 whitespace-nowrap shrink-0 pb-0.5 ${
      isActive(target)
        ? 'text-primary border-b border-primary'
        : 'text-on-surface hover:text-primary border-b border-transparent'
    }`;

  const handleNav = (route: PageRoute) => {
    onNavigate(route);
    setMobileMenuOpen(false);
  };

  return (
    <>
      {/* Announcement Strip — faithfully reproduces the Stitch export */}
      <div className="bg-primary text-on-primary px-4 sm:px-page-margin py-2 text-center">
        <p className="font-body text-[11px] sm:text-label-sm uppercase tracking-[0.14em] leading-snug">
          Boutique Catalogue &amp; Private Handbag Enquiries — Worldwide Appointments Available
        </p>
      </div>

      {/* Sticky Header matching the Stitch AURELIA composition */}
      <header className="bg-surface/95 backdrop-blur-sm border-b border-outline-variant sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-page-margin h-20 flex items-center justify-between lg:grid lg:grid-cols-[1fr_auto_1fr] gap-3 lg:gap-6">
          {/* Mobile menu toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 text-on-surface hover:text-primary transition-colors cursor-pointer shrink-0"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" strokeWidth={1.5} /> : <Menu className="w-5 h-5" strokeWidth={1.5} />}
          </button>

          {/* Primary Left Navigation */}
          <nav aria-label="Primary Left" className="hidden lg:flex items-center gap-8 justify-self-start">
            <InternalLink route="home" onNavigate={handleNav} className={navLinkClass('home')}>
              Home
            </InternalLink>
            <InternalLink route="shop" onNavigate={handleNav} className={navLinkClass('shop')}>
              Shop
            </InternalLink>
            <InternalLink route="collections" onNavigate={handleNav} className={navLinkClass('collections')}>
              Collections
            </InternalLink>
          </nav>

          {/* Center Pinyon Script Wordmark */}
          <InternalLink
            route="home"
            onNavigate={handleNav}
            className="font-wordmark text-[32px] md:text-[44px] text-primary leading-none shrink-0 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 rounded-sm px-1 lg:justify-self-center"
            aria-label="Aurelia Home"
          >
            Aurelia
          </InternalLink>

          {/* Primary Right Navigation + Icon Utilities */}
          <div className="flex items-center gap-4 lg:gap-8 lg:justify-self-end shrink-0">
            <nav aria-label="Primary Right" className="hidden lg:flex items-center gap-8">
              <InternalLink route="about" onNavigate={handleNav} className={navLinkClass('about')}>
                About
              </InternalLink>
              <InternalLink route="journal" onNavigate={handleNav} className={navLinkClass('journal')}>
                Journal
              </InternalLink>
              <InternalLink route="contact" onNavigate={handleNav} className={navLinkClass('contact')}>
                Contact
              </InternalLink>
            </nav>

            <div className="flex items-center gap-1 sm:gap-1.5">
              <button
                type="button"
                onClick={onOpenSearch}
                aria-label="Search handbags and journal"
                className="inline-flex items-center justify-center w-10 h-10 rounded-full text-on-surface hover:bg-surface-container-low hover:text-primary transition-colors cursor-pointer"
              >
                <Search className="w-[18px] h-[18px]" strokeWidth={1.6} />
              </button>
              <button
                type="button"
                onClick={onOpenEnquiry}
                aria-label={`Product Enquiry List (${enquiryCount} items)`}
                className="relative inline-flex items-center justify-center w-10 h-10 rounded-full text-on-surface hover:bg-surface-container-low hover:text-primary transition-colors cursor-pointer"
              >
                <ShoppingBag className="w-[18px] h-[18px]" strokeWidth={1.6} />
                {enquiryCount > 0 && (
                  <span
                    className="absolute top-1.5 right-1.5 min-w-[16px] h-4 px-1 rounded-full bg-primary text-on-primary text-[10px] font-medium flex items-center justify-center tabular-nums leading-none"
                    aria-hidden="true"
                  >
                    {enquiryCount}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Reading Progress Hairline on Article view */}
        {currentRoute === 'article' && typeof readingProgress === 'number' && (
          <div className="h-[2px] w-full bg-outline-variant/25 overflow-hidden" aria-hidden="true">
            <div
              className="h-full bg-primary origin-left transition-transform duration-150 ease-out"
              style={{ transform: `scaleX(${Math.max(0, Math.min(1, readingProgress))})` }}
            />
          </div>
        )}

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <nav
            aria-label="Mobile Navigation"
            className="lg:hidden border-t border-outline-variant bg-surface px-page-margin py-6 flex flex-col gap-4"
          >
            <InternalLink
              route="home"
              onNavigate={handleNav}
              className={`text-left font-body text-label-lg uppercase tracking-widest py-1 ${
                isActive('home') ? 'text-primary font-medium' : 'text-on-surface'
              }`}
            >
              Home
            </InternalLink>
            <InternalLink
              route="shop"
              onNavigate={handleNav}
              className={`text-left font-body text-label-lg uppercase tracking-widest py-1 ${
                isActive('shop') ? 'text-primary font-medium' : 'text-on-surface'
              }`}
            >
              Shop Handbags
            </InternalLink>
            <InternalLink
              route="collections"
              onNavigate={handleNav}
              className={`text-left font-body text-label-lg uppercase tracking-widest py-1 ${
                isActive('collections') ? 'text-primary font-medium' : 'text-on-surface'
              }`}
            >
              Collections
            </InternalLink>
            <InternalLink
              route="about"
              onNavigate={handleNav}
              className={`text-left font-body text-label-lg uppercase tracking-widest py-1 ${
                isActive('about') ? 'text-primary font-medium' : 'text-on-surface'
              }`}
            >
              About
            </InternalLink>
            <InternalLink
              route="journal"
              onNavigate={handleNav}
              className={`text-left font-body text-label-lg uppercase tracking-widest py-1 ${
                isActive('journal') ? 'text-primary font-medium' : 'text-on-surface'
              }`}
            >
              The Aurelia Journal
            </InternalLink>
            <InternalLink
              route="contact"
              onNavigate={handleNav}
              className={`text-left font-body text-label-lg uppercase tracking-widest py-1 ${
                isActive('contact') ? 'text-primary font-medium' : 'text-on-surface'
              }`}
            >
              Contact &amp; Enquiry
            </InternalLink>
          </nav>
        )}
      </header>
    </>
  );
};
