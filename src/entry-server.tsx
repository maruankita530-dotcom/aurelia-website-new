import React from 'react';
import { renderToString } from 'react-dom/server';
import { JOURNAL_ARTICLES } from './data/catalog';
import {
  buildPageJsonLd,
  getPageSeoMeta,
  PRERENDER_ROUTES,
  SITE_URL,
} from './data/seo';
import { PageRoute } from './types';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomeView } from './components/HomeView';
import { ShopView } from './components/ShopView';
import { CollectionsView } from './components/CollectionsView';
import { AboutView } from './components/AboutView';
import { JournalArticleView, JournalIndexView } from './components/JournalView';
import { ContactView } from './components/ContactView';

export { PRERENDER_ROUTES, SITE_URL };

const noop = () => {};

function renderView(route: PageRoute, articleId?: string): React.ReactElement {
  const currentArticle =
    JOURNAL_ARTICLES.find((a) => a.id === articleId) || JOURNAL_ARTICLES[0];

  if (route === 'home') {
    return (
      <HomeView
        onNavigate={noop}
        onOpenArticle={noop}
        onBrowseShop={noop}
        onOpenCollections={noop}
        onOpenAbout={noop}
        onOpenContact={noop}
        onInspectBag={noop}
      />
    );
  }
  if (route === 'shop') {
    return (
      <ShopView
        selectedCategory="All"
        onNavigate={noop}
        onSelectCategory={noop}
        onInspectBag={noop}
        onAddToEnquiry={noop}
      />
    );
  }
  if (route === 'collections') {
    return (
      <CollectionsView
        onNavigate={noop}
        onBrowseCategory={noop}
        onInspectBag={noop}
      />
    );
  }
  if (route === 'about') {
    return (
      <AboutView
        onNavigate={noop}
        onOpenContact={noop}
        onOpenArticle={noop}
      />
    );
  }
  if (route === 'journal') {
    return (
      <JournalIndexView
        bookmarkedIds={[]}
        onNavigate={noop}
        onToggleBookmark={noop}
        onSelectArticle={noop}
      />
    );
  }
  if (route === 'contact') {
    return (
      <ContactView
        enquiryItems={[]}
        submittedEnquiries={[]}
        onNavigate={noop}
        onRemoveItem={noop}
        onBrowseShop={noop}
        onSubmitEnquiry={noop}
      />
    );
  }
  return (
    <JournalArticleView
      article={currentArticle}
      isBookmarked={false}
      onNavigate={noop}
      onToggleBookmark={noop}
      onOpenJournalIndex={noop}
      onSelectArticle={noop}
      onBrowseCategory={noop}
      onInspectBag={noop}
    />
  );
}

export function renderRoute(route: PageRoute, articleId?: string) {
  const html = renderToString(
    <div className="min-h-screen flex flex-col bg-surface text-on-surface font-body">
      <Header
        currentRoute={route}
        enquiryCount={0}
        readingProgress={route === 'article' ? 0 : undefined}
        onNavigate={noop}
        onOpenSearch={noop}
        onOpenEnquiry={noop}
      />
      <main className="flex-1">{renderView(route, articleId)}</main>
      <Footer onNavigate={noop} />
    </div>
  );

  const meta = getPageSeoMeta(route, { category: 'All', articleId });
  const jsonLd = buildPageJsonLd(route, { category: 'All', articleId });

  return { html, meta, jsonLd };
}
