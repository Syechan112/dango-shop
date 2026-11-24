import React from 'react';
import { Product } from '../../types';
import { CustomModal } from '../../components/CustomModal';
import { formatIDR } from '../../lib/utils';
import { Check, Plus, Minus } from 'lucide-react';
import { motion } from 'framer-motion';

interface QuickViewModalProps {
  quickViewProduct: Product | null;
  selectedVariant: string;
  setSelectedVariant: (variant: string) => void;
  quickViewQty: number;
  setQuickViewQty: (qty: number) => void;
  onClose: () => void;
  onAddToCart: (product: Product, qty: number, variant?: string) => void;
}

export const QuickViewModal: React.FC<QuickViewModalProps> = ({
  quickViewProduct,
  selectedVariant,
  setSelectedVariant,
  quickViewQty,
  setQuickViewQty,
  onClose,
  onAddToCart,
}) => {
  const addToCart = () => {
    if (!quickViewProduct) return;
    onAddToCart(quickViewProduct, quickViewQty, selectedVariant || undefined);
    onClose();
  };

  return (
    <CustomModal isOpen={Boolean(quickViewProduct)} onClose={onClose} title="Product Details" maxWidth="md">
      {quickViewProduct && (
        <div className="space-y-4">
          <div className="aspect-[4/3] rounded-xl overflow-hidden bg-gray-50 border border-gray-100">
            <img
              src={quickViewProduct.image_url}
              alt={quickViewProduct.name}
              className="w-full h-full object-cover"
              loading="lazy"
              decoding="async"
            />
          </div>

          <div>
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-app-primary">{quickViewProduct.name}</h3>
              <span className="text-base font-mono font-bold text-[#4A6B53]">
                {formatIDR(quickViewProduct.price)}
              </span>
            </div>
            <p className="mt-2 text-xs text-app-secondary leading-relaxed">
              {quickViewProduct.description}
            </p>
          </div>

          {quickViewProduct.sweetness_level && quickViewProduct.sweetness_level.length > 0 && (
            <div>
              <label className="block text-xs font-semibold text-app-secondary uppercase tracking-wider mb-2">
                Select Preference
              </label>
              <div className="flex flex-wrap gap-2">
                {quickViewProduct.sweetness_level.map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setSelectedVariant(opt)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors flex items-center gap-1.5 ${
                      selectedVariant === opt
                        ? 'border-[#4A6B53] bg-[#4A6B53]/10 text-[#4A6B53]'
                        : 'border-gray-200 text-app-secondary hover:border-gray-300'
                    }`}
                  >
                    {selectedVariant === opt && <Check className="w-3.5 h-3.5 text-[#4A6B53]" />}
                    <span>{opt}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="pt-4 border-t border-gray-100 flex items-center justify-between gap-4">
            <div className="flex items-center border border-gray-200 rounded-lg p-0.5 bg-gray-50">
              <button
                type="button"
                onClick={() => setQuickViewQty(Math.max(1, quickViewQty - 1))}
                className="p-2 rounded text-app-secondary hover:text-app-primary hover:bg-white transition-colors"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <span className="w-8 text-center text-sm font-mono font-semibold text-app-primary">
                {quickViewQty}
              </span>
              <button
                type="button"
                onClick={() => setQuickViewQty(Math.min(quickViewProduct.stock, quickViewQty + 1))}
                className="p-2 rounded text-app-secondary hover:text-app-primary hover:bg-white transition-colors"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>

            <motion.button
              type="button"
              whileTap={{ scale: 0.98 }}
              onClick={addToCart}
              className="flex-1 py-2.5 rounded-xl bg-[#171717] hover:bg-[#4A6B53] text-white font-semibold text-xs sm:text-sm transition-colors shadow-tactile-sm"
            >
              Add {quickViewQty} to Order • {formatIDR(quickViewProduct.price * quickViewQty)}
            </motion.button>
          </div>
        </div>
      )}
    </CustomModal>
  );
};
