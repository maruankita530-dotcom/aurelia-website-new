import React from 'react';
import { PageRoute } from '../types';
import { InternalLink } from './InternalLink';

interface FaqSectionProps {
  onNavigate: (route: PageRoute, options?: { category?: string; articleId?: string }) => void;
  compact?: boolean;
}

export const FaqSection: React.FC<FaqSectionProps> = ({ onNavigate, compact = false }) => {
  const containerClass = compact ? 'max-w-3xl mx-auto' : 'max-w-5xl mx-auto';

  return (
    <section
      aria-label="Frequently Asked Questions"
      className={
        compact
          ? 'mt-12 pt-10 border-t border-outline-variant'
          : 'px-page-margin py-16 lg:py-20 bg-surface-container-low border-t border-outline-variant'
      }
    >
      <div className={containerClass}>
        <p className="font-body text-label-sm uppercase tracking-[0.16em] text-primary mb-2">
          Frequently Asked Questions
        </p>
        <p className="font-body text-body-md text-on-surface-variant mb-8 max-w-2xl">
          Helpful answers on choosing luxury women’s handbags, leather care, handbag styling, and private salon appointments.
        </p>

        <div className="divide-y divide-outline-variant/80 border-y border-outline-variant/80">
          <div className="py-6 space-y-2.5">
            <h2 className="font-headline text-[24px] sm:text-[28px] font-medium text-on-surface leading-snug">
              How do I choose between shoulder bags and structured everyday handbags?
            </h2>
            <p className="font-body text-body-md text-on-surface-variant leading-relaxed">
              Crescent{' '}
              <InternalLink
                route="shop"
                category="Shoulder Bags"
                onNavigate={onNavigate}
                className="text-primary underline underline-offset-4 hover:text-on-surface transition-colors"
              >
                shoulder bags
              </InternalLink>{' '}
              sit closely beneath the arm for effortless movement during commutes and casual dinners, while{' '}
              <InternalLink
                route="shop"
                category="Structured Bags"
                onNavigate={onNavigate}
                className="text-primary underline underline-offset-4 hover:text-on-surface transition-colors"
              >
                structured top-handle handbags
              </InternalLink>{' '}
              maintain a crisp architectural profile suited to tailored outerwear and formal workdays. Read more in our guide on{' '}
              <InternalLink
                route="article"
                articleId="choosing-perfect-handbag"
                onNavigate={onNavigate}
                className="text-primary underline underline-offset-4 hover:text-on-surface transition-colors"
              >
                choosing the right handbag
              </InternalLink>
              .
            </p>
          </div>

          <div className="py-6 space-y-2.5">
            <h2 className="font-headline text-[24px] sm:text-[28px] font-medium text-on-surface leading-snug">
              What makes AURELIA luxury handbags different from seasonal trends?
            </h2>
            <p className="font-body text-body-md text-on-surface-variant leading-relaxed">
              Each piece in our catalogue is a timeless, designer-inspired silhouette produced in small measured runs using vegetable-tanned European bridle hides, Tuscan calf suede, and solid antique brass clasps. Learn more about our tanneries and craft philosophy on our{' '}
              <InternalLink
                route="about"
                onNavigate={onNavigate}
                className="text-primary underline underline-offset-4 hover:text-on-surface transition-colors"
              >
                Atelier About page
              </InternalLink>
              .
            </p>
          </div>

          <div className="py-6 space-y-2.5">
            <h2 className="font-headline text-[24px] sm:text-[28px] font-medium text-on-surface leading-snug">
              How should I handle handbag care for leather, suede, and silk?
            </h2>
            <p className="font-body text-body-md text-on-surface-variant leading-relaxed">
              Proper handbag care preserves patina and shape for decades. Store leather and elegant everyday handbags upright inside breathable cotton dust bags stuffed lightly with acid-free tissue, brush suede hobo bags gently with a soft crepe brush, and keep perfume away from delicate silk satin{' '}
              <InternalLink
                route="shop"
                category="Evening Bags"
                onNavigate={onNavigate}
                className="text-primary underline underline-offset-4 hover:text-on-surface transition-colors"
              >
                evening handbags
              </InternalLink>
              .
            </p>
          </div>

          <div className="py-6 space-y-2.5">
            <h2 className="font-headline text-[24px] sm:text-[28px] font-medium text-on-surface leading-snug">
              Which women’s handbags work best for day-to-night handbag styling?
            </h2>
            <p className="font-body text-body-md text-on-surface-variant leading-relaxed">
              Quilted{' '}
              <InternalLink
                route="shop"
                category="Crossbody Bags"
                onNavigate={onNavigate}
                className="text-primary underline underline-offset-4 hover:text-on-surface transition-colors"
              >
                crossbody bags
              </InternalLink>{' '}
              with convertible chains and petite{' '}
              <InternalLink
                route="shop"
                category="Mini Bags"
                onNavigate={onNavigate}
                className="text-primary underline underline-offset-4 hover:text-on-surface transition-colors"
              >
                mini bags
              </InternalLink>{' '}
              adapt seamlessly from daylight appointments to evening suppers. Explore full outfit pairing notes inside our{' '}
              <InternalLink
                route="article"
                articleId="day-to-night-styling"
                onNavigate={onNavigate}
                className="text-primary underline underline-offset-4 hover:text-on-surface transition-colors"
              >
                day-to-night handbag styling guide
              </InternalLink>
              .
            </p>
          </div>

          <div className="py-6 space-y-2.5">
            <h2 className="font-headline text-[24px] sm:text-[28px] font-medium text-on-surface leading-snug">
              How do private handbag enquiries and worldwide appointments work?
            </h2>
            <p className="font-body text-body-md text-on-surface-variant leading-relaxed">
              Browse our{' '}
              <InternalLink
                route="collections"
                onNavigate={onNavigate}
                className="text-primary underline underline-offset-4 hover:text-on-surface transition-colors"
              >
                seasonal collections
              </InternalLink>{' '}
              or catalogue, add preferred silhouettes to your Enquiry List, and send your request via our{' '}
              <InternalLink
                route="contact"
                onNavigate={onNavigate}
                className="text-primary underline underline-offset-4 hover:text-on-surface transition-colors"
              >
                Contact &amp; Private Enquiry page
              </InternalLink>
              . Our Paris concierge arranges video salons, complimentary leather swatches, and insured worldwide courier delivery.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
