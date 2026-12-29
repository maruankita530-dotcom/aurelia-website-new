import React, { useState, useEffect } from 'react';
import { X, Check, ArrowRight } from 'lucide-react';
import { Handbag } from '../types';
import { formatPrice } from '../data/catalog';
import { ProductMedia } from './ProductMedia';

interface ProductDetailModalProps {
  bag: Handbag | null;
  onClose: () => void;
  onAddToEnquiry: (bag: Handbag, colorway: string) => void;
  onProceedToEnquire: (bag: Handbag, colorway: string) => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  bag,
  onClose,
  onAddToEnquiry,
  onProceedToEnquire,
}) => {
  const [selectedColor, setSelectedColor] = useState('');
  const [addedConfirm, setAddedConfirm] = useState(false);

  useEffect(() => {
    if (bag) {
      setSelectedColor(bag.colorways[0]?.name || '');
      setAddedConfirm(false);
    }
  }, [bag]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (bag) {
      window.addEventListener('keydown', onKey);
    }
    return () => {
      window.removeEventListener('keydown', onKey);
    };
  }, [bag, onClose]);

  if (!bag) return null;

  const handleAdd = () => {
    onAddToEnquiry(bag, selectedColor);
    setAddedConfirm(true);
    setTimeout(() => setAddedConfirm(false), 1800);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-chocolate-brown/50 backdrop-blur-[2px]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdp-modal-title"
    >
      <div
        className="relative bg-surface border border-outline-variant rounded-sm max-w-4xl w-full max-h-[90vh] overflow-y-auto grid grid-cols-1 md:grid-cols-2"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product detail"
          className="absolute top-4 right-4 z-10 inline-flex items-center justify-center w-9 h-9 rounded-full bg-surface/90 border border-outline-variant text-on-surface hover:text-primary transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" strokeWidth={1.6} />
        </button>

        {/* Left 3:4 Portrait */}
        <div className="aspect-[3/4] md:aspect-auto md:min-h-[540px] bg-surface-container-low border-b md:border-b-0 md:border-r border-outline-variant overflow-hidden">
          <ProductMedia bag={bag} eager />
        </div>

        {/* Right Contiguous Details & Enquiry Module */}
        <div className="p-6 sm:p-8 flex flex-col justify-between gap-6">
          <div className="space-y-4">
            <div className="flex items-center gap-2 font-body text-label-sm uppercase tracking-[0.14em] text-on-surface-variant">
              <span className="text-primary">{bag.category}</span>
              <span aria-hidden="true">·</span>
              <span>{bag.collection}</span>
            </div>

            <div>
              <h2
                id="pdp-modal-title"
                className="font-headline text-[30px] sm:text-[34px] font-medium leading-[1.12] text-on-surface"
              >
                {bag.name}
              </h2>
              <p className="font-body text-body-sm text-on-surface-variant italic mt-1">
                {bag.subtitle}
              </p>
            </div>

            <div className="flex items-baseline justify-between border-y border-outline-variant/60 py-3">
              <span className="font-body text-[20px] font-medium text-on-surface tabular-nums">
                {formatPrice(bag.price)}
              </span>
              <span className="font-body text-[12px] uppercase tracking-[0.12em] text-primary">
                {bag.availability}
              </span>
            </div>

            <p className="font-body text-body-md text-on-surface-variant leading-relaxed">
              {bag.description}
            </p>

            {/* Colorway Selection */}
            <div className="pt-1">
              <p className="font-body text-label-sm uppercase tracking-[0.12em] text-on-surface-variant mb-2.5">
                Leather Tone: <span className="text-on-surface">{selectedColor}</span>
              </p>
              <div className="flex items-center gap-3">
                {bag.colorways.map((swatch) => {
                  const active = selectedColor === swatch.name;
                  return (
                    <button
                      key={swatch.name}
                      type="button"
                      onClick={() => setSelectedColor(swatch.name)}
                      aria-label={swatch.name}
                      title={swatch.name}
                      className={`w-8 h-8 rounded-full transition-all cursor-pointer p-0.5 border ${
                        active ? 'border-primary scale-105' : 'border-outline-variant hover:border-on-surface'
                      }`}
                    >
                      <span
                        className="block w-full h-full rounded-full border border-chocolate-brown/15"
                        style={{ backgroundColor: swatch.hex }}
                      />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Atelier Specifications */}
            <dl className="pt-2 divide-y divide-outline-variant/50 border-t border-outline-variant/60 text-body-sm">
              <div className="py-2 flex justify-between gap-4">
                <dt className="text-on-surface-variant">Material</dt>
                <dd className="text-on-surface text-right">{bag.material}</dd>
              </div>
              <div className="py-2 flex justify-between gap-4">
                <dt className="text-on-surface-variant">Dimensions</dt>
                <dd className="text-on-surface text-right tabular-nums">{bag.dimensions}</dd>
              </div>
              <div className="py-2 flex justify-between gap-4">
                <dt className="text-on-surface-variant">Strap Drop</dt>
                <dd className="text-on-surface text-right">{bag.strapDrop}</dd>
              </div>
              <div className="py-2 flex justify-between gap-4">
                <dt className="text-on-surface-variant">Weight</dt>
                <dd className="text-on-surface text-right tabular-nums">{bag.weight}</dd>
              </div>
              <div className="py-2 flex justify-between gap-4">
                <dt className="text-on-surface-variant">Provenance</dt>
                <dd className="text-on-surface text-right">{bag.origin}</dd>
              </div>
            </dl>
          </div>

          <div className="flex flex-col gap-2.5 pt-2">
            <button
              type="button"
              onClick={handleAdd}
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 bg-primary text-on-primary font-body text-label-md uppercase tracking-[0.14em] rounded-sm hover:bg-chocolate-brown transition-colors cursor-pointer"
            >
              {addedConfirm ? (
                <>
                  <Check className="w-4 h-4" strokeWidth={1.8} />
                  <span>Added to Enquiry List</span>
                </>
              ) : (
                <span>Add to Enquiry List</span>
              )}
            </button>
            <button
              type="button"
              onClick={() => onProceedToEnquire(bag, selectedColor)}
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 border border-outline-variant text-on-surface font-body text-label-md uppercase tracking-[0.14em] rounded-sm hover:border-primary hover:text-primary transition-colors cursor-pointer"
            >
              <span>Book Private Enquiry</span>
              <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.6} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
