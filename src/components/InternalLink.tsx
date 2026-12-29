import React from 'react';
import { HandbagCategory, PageRoute } from '../types';

export function categoryToSlug(category: HandbagCategory): string {
  return category.toLowerCase().replace(/\s+/g, '-');
}

export function buildRouteHref(
  route: PageRoute,
  options?: { category?: HandbagCategory | 'All'; articleId?: string }
): string {
  if (route === 'home') {
    return '/home';
  }
  if (route === 'shop') {
    return options?.category && options.category !== 'All'
      ? `/shop#${categoryToSlug(options.category)}`
      : '/shop';
  }
  if (route === 'article') {
    const id = options?.articleId || '7-timeless-handbag-styles';
    if (id === '7-timeless-handbag-styles') {
      return '/';
    }
    return `/article/${encodeURIComponent(id)}`;
  }
  return `/${route}`;
}

interface InternalLinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  route: PageRoute;
  category?: HandbagCategory | 'All';
  articleId?: string;
  onNavigate: (route: PageRoute, options?: { category?: string; articleId?: string }) => void;
  children: React.ReactNode;
}

/**
 * Semantic internal anchor link (`<a href="/...">`) using clean, crawlable paths
 * while preserving instant SPA navigation on normal left clicks.
 */
export const InternalLink: React.FC<InternalLinkProps> = ({
  route,
  category,
  articleId,
  onNavigate,
  onClick,
  children,
  ...rest
}) => {
  const href = buildRouteHref(route, { category, articleId });

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (onClick) onClick(e);
    if (
      e.defaultPrevented ||
      e.button !== 0 ||
      e.metaKey ||
      e.ctrlKey ||
      e.shiftKey ||
      e.altKey
    ) {
      return;
    }
    e.preventDefault();
    onNavigate(route, { category, articleId });
  };

  return (
    <a href={href} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
};
