import React from 'react';
import { PageRoute } from '../types';
import { InternalLink } from './InternalLink';

interface FooterProps {
  onNavigate: (route: PageRoute) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-surface-container-low text-on-surface border-t border-outline-variant">
      <div className="max-w-7xl mx-auto px-page-margin py-12 text-center">
        <InternalLink
          route="home"
          onNavigate={onNavigate}
          className="font-wordmark text-[44px] text-primary leading-none inline-block mb-3 hover:opacity-85 transition-opacity"
          aria-label="Aurelia Home"
        >
          Aurelia
        </InternalLink>
        <nav aria-label="Footer navigation">
          <p className="font-body text-body-sm text-on-surface-variant flex flex-wrap items-center justify-center gap-x-2 gap-y-1">
            <span>© 2026 AURELIA Handbags</span>
            <span aria-hidden="true">·</span>
            <InternalLink
              route="home"
              onNavigate={onNavigate}
              className="underline hover:text-primary transition-colors"
            >
              Home
            </InternalLink>
            <span aria-hidden="true">·</span>
            <InternalLink
              route="shop"
              onNavigate={onNavigate}
              className="underline hover:text-primary transition-colors"
            >
              Shop Handbags
            </InternalLink>
            <span aria-hidden="true">·</span>
            <InternalLink
              route="collections"
              onNavigate={onNavigate}
              className="underline hover:text-primary transition-colors"
            >
              Collections
            </InternalLink>
            <span aria-hidden="true">·</span>
            <InternalLink
              route="about"
              onNavigate={onNavigate}
              className="underline hover:text-primary transition-colors"
            >
              About
            </InternalLink>
            <span aria-hidden="true">·</span>
            <InternalLink
              route="journal"
              onNavigate={onNavigate}
              className="underline hover:text-primary transition-colors"
            >
              The Journal
            </InternalLink>
            <span aria-hidden="true">·</span>
            <InternalLink
              route="contact"
              onNavigate={onNavigate}
              className="underline hover:text-primary transition-colors"
            >
              Enquire
            </InternalLink>
          </p>
        </nav>

        {/* Social Media Links — replace placeholder handles with official AURELIA profiles once active */}
        <div className="mt-5 flex items-center justify-center gap-4" aria-label="AURELIA social media profiles">
          <a
            href="https://instagram.com/YOUR_AURELIA_HANDLE"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="AURELIA on Instagram (placeholder link)"
            title="Instagram"
            className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-outline-variant/80 text-on-surface-variant hover:text-primary hover:border-primary transition-colors"
          >
            <svg
              viewBox="0 0 24 24"
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
              <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
            </svg>
          </a>

          <a
            href="https://pinterest.com/YOUR_AURELIA_HANDLE"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="AURELIA on Pinterest (placeholder link)"
            title="Pinterest"
            className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-outline-variant/80 text-on-surface-variant hover:text-primary hover:border-primary transition-colors"
          >
            <svg
              viewBox="0 0 24 24"
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="10" />
              <path d="M9.5 19.5c.3-1.4 1.3-5.6 1.6-7.1-.4-.8-.3-2 .2-2.7.5-.7 1.3-1 2.1-.9 1 .1 1.6.9 1.6 2 0 1.4-.9 3.5-2.1 3.5-.7 0-1.3-.6-1.1-1.3.2-.9.6-1.8.6-2.4 0-.5-.3-.9-.9-.9-.7 0-1.2.7-1.2 1.7 0 .6.2 1 .2 1l-.9 3.9c-.3 1.1-.1 2.5-.1 2.9" />
            </svg>
          </a>
        </div>

        <p className="font-body text-[12px] text-on-surface-variant/80 mt-4 tracking-wide">
          Paris · London · Florence Atelier — Private Appointments Worldwide
        </p>
      </div>
    </footer>
  );
};

