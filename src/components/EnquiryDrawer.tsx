import React, { useEffect } from 'react';
import { X, Plus, Minus, Trash2, ArrowRight } from 'lucide-react';
import { HANDBAGS, formatPrice } from '../data/catalog';
import { EnquiryItem } from '../types';
import { ProductMedia } from './ProductMedia';

interface EnquiryDrawerProps {
  isOpen: boolean;
  items: EnquiryItem[];
  onClose: () => void;
  onUpdateQty: (bagId: string, colorway: string, delta: number) => void;
  onRemove: (bagId: string, colorway: string) => void;
  onProceedToContact: () => void;
  onBrowseShop: () => void;
}

export const EnquiryDrawer: React.FC<EnquiryDrawerProps> = ({
  isOpen,
  items,
  onClose,
  onUpdateQty,
  onRemove,
  onProceedToContact,
  onBrowseShop,
}) => {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      window.addEventListener('keydown', onKey);
    }
    return () => {
      window.removeEventListener('keydown', onKey);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const enriched = items
    .map((item) => {
      const bag = HANDBAGS.find((b) => b.id === item.bagId);
      return bag ? { ...item, bag } : null;
    })
    .filter((entry): entry is EnquiryItem & { bag: NonNullable<(typeof HANDBAGS)[number]> } => Boolean(entry));

  const subtotal = enriched.reduce((sum, item) => sum + item.bag.price * item.quantity, 0);

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-chocolate-brown/45 backdrop-blur-[2px]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Private Enquiry List"
    >
      <div
        className="w-full max-w-md bg-surface h-full border-l border-outline-variant flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 h-20 border-b border-outline-variant flex items-center justify-between">
          <div>
            <h2 className="font-headline text-[26px] font-medium text-on-surface leading-none">
              Enquiry List
            </h2>
            <p className="font-body text-[11px] uppercase tracking-[0.14em] text-on-surface-variant mt-1 tabular-nums">
              {enriched.reduce((s, i) => s + i.quantity, 0)} selected piece
              {enriched.reduce((s, i) => s + i.quantity, 0) === 1 ? '' : 's'}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close enquiry drawer"
            className="w-10 h-10 inline-flex items-center justify-center rounded-full text-on-surface hover:bg-surface-container-low hover:text-primary transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" strokeWidth={1.6} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5">
          {enriched.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center gap-4 py-16">
              <p className="font-headline text-[26px] text-on-surface">
                Your enquiry list is empty
              </p>
              <p className="font-body text-body-sm text-on-surface-variant max-w-xs leading-relaxed">
                Select silhouettes from our catalogue to request private salon viewings, leather swatches, or current availability.
              </p>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onBrowseShop();
                }}
                className="mt-2 px-6 py-3 bg-primary text-on-primary font-body text-label-md uppercase tracking-[0.14em] rounded-sm hover:bg-chocolate-brown transition-colors cursor-pointer"
              >
                Explore Handbags
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-outline-variant/60">
              {enriched.map((item) => (
                <li key={`${item.bagId}-${item.colorway}`} className="py-5 flex gap-4">
                  <div className="w-20 h-[106px] shrink-0 overflow-hidden rounded-sm border border-outline-variant bg-surface-container-low">
                    <ProductMedia bag={item.bag} />
                  </div>
                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="font-headline text-[20px] font-medium text-on-surface leading-snug">
                          {item.bag.name}
                        </h3>
                        <button
                          type="button"
                          onClick={() => onRemove(item.bagId, item.colorway)}
                          aria-label={`Remove ${item.bag.name}`}
                          className="p-1 text-on-surface-variant hover:text-error transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" strokeWidth={1.5} />
                        </button>
                      </div>
                      <p className="font-body text-[12px] text-on-surface-variant mt-0.5">
                        {item.colorway}
                      </p>
                    </div>

                    <div className="flex items-center justify-between pt-3">
                      <div className="inline-flex items-center border border-outline-variant rounded-sm">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.bagId, item.colorway, -1)}
                          aria-label="Decrease quantity"
                          className="w-7 h-7 inline-flex items-center justify-center text-on-surface hover:text-primary cursor-pointer"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="px-2.5 text-[12px] font-medium text-on-surface tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.bagId, item.colorway, 1)}
                          aria-label="Increase quantity"
                          className="w-7 h-7 inline-flex items-center justify-center text-on-surface hover:text-primary cursor-pointer"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                      <span className="font-body text-body-sm font-medium text-on-surface tabular-nums">
                        {formatPrice(item.bag.price * item.quantity)}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {enriched.length > 0 && (
          <div className="p-6 border-t border-outline-variant bg-surface-container-low space-y-4">
            <div className="flex items-baseline justify-between">
              <span className="font-body text-label-sm uppercase tracking-[0.14em] text-on-surface-variant">
                Estimated Catalogue Value
              </span>
              <span className="font-body text-[20px] font-medium text-on-surface tabular-nums">
                {formatPrice(subtotal)}
              </span>
            </div>
            <p className="font-body text-[12px] text-on-surface-variant leading-snug">
              No payment is collected online. Our concierge confirms availability and delivery worldwide following your private enquiry.
            </p>
            <button
              type="button"
              onClick={() => {
                onClose();
                onProceedToContact();
              }}
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-primary text-on-primary font-body text-label-md uppercase tracking-[0.14em] rounded-sm hover:bg-chocolate-brown transition-colors cursor-pointer"
            >
              <span>Proceed to Private Enquiry</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
