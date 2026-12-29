import React from 'react';
import { HandbagCategory, PageRoute } from '../types';

export function buildRouteHref(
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

interface InternalLinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  route: PageRoute;
  category?: HandbagCategory | 'All';
  articleId?: string;
  onNavigate: (route: PageRoute, options?: { category?: string; articleId?: string }) => void;
  children: React.ReactNode;
}

/**
 * Semantic internal anchor link (`<a href="#/...">`) preserving SPA navigation
 * on normal left clicks while supporting keyboard navigation, right-click, and
 * open-in-new-tab behavior.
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
