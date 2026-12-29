import React, { useState } from 'react';
import { Handbag } from '../types';

interface ProductMediaProps {
  bag: Pick<Handbag, 'name' | 'image' | 'imageAlt' | 'plateCode' | 'category'>;
  className?: string;
  imgClassName?: string;
  eager?: boolean;
}

/**
 * Renders either a generated editorial handbag photograph (with graceful CSS/SVG fallback)
 * or the bespoke archival monograph plate illustration for The Céleste Tote.
 */
export const ProductMedia: React.FC<ProductMediaProps> = ({
  bag,
  className = '',
  imgClassName = 'w-full h-full object-cover',
  eager = false,
}) => {
  const [hasError, setHasError] = useState(false);

  if (!bag.image || hasError) {
    return (
      <div
        className={`linen-plate w-full h-full flex flex-col items-center justify-between p-6 text-on-surface relative select-none ${className}`}
        role="img"
        aria-label={bag.imageAlt}
      >
        {/* Top monograph index */}
        <div className="w-full flex items-center justify-between text-[11px] uppercase tracking-[0.16em] text-on-surface-variant border-b border-outline-variant/60 pb-2.5">
          <span>{bag.plateCode || 'ARCHIVE PLATE'}</span>
          <span>{bag.category}</span>
        </div>

        {/* Fine architectural line drawing of The Céleste Linen & Saddle Tote */}
        <svg
          viewBox="0 0 260 280"
          className="w-4/5 max-w-[230px] h-auto text-on-surface/85"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          {/* Back handle */}
          <path
            d="M94 114 C94 56, 166 56, 166 114"
            strokeWidth="1.2"
            strokeDasharray="3 3"
            className="text-on-surface-variant/60"
          />
          {/* Front rolled bridle leather handle */}
          <path d="M84 116 C84 44, 176 44, 176 116" strokeWidth="2.1" className="text-chocolate-brown" />
          <path d="M90 116 C90 52, 170 52, 170 116" strokeWidth="0.9" className="text-chocolate-brown/70" />

          {/* Main trapezoidal linen body */}
          <path
            d="M42 114 L218 114 L204 234 C203.2 240 198 244 192 244 L68 244 C62 244 56.8 240 56 234 Z"
            fill="#F5EFE7"
            fillOpacity="0.65"
            strokeWidth="1.4"
            className="text-chocolate-brown"
          />

          {/* Top saddle leather collar */}
          <path d="M42 114 L218 114 L215.8 132 L44.2 132 Z" fill="#4A332B" fillOpacity="0.14" strokeWidth="1" />

          {/* Vertical bridle leather framing straps */}
          <path d="M80 114 L86 244 L96 244 L92 114 Z" fill="#4A332B" fillOpacity="0.18" strokeWidth="1" />
          <path d="M180 114 L174 244 L164 244 L168 114 Z" fill="#4A332B" fillOpacity="0.18" strokeWidth="1" />

          {/* Leather base reinforcement band */}
          <path
            d="M57.5 224 L202.5 224 L204 234 C203.2 240 198 244 192 244 L68 244 C62 244 56.8 240 56 234 Z"
            fill="#4A332B"
            fillOpacity="0.16"
            strokeWidth="1"
          />

          {/* Subtle saddle-stitch dashes */}
          <path d="M48 128 L212 128" strokeWidth="0.7" strokeDasharray="2 3" className="text-primary/70" />
          <path d="M62 228 L198 228" strokeWidth="0.7" strokeDasharray="2 3" className="text-primary/70" />

          {/* Antique brass collar studs */}
          <circle cx="86" cy="123" r="2.2" fill="#632C3B" stroke="none" />
          <circle cx="174" cy="123" r="2.2" fill="#632C3B" stroke="none" />

          {/* Dimension guide lines */}
          <path d="M42 260 L218 260" strokeWidth="0.6" className="text-outline/70" />
          <path d="M42 256 L42 264 M218 256 L218 264" strokeWidth="0.6" className="text-outline/70" />
          <text
            x="130"
            y="273"
            textAnchor="middle"
            fill="#5A4139"
            stroke="none"
            fontSize="8.5"
            letterSpacing="1.6"
          >
            41 × 30 × 15 CM
          </text>
        </svg>

        {/* Bottom plate caption */}
        <div className="w-full text-center border-t border-outline-variant/60 pt-2.5">
          <p className="font-headline italic text-[15px] text-on-surface leading-snug">
            {bag.name}
          </p>
          <p className="text-[11px] text-on-surface-variant tracking-wide mt-0.5">
            Belgian Flax &amp; Bridle Leather Study
          </p>
        </div>
      </div>
    );
  }

  return (
    <img
      src={bag.image}
      alt={bag.imageAlt}
      width={896}
      height={1200}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      fetchPriority={eager ? 'high' : undefined}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={imgClassName}
    />
  );
};

interface SafeImageProps {
  src?: string;
  alt: string;
  fallbackTitle?: string;
  className?: string;
  eager?: boolean;
}

/**
 * Renders an editorial photograph with a styled Aurelia linen fallback if the asset fails to load.
 */
export const SafeImage: React.FC<SafeImageProps> = ({
  src,
  alt,
  fallbackTitle,
  className = 'w-full h-full object-cover',
  eager = false,
}) => {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        className="linen-plate w-full h-full flex flex-col items-center justify-center p-6 text-center text-on-surface"
        role="img"
        aria-label={alt}
      >
        <p className="font-wordmark text-[36px] text-primary leading-none mb-2">Aurelia</p>
        <p className="font-headline italic text-[18px] text-on-surface max-w-xs">
          {fallbackTitle || alt}
        </p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      width={896}
      height={1200}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      fetchPriority={eager ? 'high' : undefined}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
};

