import React, { useState } from 'react';
import { Bookmark, ArrowRight, ArrowLeft, Link2, Check, Mail } from 'lucide-react';
import { FLAGSHIP_PARAGRAPH_ENDINGS, JOURNAL_ARTICLES, HANDBAGS } from '../data/catalog';
import { DEFAULT_OG_IMAGE, SITE_URL } from '../data/seo';
import { HandbagCategory, JournalArticle, PageRoute } from '../types';
import { ProductMedia, SafeImage } from './ProductMedia';
import { buildRouteHref, InternalLink } from './InternalLink';
import { FaqSection } from './FaqSection';

interface JournalArticleViewProps {
  article: JournalArticle;
  isBookmarked: boolean;
  onNavigate: (route: PageRoute, options?: { category?: string; articleId?: string }) => void;
  onToggleBookmark: (articleId: string) => void;
  onOpenJournalIndex: () => void;
  onSelectArticle: (articleId: string) => void;
  onBrowseCategory: (category?: HandbagCategory) => void;
  onInspectBag: (bagId: string) => void;
}

export const JournalArticleView: React.FC<JournalArticleViewProps> = ({
  article,
  isBookmarked,
  onNavigate,
  onToggleBookmark,
  onOpenJournalIndex,
  onSelectArticle,
  onBrowseCategory,
  onInspectBag,
}) => {
  const relatedArticles = article.relatedIds
    .map((id) => JOURNAL_ARTICLES.find((a) => a.id === id))
    .filter((a): a is JournalArticle => Boolean(a));

  const heroBag = HANDBAGS.find((b) => b.image === article.heroImage);
  const [copiedLink, setCopiedLink] = useState(false);

  const articlePath = buildRouteHref('article', { articleId: article.id });
  const shareUrl = `${SITE_URL}${articlePath}`;
  const heroImagePath = article.heroImage || DEFAULT_OG_IMAGE;
  const shareImageUrl = heroImagePath.startsWith('http')
    ? heroImagePath
    : `${SITE_URL}${heroImagePath}`;
  const encodedUrl = encodeURIComponent(shareUrl);
  const encodedImageUrl = encodeURIComponent(shareImageUrl);
  const encodedTitle = encodeURIComponent(article.shareTitle);
  const encodedDescription = encodeURIComponent(article.shareDescription);
  const encodedEmailBody = encodeURIComponent(`${article.shareDescription}\n\nRead more: ${shareUrl}`);

  const handleCopyLink = async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(shareUrl);
      }
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    } catch {
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    }
  };

  return (
    <article className="py-14 lg:py-20 px-page-margin">
      <div className="max-w-3xl mx-auto flex flex-col gap-6">
        {/* Breadcrumb row + subtle bookmark action */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 min-w-0 font-body text-label-sm uppercase tracking-widest text-on-surface-variant">
            <InternalLink
              route="journal"
              onNavigate={onNavigate}
              className="hover:text-primary transition-colors whitespace-nowrap"
            >
              The Aurelia Journal
            </InternalLink>
            <span aria-hidden="true">/</span>
            <span className="text-primary whitespace-nowrap">{article.section}</span>
          </div>

          <button
            type="button"
            onClick={() => onToggleBookmark(article.id)}
            aria-label={isBookmarked ? 'Remove bookmark' : 'Save essay to reading list'}
            className={`inline-flex items-center gap-1.5 font-body text-label-sm uppercase tracking-widest transition-colors cursor-pointer whitespace-nowrap shrink-0 py-1 px-2 rounded-sm ${
              isBookmarked ? 'text-primary bg-surface-container-low' : 'text-on-surface-variant hover:text-primary'
            }`}
          >
            <Bookmark className="w-3.5 h-3.5" strokeWidth={1.6} fill={isBookmarked ? 'currentColor' : 'none'} />
            <span className="hidden sm:inline">{isBookmarked ? 'Saved' : 'Save'}</span>
          </button>
        </div>

        {/* Display Headline */}
        <h1 className="font-headline text-[34px] sm:text-[44px] md:text-[60px] font-medium leading-[1.08] tracking-[-0.02em] text-on-surface text-balance">
          {article.title}
        </h1>

        {/* Editorial Byline */}
        <p className="font-body text-[12px] sm:text-body-sm uppercase tracking-[0.14em] text-on-surface-variant">
          {article.author} · {article.readTime}
        </p>

        {/* Primary Hero Figure (3:4 portrait frame matching Stitch export) */}
        <figure className="my-4">
          <div
            className={`aspect-[3/4] max-w-lg mx-auto w-full overflow-hidden rounded-sm border border-outline-variant bg-surface-container-low group ${
              heroBag ? 'cursor-pointer' : ''
            }`}
            onClick={() => heroBag && onInspectBag(heroBag.id)}
            role={heroBag ? 'button' : undefined}
            tabIndex={heroBag ? 0 : undefined}
            onKeyDown={(e) => {
              if (heroBag && (e.key === 'Enter' || e.key === ' ')) {
                e.preventDefault();
                onInspectBag(heroBag.id);
              }
            }}
            aria-label={heroBag ? `Inspect ${heroBag.name}` : undefined}
          >
            <SafeImage
              src={article.heroImage}
              alt={article.heroAlt}
              fallbackTitle={article.shortTitle}
              eager
              className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
            />
          </div>
          <figcaption className="font-body text-body-sm text-on-surface-variant mt-2.5 italic text-center">
            {article.heroCaption}
          </figcaption>
        </figure>

        {/* Essay Content Blocks */}
        {article.blocks.map((block, index) => {
          if (block.type === 'heading') {
            return (
              <h2
                key={index}
                className="font-headline text-[30px] sm:text-[36px] font-semibold leading-[1.18] tracking-[-0.01em] text-on-surface pt-4"
              >
                {block.text}
              </h2>
            );
          }

          if (block.type === 'figure') {
            const linkedBag = block.featuredBagId
              ? HANDBAGS.find((b) => b.id === block.featuredBagId)
              : undefined;
            return (
              <figure key={index} className="my-4">
                <div
                  className={`aspect-[3/4] max-w-lg mx-auto w-full overflow-hidden rounded-sm border border-outline-variant bg-surface-container-low group ${
                    linkedBag ? 'cursor-pointer' : ''
                  }`}
                  onClick={() => linkedBag && onInspectBag(linkedBag.id)}
                  role={linkedBag ? 'button' : undefined}
                  tabIndex={linkedBag ? 0 : undefined}
                  onKeyDown={(e) => {
                    if (linkedBag && (e.key === 'Enter' || e.key === ' ')) {
                      e.preventDefault();
                      onInspectBag(linkedBag.id);
                    }
                  }}
                  aria-label={linkedBag ? `Inspect ${linkedBag.name}` : undefined}
                >
                  <SafeImage
                    src={block.image}
                    alt={block.imageAlt || ''}
                    fallbackTitle={block.caption}
                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                  />
                </div>
                {block.caption && (
                  <figcaption className="font-body text-body-sm text-on-surface-variant mt-2.5 italic text-center">
                    {block.caption}
                  </figcaption>
                )}
              </figure>
            );
          }

          if (block.type === 'quote') {
            return (
              <blockquote
                key={index}
                className="my-6 py-8 border-y border-outline-variant/80 text-center max-w-2xl mx-auto"
              >
                <p className="font-headline italic text-[26px] sm:text-[30px] leading-snug text-on-surface">
                  “{block.text}”
                </p>
                {block.attribution && (
                  <footer className="mt-3 font-body text-label-sm uppercase tracking-[0.14em] text-on-surface-variant">
                    — {block.attribution}
                  </footer>
                )}
              </blockquote>
            );
          }

          if (block.type === 'callout' && block.items) {
            return (
              <dl
                key={index}
                className="my-2 divide-y divide-outline-variant/70 border-y border-outline-variant/70"
              >
                {block.items.map((item) => (
                  <div key={item.label} className="py-4 grid grid-cols-1 sm:grid-cols-3 gap-2">
                    <dt className="font-headline text-[20px] font-medium text-on-surface">
                      {item.label}
                    </dt>
                    <dd className="sm:col-span-2 font-body text-body-md text-on-surface-variant leading-relaxed">
                      {item.detail}
                    </dd>
                  </div>
                ))}
              </dl>
            );
          }

          // Paragraph — handle exact flagship inline links
          const flagshipEnding =
            article.id === '7-timeless-handbag-styles' && block.linkedCategory
              ? FLAGSHIP_PARAGRAPH_ENDINGS[block.linkedCategory]?.afterLink
              : undefined;

          if (block.linkedCategory && block.linkedText && flagshipEnding) {
            return (
              <p key={index} className="font-body text-body-md text-on-surface-variant leading-relaxed">
                {block.text}
                <InternalLink
                  route="shop"
                  category={block.linkedCategory}
                  onNavigate={onNavigate}
                  className="text-primary underline underline-offset-4 hover:text-on-surface transition-colors"
                >
                  {block.linkedText}
                </InternalLink>
                {flagshipEnding}
              </p>
            );
          }

          if (block.linkToShop && block.shopLinkText) {
            const conclusionTail =
              article.id === '7-timeless-handbag-styles'
                ? " to explore all seven styles in AURELIA's signature romantic palette."
                : '.';
            return (
              <p key={index} className="font-body text-body-md text-on-surface-variant leading-relaxed">
                {block.text}
                <InternalLink
                  route="shop"
                  category={block.linkedCategory}
                  onNavigate={onNavigate}
                  className="text-primary underline underline-offset-4 hover:text-on-surface transition-colors"
                >
                  {block.shopLinkText}
                </InternalLink>
                {conclusionTail}
              </p>
            );
          }

          const isLeadParagraph = index === 0;
          return (
            <p
              key={index}
              className={`font-body leading-relaxed ${
                isLeadParagraph
                  ? 'text-body-lg text-on-surface'
                  : 'text-body-md text-on-surface-variant'
              } ${block.dropCap ? 'editorial-drop-cap' : ''}`}
            >
              {block.text}
            </p>
          );
        })}

        {/* Quiet Shop All 7 Silhouettes Strip */}
        <div className="mt-8 pt-8 border-t border-outline-variant/70 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="font-body text-label-sm uppercase tracking-[0.14em] text-on-surface-variant">
              Private Boutique Catalogue
            </p>
            <p className="font-headline text-[22px] text-on-surface mt-0.5">
              Explore all seven signature silhouettes in the archive
            </p>
          </div>
          <InternalLink
            route="shop"
            onNavigate={onNavigate}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-primary text-on-primary font-body text-label-md uppercase tracking-[0.14em] rounded-sm hover:bg-chocolate-brown transition-colors whitespace-nowrap shrink-0"
          >
            <span>Shop Catalogue</span>
            <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.6} />
          </InternalLink>
        </div>

        {/* Social Sharing Bar — standard share URLs using SEO-friendly share titles & descriptions */}
        <div
          className="mt-6 pt-6 border-t border-outline-variant/60 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          aria-label="Share this Journal essay"
        >
          <div>
            <p className="font-body text-label-sm uppercase tracking-[0.14em] text-on-surface-variant">
              Share This Essay
            </p>
            <p className="font-body text-[12px] text-on-surface-variant/85 mt-0.5">
              {article.shareTitle}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={`https://pinterest.com/pin/create/button/?url=${encodedUrl}&media=${encodedImageUrl}&description=${encodedDescription}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Pin "${article.shortTitle}" on Pinterest`}
              className="px-3 py-1.5 border border-outline-variant rounded-sm font-body text-[11px] uppercase tracking-[0.12em] text-on-surface hover:border-primary hover:text-primary transition-colors whitespace-nowrap"
            >
              Pinterest
            </a>
            <a
              href={`https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Share "${article.shortTitle}" on X / Twitter`}
              className="px-3 py-1.5 border border-outline-variant rounded-sm font-body text-[11px] uppercase tracking-[0.12em] text-on-surface hover:border-primary hover:text-primary transition-colors whitespace-nowrap"
            >
              X / Twitter
            </a>
            <a
              href={`https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Share "${article.shortTitle}" on Facebook`}
              className="px-3 py-1.5 border border-outline-variant rounded-sm font-body text-[11px] uppercase tracking-[0.12em] text-on-surface hover:border-primary hover:text-primary transition-colors whitespace-nowrap"
            >
              Facebook
            </a>
            <a
              href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Share "${article.shortTitle}" on LinkedIn`}
              className="px-3 py-1.5 border border-outline-variant rounded-sm font-body text-[11px] uppercase tracking-[0.12em] text-on-surface hover:border-primary hover:text-primary transition-colors whitespace-nowrap"
            >
              LinkedIn
            </a>
            <a
              href={`mailto:?subject=${encodedTitle}&body=${encodedEmailBody}`}
              aria-label="Share essay via email"
              className="inline-flex items-center gap-1 px-3 py-1.5 border border-outline-variant rounded-sm font-body text-[11px] uppercase tracking-[0.12em] text-on-surface hover:border-primary hover:text-primary transition-colors whitespace-nowrap"
            >
              <Mail className="w-3 h-3" strokeWidth={1.6} />
              <span>Email</span>
            </a>
            <button
              type="button"
              onClick={handleCopyLink}
              className={`inline-flex items-center gap-1 px-3 py-1.5 border rounded-sm font-body text-[11px] uppercase tracking-[0.12em] transition-colors whitespace-nowrap cursor-pointer ${
                copiedLink
                  ? 'bg-primary text-on-primary border-primary'
                  : 'border-outline-variant text-on-surface hover:border-primary hover:text-primary'
              }`}
            >
              {copiedLink ? (
                <>
                  <Check className="w-3 h-3" strokeWidth={2} />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Link2 className="w-3 h-3" strokeWidth={1.6} />
                  <span>Copy Link</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Related Journal Articles — faithful to Stitch 2-column grid */}
        <div className="mt-10 pt-8 border-t border-outline-variant">
          <h2 className="font-body text-label-md uppercase tracking-widest text-primary mb-6">
            Continue Reading in The Aurelia Journal
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {relatedArticles.map((rel) => (
              <InternalLink
                key={rel.id}
                route="article"
                articleId={rel.id}
                onNavigate={onNavigate}
                className="text-left p-5 bg-surface-container-low border border-outline-variant rounded-sm hover:border-primary transition-colors group block"
              >
                <span className="font-body text-label-sm uppercase tracking-widest text-primary block mb-1.5">
                  {rel.section}
                </span>
                <h3 className="font-headline text-headline-sm text-on-surface group-hover:text-primary transition-colors leading-snug">
                  {rel.shortTitle}
                </h3>
                <span className="mt-3 inline-flex items-center gap-1.5 font-body text-[12px] text-on-surface-variant">
                  <span>{rel.readTime}</span>
                  <ArrowRight className="w-3 h-3 transition-transform duration-150 group-hover:translate-x-0.5" strokeWidth={1.6} />
                </span>
              </InternalLink>
            ))}
          </div>
        </div>

        {/* H2 FAQ Section on the flagship article */}
        {article.id === '7-timeless-handbag-styles' && (
          <FaqSection onNavigate={onNavigate} compact />
        )}
      </div>
    </article>
  );
};

interface JournalIndexViewProps {
  bookmarkedIds: string[];
  onNavigate: (route: PageRoute, options?: { category?: string; articleId?: string }) => void;
  onToggleBookmark: (articleId: string) => void;
  onSelectArticle: (articleId: string) => void;
}

export const JournalIndexView: React.FC<JournalIndexViewProps> = ({
  bookmarkedIds,
  onNavigate,
  onToggleBookmark,
  onSelectArticle,
}) => {
  const [filter, setFilter] = React.useState<'All' | 'Saved'>('All');
  const visible =
    filter === 'Saved'
      ? JOURNAL_ARTICLES.filter((a) => bookmarkedIds.includes(a.id))
      : JOURNAL_ARTICLES;

  const lead = visible[0];
  const rest = visible.slice(1);

  return (
    <section className="py-14 lg:py-20 px-page-margin">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-outline-variant">
          <div>
            <p className="font-body text-label-sm uppercase tracking-[0.16em] text-primary mb-2">
              The Aurelia Journal
            </p>
            <h1 className="font-headline text-[38px] md:text-[52px] font-medium leading-[1.08] text-on-surface text-balance">
              Essays on Craft, Silhouette &amp; Quiet Dressing
            </h1>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setFilter('All')}
              className={`px-4 py-2 text-label-sm uppercase tracking-[0.12em] rounded-sm border transition-colors cursor-pointer whitespace-nowrap ${
                filter === 'All'
                  ? 'bg-primary text-on-primary border-primary'
                  : 'bg-transparent text-on-surface border-outline-variant hover:border-primary'
              }`}
            >
              All Essays ({JOURNAL_ARTICLES.length})
            </button>
            <button
              type="button"
              onClick={() => setFilter('Saved')}
              className={`px-4 py-2 text-label-sm uppercase tracking-[0.12em] rounded-sm border transition-colors cursor-pointer whitespace-nowrap ${
                filter === 'Saved'
                  ? 'bg-primary text-on-primary border-primary'
                  : 'bg-transparent text-on-surface border-outline-variant hover:border-primary'
              }`}
            >
              Saved ({bookmarkedIds.length})
            </button>
          </div>
        </div>

        {visible.length === 0 ? (
          <div className="py-20 text-center max-w-md mx-auto">
            <p className="font-headline text-[26px] text-on-surface mb-2">Your reading list is empty</p>
            <p className="font-body text-body-md text-on-surface-variant mb-6">
              Select the bookmark icon on any journal essay to keep it close for later reading.
            </p>
            <button
              type="button"
              onClick={() => setFilter('All')}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary text-on-primary text-label-md uppercase tracking-[0.14em] rounded-sm cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Return to All Essays</span>
            </button>
          </div>
        ) : (
          <div className="mt-12 space-y-14">
            {/* Lead Feature */}
            {lead && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
                <div
                  className="lg:col-span-6 aspect-[3/4] max-h-[540px] w-full overflow-hidden rounded-sm border border-outline-variant bg-surface-container-low cursor-pointer group"
                  onClick={() => onSelectArticle(lead.id)}
                >
                  <ProductMedia
                    bag={{
                      name: lead.title,
                      image: lead.heroImage,
                      imageAlt: lead.heroAlt,
                      category: 'Structured Bags',
                    }}
                    imgClassName="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                    eager
                  />
                </div>
                <div className="lg:col-span-6 flex flex-col justify-center gap-5">
                  <div className="flex items-center gap-3 text-label-sm uppercase tracking-[0.14em] text-on-surface-variant">
                    <span className="text-primary">{lead.section}</span>
                    <span aria-hidden="true">·</span>
                    <span>{lead.publishedDate}</span>
                    <span aria-hidden="true">·</span>
                    <span>{lead.readTime}</span>
                  </div>
                  <h2
                    className="font-headline text-[34px] md:text-[44px] font-medium leading-[1.12] text-on-surface hover:text-primary transition-colors cursor-pointer text-balance"
                    onClick={() => onSelectArticle(lead.id)}
                  >
                    {lead.title}
                  </h2>
                  <p className="font-body text-body-lg text-on-surface-variant leading-relaxed max-w-xl">
                    {lead.excerpt}
                  </p>
                  <div className="flex items-center gap-4 pt-2">
                    <InternalLink
                      route="article"
                      articleId={lead.id}
                      onNavigate={onNavigate}
                      className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-on-primary text-label-md uppercase tracking-[0.14em] rounded-sm hover:bg-chocolate-brown transition-colors"
                    >
                      <span>Read Essay</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </InternalLink>
                    <button
                      type="button"
                      onClick={() => onToggleBookmark(lead.id)}
                      className="inline-flex items-center gap-1.5 text-label-sm uppercase tracking-[0.12em] text-on-surface-variant hover:text-primary transition-colors cursor-pointer"
                    >
                      <Bookmark
                        className="w-4 h-4"
                        strokeWidth={1.6}
                        fill={bookmarkedIds.includes(lead.id) ? 'currentColor' : 'none'}
                      />
                      <span>{bookmarkedIds.includes(lead.id) ? 'Saved' : 'Save'}</span>
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Secondary Essays */}
            {rest.length > 0 && (
              <div className="pt-10 border-t border-outline-variant grid grid-cols-1 md:grid-cols-2 gap-10">
                {rest.map((item) => (
                  <article key={item.id} className="flex flex-col gap-4 group">
                    <div
                      className="aspect-[4/3] w-full overflow-hidden rounded-sm border border-outline-variant bg-surface-container-low cursor-pointer"
                      onClick={() => onSelectArticle(item.id)}
                    >
                      <SafeImage
                        src={item.heroImage}
                        alt={item.heroAlt}
                        fallbackTitle={item.shortTitle}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                      />
                    </div>
                    <div className="flex items-center justify-between gap-4 text-label-sm uppercase tracking-[0.14em] text-on-surface-variant">
                      <div className="flex items-center gap-2">
                        <span className="text-primary">{item.section}</span>
                        <span aria-hidden="true">·</span>
                        <span>{item.readTime}</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => onToggleBookmark(item.id)}
                        aria-label={bookmarkedIds.includes(item.id) ? 'Remove bookmark' : 'Save essay'}
                        className="text-on-surface-variant hover:text-primary transition-colors cursor-pointer"
                      >
                        <Bookmark
                          className="w-3.5 h-3.5"
                          strokeWidth={1.6}
                          fill={bookmarkedIds.includes(item.id) ? 'currentColor' : 'none'}
                        />
                      </button>
                    </div>
                    <h2
                      className="font-headline text-[28px] font-medium leading-snug text-on-surface group-hover:text-primary transition-colors cursor-pointer"
                      onClick={() => onSelectArticle(item.id)}
                    >
                      {item.title}
                    </h2>
                    <p className="font-body text-body-md text-on-surface-variant leading-relaxed">
                      {item.excerpt}
                    </p>
                    <InternalLink
                      route="article"
                      articleId={item.id}
                      onNavigate={onNavigate}
                      className="self-start inline-flex items-center gap-1.5 font-body text-label-md uppercase tracking-[0.14em] text-primary border-b border-primary pb-0.5 hover:text-chocolate-brown hover:border-chocolate-brown transition-colors mt-1"
                    >
                      <span>Continue Reading</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </InternalLink>
                  </article>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Editorial Guide & Internal Discovery Strip */}
        <div className="mt-16 pt-10 border-t border-outline-variant grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          <div className="md:col-span-5">
            <p className="font-body text-label-sm uppercase tracking-[0.16em] text-primary mb-2">
              About The Journal
            </p>
            <h2 className="font-headline text-[28px] font-medium text-on-surface leading-snug">
              Practical Notes on Silhouettes, Leather &amp; Longevity
            </h2>
          </div>
          <div className="md:col-span-7 space-y-4 font-body text-body-md text-on-surface-variant leading-relaxed">
            <p>
              The Aurelia Journal gathers reference essays written for women building a calm, enduring handbag wardrobe. Rather than chasing seasonal trends, each guide focuses on silhouette proportions, strap-drop ergonomics, hide selection, day-to-night styling transitions, and simple storage habits that preserve vegetable-tanned leather, Tuscan suede, and duchesse silk for years.
            </p>
            <p>
              Begin with our foundational overview of seven classic women’s handbag styles, compare structured top-handles with relaxed shoulder bags inside the{' '}
              <InternalLink route="shop" onNavigate={onNavigate} className="text-primary underline underline-offset-4 hover:text-on-surface">
                boutique catalogue
              </InternalLink>
              , explore seasonal colour pairings in{' '}
              <InternalLink route="collections" onNavigate={onNavigate} className="text-primary underline underline-offset-4 hover:text-on-surface">
                Collections
              </InternalLink>
              , or read more about our materials and small-batch approach on the{' '}
              <InternalLink route="about" onNavigate={onNavigate} className="text-primary underline underline-offset-4 hover:text-on-surface">
                About page
              </InternalLink>
              .
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
