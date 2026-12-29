import React, { useState, useEffect, useCallback } from 'react';
import { HANDBAGS, HANDBAG_CATEGORIES, JOURNAL_ARTICLES } from './data/catalog';
import { getPageSeoMeta, updateDocumentSeo } from './data/seo';
import { EnquiryItem, Handbag, HandbagCategory, PageRoute, SubmittedEnquiry } from './types';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { JournalArticleView, JournalIndexView } from './components/JournalView';
import { HomeView } from './components/HomeView';
import { ShopView } from './components/ShopView';
import { CollectionsView } from './components/CollectionsView';
import { AboutView } from './components/AboutView';
import { ContactView } from './components/ContactView';
import { ProductDetailModal } from './components/ProductDetailModal';
import { SearchOverlay } from './components/SearchOverlay';
import { EnquiryDrawer } from './components/EnquiryDrawer';

const STORAGE_ENQUIRY_KEY = 'aurelia_enquiry_list_v1';
const STORAGE_BOOKMARKS_KEY = 'aurelia_journal_bookmarks_v1';
const STORAGE_SUBMITTED_KEY = 'aurelia_submitted_enquiries_v1';

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function parseHashState(): {
  route: PageRoute;
  articleId: string;
  category: HandbagCategory | 'All';
} {
  const fallback = {
    route: 'article' as PageRoute,
    articleId: '7-timeless-handbag-styles',
    category: 'All' as HandbagCategory | 'All',
  };
  if (typeof window === 'undefined') return fallback;
  const raw = window.location.hash.replace(/^#\/?/, '').trim();
  if (!raw) return fallback;

  const [segment, paramRaw] = raw.split('/');
  const param = paramRaw ? decodeURIComponent(paramRaw) : '';

  if (segment === 'home') return { ...fallback, route: 'home' };
  if (segment === 'collections') return { ...fallback, route: 'collections' };
  if (segment === 'about') return { ...fallback, route: 'about' };
  if (segment === 'journal') return { ...fallback, route: 'journal' };
  if (segment === 'contact') return { ...fallback, route: 'contact' };
  if (segment === 'shop') {
    const validCat = HANDBAG_CATEGORIES.find(
      (c) => c.toLowerCase() === param.toLowerCase()
    );
    return { ...fallback, route: 'shop', category: validCat || 'All' };
  }
  if (segment === 'article') {
    const validArticle = JOURNAL_ARTICLES.find(
      (a) => a.id === param || a.slug === param
    );
    return {
      ...fallback,
      route: 'article',
      articleId: validArticle ? validArticle.id : fallback.articleId,
    };
  }
  return fallback;
}

function buildHash(
  route: PageRoute,
  options?: { category?: HandbagCategory | 'All'; articleId?: string }
): string {
  if (route === 'shop') {
    return options?.category && options.category !== 'All'
      ? `#/shop/${encodeURIComponent(options.category)}`
      : '#/shop';
  }
  if (route === 'article') {
    return `#/article/${encodeURIComponent(options?.articleId || '7-timeless-handbag-styles')}`;
  }
  return `#/${route}`;
}

export default function App() {
  const initialHash = parseHashState();
  // Default view (empty hash) faithfully opens the Stitch-exported flagship Journal article
  const [route, setRoute] = useState<PageRoute>(initialHash.route);
  const [activeArticleId, setActiveArticleId] = useState<string>(initialHash.articleId);
  const [shopCategory, setShopCategory] = useState<HandbagCategory | 'All'>(initialHash.category);
  const [inspectedBag, setInspectedBag] = useState<Handbag | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [enquiryDrawerOpen, setEnquiryDrawerOpen] = useState(false);
  const [readingProgress, setReadingProgress] = useState(0);

  const [enquiryItems, setEnquiryItems] = useState<EnquiryItem[]>(() =>
    readJson<EnquiryItem[]>(STORAGE_ENQUIRY_KEY, [])
  );
  const [bookmarkedIds, setBookmarkedIds] = useState<string[]>(() =>
    readJson<string[]>(STORAGE_BOOKMARKS_KEY, [])
  );
  const [submittedEnquiries, setSubmittedEnquiries] = useState<SubmittedEnquiry[]>(() =>
    readJson<SubmittedEnquiry[]>(STORAGE_SUBMITTED_KEY, [])
  );

  // Sync localStorage state
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_ENQUIRY_KEY, JSON.stringify(enquiryItems));
    } catch {
      // ignore storage quota errors
    }
  }, [enquiryItems]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_BOOKMARKS_KEY, JSON.stringify(bookmarkedIds));
    } catch {
      // ignore storage quota errors
    }
  }, [bookmarkedIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_SUBMITTED_KEY, JSON.stringify(submittedEnquiries));
    } catch {
      // ignore storage quota errors
    }
  }, [submittedEnquiries]);

  // Track subtle reading progress bar on Article view
  useEffect(() => {
    if (route !== 'article') {
      setReadingProgress(0);
      return;
    }
    const handleScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setReadingProgress(0);
        return;
      }
      setReadingProgress(Math.min(1, Math.max(0, window.scrollY / docHeight)));
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [route, activeArticleId]);

  // Dynamically sync title, meta description, OpenGraph, Twitter tags, and canonical URL per active view
  useEffect(() => {
    const seoMeta = getPageSeoMeta(route, {
      category: shopCategory,
      articleId: activeArticleId,
    });
    updateDocumentSeo(seoMeta);
  }, [route, activeArticleId, shopCategory]);

  // Sync browser back/forward hash navigation
  useEffect(() => {
    const syncFromHash = () => {
      const parsed = parseHashState();
      setRoute(parsed.route);
      setActiveArticleId(parsed.articleId);
      setShopCategory(parsed.category);
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', syncFromHash);
    window.addEventListener('popstate', syncFromHash);
    return () => {
      window.removeEventListener('hashchange', syncFromHash);
      window.removeEventListener('popstate', syncFromHash);
    };
  }, []);

  // Centralized body scroll lock when any modal/drawer/overlay is open
  useEffect(() => {
    const anyOverlayOpen = Boolean(inspectedBag) || searchOpen || enquiryDrawerOpen;
    document.body.style.overflow = anyOverlayOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [inspectedBag, searchOpen, enquiryDrawerOpen]);

  const navigate = useCallback(
    (nextRoute: PageRoute, options?: { category?: string; articleId?: string }) => {
      const resolvedCategory =
        nextRoute === 'shop'
          ? ((options?.category as HandbagCategory) || 'All')
          : shopCategory;
      const resolvedArticleId =
        nextRoute === 'article' && options?.articleId
          ? options.articleId
          : activeArticleId;

      if (nextRoute === 'shop') {
        setShopCategory(resolvedCategory);
      }
      if (nextRoute === 'article' && options?.articleId) {
        setActiveArticleId(resolvedArticleId);
      }
      setRoute(nextRoute);
      const nextHash = buildHash(nextRoute, {
        category: resolvedCategory,
        articleId: resolvedArticleId,
      });
      if (window.location.hash !== nextHash) {
        window.history.pushState(null, '', nextHash);
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [shopCategory, activeArticleId]
  );

  const handleSelectShopCategory = useCallback((category: HandbagCategory | 'All') => {
    setShopCategory(category);
    const nextHash = buildHash('shop', { category });
    if (window.location.hash !== nextHash) {
      window.history.replaceState(null, '', nextHash);
    }
  }, []);

  const handleAddToEnquiry = useCallback((bag: Handbag, colorway: string) => {
    const chosenTone = colorway || bag.colorways[0]?.name || 'Standard';
    setEnquiryItems((prev) => {
      const idx = prev.findIndex((i) => i.bagId === bag.id && i.colorway === chosenTone);
      if (idx >= 0) {
        return prev.map((entry, i) =>
          i === idx ? { ...entry, quantity: entry.quantity + 1 } : entry
        );
      }
      return [...prev, { bagId: bag.id, colorway: chosenTone, quantity: 1 }];
    });
  }, []);

  const handleUpdateQty = useCallback((bagId: string, colorway: string, delta: number) => {
    setEnquiryItems((prev) =>
      prev
        .map((item) =>
          item.bagId === bagId && item.colorway === colorway
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }, []);

  const handleRemoveItem = useCallback((bagId: string, colorway: string) => {
    setEnquiryItems((prev) =>
      prev.filter((item) => !(item.bagId === bagId && item.colorway === colorway))
    );
  }, []);

  const handleToggleBookmark = useCallback((articleId: string) => {
    setBookmarkedIds((prev) =>
      prev.includes(articleId) ? prev.filter((id) => id !== articleId) : [...prev, articleId]
    );
  }, []);

  const handleInspectBagById = useCallback((bagId: string) => {
    const found = HANDBAGS.find((b) => b.id === bagId);
    if (found) setInspectedBag(found);
  }, []);

  const handleSubmitEnquiry = useCallback((record: SubmittedEnquiry) => {
    setSubmittedEnquiries((prev) => [record, ...prev]);
    setEnquiryItems([]);
  }, []);

  const totalEnquiryCount = enquiryItems.reduce((sum, item) => sum + item.quantity, 0);
  const currentArticle =
    JOURNAL_ARTICLES.find((a) => a.id === activeArticleId) || JOURNAL_ARTICLES[0];

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface font-body">
      <Header
        currentRoute={route}
        enquiryCount={totalEnquiryCount}
        readingProgress={route === 'article' ? readingProgress : undefined}
        onNavigate={navigate}
        onOpenSearch={() => setSearchOpen(true)}
        onOpenEnquiry={() => setEnquiryDrawerOpen(true)}
      />

      <main className="flex-1">
        {route === 'home' && (
          <HomeView
            onNavigate={navigate}
            onOpenArticle={(articleId) => navigate('article', { articleId })}
            onBrowseShop={(category) => navigate('shop', { category })}
            onOpenCollections={() => navigate('collections')}
            onOpenAbout={() => navigate('about')}
            onOpenContact={() => navigate('contact')}
            onInspectBag={setInspectedBag}
          />
        )}

        {route === 'article' && (
          <JournalArticleView
            article={currentArticle}
            isBookmarked={bookmarkedIds.includes(currentArticle.id)}
            onNavigate={navigate}
            onToggleBookmark={handleToggleBookmark}
            onOpenJournalIndex={() => navigate('journal')}
            onSelectArticle={(articleId) => navigate('article', { articleId })}
            onBrowseCategory={(category) => navigate('shop', { category })}
            onInspectBag={handleInspectBagById}
          />
        )}

        {route === 'journal' && (
          <JournalIndexView
            bookmarkedIds={bookmarkedIds}
            onNavigate={navigate}
            onToggleBookmark={handleToggleBookmark}
            onSelectArticle={(articleId) => navigate('article', { articleId })}
          />
        )}

        {route === 'shop' && (
          <ShopView
            selectedCategory={shopCategory}
            onNavigate={navigate}
            onSelectCategory={handleSelectShopCategory}
            onInspectBag={setInspectedBag}
            onAddToEnquiry={handleAddToEnquiry}
          />
        )}

        {route === 'collections' && (
          <CollectionsView
            onNavigate={navigate}
            onBrowseCategory={(category) => navigate('shop', { category })}
            onInspectBag={setInspectedBag}
          />
        )}

        {route === 'about' && (
          <AboutView
            onNavigate={navigate}
            onOpenContact={() => navigate('contact')}
            onOpenArticle={(articleId) => navigate('article', { articleId })}
          />
        )}

        {route === 'contact' && (
          <ContactView
            enquiryItems={enquiryItems}
            submittedEnquiries={submittedEnquiries}
            onNavigate={navigate}
            onRemoveItem={handleRemoveItem}
            onBrowseShop={() => navigate('shop')}
            onSubmitEnquiry={handleSubmitEnquiry}
          />
        )}
      </main>

      <Footer onNavigate={navigate} />

      <ProductDetailModal
        bag={inspectedBag}
        onClose={() => setInspectedBag(null)}
        onAddToEnquiry={handleAddToEnquiry}
        onProceedToEnquire={(bag, colorway) => {
          handleAddToEnquiry(bag, colorway);
          setInspectedBag(null);
          navigate('contact');
        }}
      />

      <SearchOverlay
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        onInspectBag={setInspectedBag}
        onOpenArticle={(articleId) => navigate('article', { articleId })}
      />

      <EnquiryDrawer
        isOpen={enquiryDrawerOpen}
        items={enquiryItems}
        onClose={() => setEnquiryDrawerOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemove={handleRemoveItem}
        onProceedToContact={() => navigate('contact')}
        onBrowseShop={() => navigate('shop')}
      />
    </div>
  );
}
