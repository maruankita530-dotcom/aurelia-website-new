import React from 'react';
import { ArrowRight } from 'lucide-react';
import { IMAGE_CAMILLE, IMAGE_ELISE } from '../data/catalog';
import { SafeImage } from './ProductMedia';
import { InternalLink } from './InternalLink';
import { PageRoute } from '../types';

interface AboutViewProps {
  onNavigate: (route: PageRoute, options?: { category?: string; articleId?: string }) => void;
  onOpenContact: () => void;
  onOpenArticle: (articleId: string) => void;
}

export const AboutView: React.FC<AboutViewProps> = ({ onNavigate }) => {
  const pillars = [
    {
      index: '01',
      title: 'Vegetable-Tanned European Hides',
      detail:
        'Full-grain bridle leather and box calfskin sourced exclusively from small family tanneries in Tuscany and central France, tanned slowly with chestnut and mimosa bark.',
    },
    {
      index: '02',
      title: 'Solid Antique Brass Hardware',
      detail:
        'Every kiss-lock frame, collar stud, and roller buckle is cast in solid brass and softly brushed by hand so hardware matures alongside leather patina.',
    },
    {
      index: '03',
      title: 'Measured Private Releases',
      detail:
        'Rather than seasonal overproduction, Aurelia releases each silhouette in small numbered runs allocated through private enquiry and salon appointments.',
    },
  ];

  return (
    <article className="py-14 lg:py-20 px-page-margin">
      <div className="max-w-5xl mx-auto">
        <div className="max-w-3xl mx-auto text-center pb-12">
          <p className="font-body text-label-sm uppercase tracking-[0.16em] text-primary mb-3">
            The House of Aurelia
          </p>
          <h1 className="font-headline text-[38px] md:text-[56px] font-medium leading-[1.08] text-on-surface text-balance">
            Quiet Romantic Leather Goods, Made Slowly.
          </h1>
          <p className="font-body text-body-lg text-on-surface-variant mt-5 leading-relaxed">
            Founded between a quiet courtyard atelier in Florence and a sunlit fitting room in Paris, Aurelia exists to honour seven timeless handbag silhouettes—free from fleeting motifs, loud logos, or seasonal haste.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          <figure>
            <div className="aspect-[3/4] overflow-hidden rounded-sm border border-outline-variant bg-surface-container-low">
              <SafeImage
                src={IMAGE_CAMILLE}
                alt="AURELIA Camille dark chocolate brown vegetable-tanned leather structured luxury handbag on an antique ivory limestone pedestal"
                fallbackTitle="The Camille Structured Handle"
                className="w-full h-full object-cover"
              />
            </div>
            <figcaption className="font-body text-body-sm text-on-surface-variant italic mt-2.5 text-center">
              Architectural hand-burnished bridle leather, Florence
            </figcaption>
          </figure>

          <figure>
            <div className="aspect-[3/4] overflow-hidden rounded-sm border border-outline-variant bg-surface-container-low">
              <SafeImage
                src={IMAGE_ELISE}
                alt="AURELIA Élise antique ivory pebbled leather mini bucket handbag with dusty rose silk ribbon top handle"
                fallbackTitle="The Élise Silk-Ribbon Mini"
                className="w-full h-full object-cover"
              />
            </div>
            <figcaption className="font-body text-body-sm text-on-surface-variant italic mt-2.5 text-center">
              Lyons silk ribbon detailing in our seasonal ivory palette
            </figcaption>
          </figure>
        </div>

        <div className="py-12 border-y border-outline-variant">
          <h2 className="font-headline text-[32px] font-medium text-on-surface mb-8">
            Our Atelier Principles
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {pillars.map((pillar) => (
              <div key={pillar.index} className="space-y-2.5">
                <p className="font-body text-label-sm uppercase tracking-[0.14em] text-primary tabular-nums">
                  {pillar.index}. Craft Standard
                </p>
                <h3 className="font-headline text-[24px] font-medium text-on-surface leading-snug">
                  {pillar.title}
                </h3>
                <p className="font-body text-body-md text-on-surface-variant leading-relaxed">
                  {pillar.detail}
                </p>
              </div>
            ))}
          </div>
          <p className="mt-8 font-body text-body-md text-on-surface-variant leading-relaxed max-w-3xl">
            Every piece leaves our workshop with a breathable cotton dust bag, acid-free tissue shaping inserts, and a material care card detailing how to brush Italian suede, condition vegetable-tanned bridle leather, and preserve Lyons silk satin over decades of regular use. Our atelier also supports complimentary strap adjustments and hardware inspection so cherished silhouettes stay in active rotation rather than being replaced season after season.
          </p>
        </div>

        <div className="pt-14 grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
          <div>
            <p className="font-body text-label-sm uppercase tracking-[0.16em] text-primary mb-2">
              Salons &amp; Fittings
            </p>
            <h2 className="font-headline text-[32px] font-medium text-on-surface mb-4">
              Visit by Appointment
            </h2>
            <dl className="divide-y divide-outline-variant/60 text-body-md">
              <div className="py-3">
                <dt className="font-medium text-on-surface">Paris Salon</dt>
                <dd className="text-on-surface-variant">14 Rue de Saintonge, Le Marais · Tuesday to Saturday</dd>
              </div>
              <div className="py-3">
                <dt className="font-medium text-on-surface">London Showroom</dt>
                <dd className="text-on-surface-variant">22 Mount Row, Mayfair · Wednesday to Saturday</dd>
              </div>
              <div className="py-3">
                <dt className="font-medium text-on-surface">Florence Atelier</dt>
                <dd className="text-on-surface-variant">Via dei Fossi 19, Oltrarno · Private Commissions</dd>
              </div>
            </dl>
          </div>

          <div className="p-8 bg-surface-container-low border border-outline-variant rounded-sm space-y-5">
            <h3 className="font-headline text-[26px] font-medium text-on-surface leading-snug">
              Begin a Private Handbag Enquiry
            </h3>
            <p className="font-body text-body-md text-on-surface-variant leading-relaxed">
              Our concierge assists with silhouette comparisons across our{' '}
              <InternalLink route="shop" onNavigate={onNavigate} className="text-primary underline underline-offset-4 hover:text-on-surface">
                luxury handbag catalogue
              </InternalLink>
              , complimentary leather swatch cards, bespoke strap lengths, handbag care guidance, and worldwide courier delivery.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <InternalLink
                route="contact"
                onNavigate={onNavigate}
                className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-on-primary font-body text-label-md uppercase tracking-[0.14em] rounded-sm hover:bg-chocolate-brown transition-colors"
              >
                <span>Arrange Appointment</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </InternalLink>
              <InternalLink
                route="journal"
                onNavigate={onNavigate}
                className="font-body text-label-md uppercase tracking-[0.12em] text-primary border-b border-primary pb-0.5"
              >
                Read The Journal
              </InternalLink>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
};
