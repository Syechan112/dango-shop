import React from "react";
import { Product } from "../../types";
import { CustomModal } from "../../components/CustomModal";
import { formatIDR } from "../../lib/utils";
import { Plus, Minus, ShoppingBag } from "lucide-react";

interface QuickViewModalProps {
  quickViewProduct: Product | null;
  quickViewQty: number;
  setQuickViewQty: (qty: number) => void;
  onClose: () => void;
  onAddToCart: (product: Product, qty: number) => void;
}

export const QuickViewModal: React.FC<QuickViewModalProps> = ({
  quickViewProduct,
  quickViewQty,
  setQuickViewQty,
  onClose,
  onAddToCart,
}) => {
  const addToCart = () => {
    if (!quickViewProduct || quickViewProduct.stock <= 0) return;

    onAddToCart(quickViewProduct, quickViewQty);
    onClose();
  };

  return (
    <CustomModal
      isOpen={Boolean(quickViewProduct)}
      onClose={onClose}
      title="Product Details"
      maxWidth="md"
      disableAnimation
    >
      {quickViewProduct && (
        <div className="space-y-5">
          {/* Product Image */}
          <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-neutral-100">
            <img
              src={quickViewProduct.image_url}
              alt={quickViewProduct.name}
              className="h-full w-full object-cover"
              loading="lazy"
              decoding="async"
            />
          </div>

          {/* Product Information */}
          <div>
            <div className="flex items-start justify-between gap-4">
              <h3 className="text-lg font-semibold leading-snug tracking-tight text-neutral-900">
                {quickViewProduct.name}
              </h3>

              <span className="shrink-0 text-base font-semibold tabular-nums text-neutral-900">
                {formatIDR(quickViewProduct.price)}
              </span>
            </div>

            {quickViewProduct.description && (
              <p className="mt-2 text-sm leading-6 text-neutral-500">
                {quickViewProduct.description}
              </p>
            )}
          </div>

          {/* Quantity & Add to Cart */}
          <div className="border-t border-neutral-100 pt-5">
            <div className="flex items-center gap-3">
              <div className="flex h-12 shrink-0 items-center rounded-full border border-neutral-200">
                <button
                  type="button"
                  onClick={() => setQuickViewQty(Math.max(1, quickViewQty - 1))}
                  disabled={quickViewQty <= 1}
                  aria-label="Decrease quantity"
                  className="flex h-full w-10 items-center justify-center rounded-full text-neutral-600 transition-colors hover:text-neutral-900 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <Minus size={15} strokeWidth={1.8} />
                </button>

                <span className="w-6 text-center text-sm font-medium tabular-nums text-neutral-900">
                  {quickViewQty}
                </span>

                <button
                  type="button"
                  onClick={() =>
                    setQuickViewQty(
                      Math.min(quickViewProduct.stock, quickViewQty + 1),
                    )
                  }
                  disabled={quickViewQty >= quickViewProduct.stock}
                  aria-label="Increase quantity"
                  className="flex h-full w-10 items-center justify-center rounded-full text-neutral-600 transition-colors hover:text-neutral-900 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <Plus size={15} strokeWidth={1.8} />
                </button>
              </div>

              <button
                type="button"
                onClick={addToCart}
                disabled={quickViewProduct.stock <= 0}
                className="flex h-12 min-w-0 flex-1 items-center justify-center gap-2 rounded-full bg-neutral-900 px-4 text-sm font-medium text-white transition-colors hover:bg-neutral-700 disabled:cursor-not-allowed disabled:bg-neutral-300"
              >
                <ShoppingBag size={16} strokeWidth={1.8} />

                <span className="truncate">
                  {quickViewProduct.stock <= 0 ?
                    "Out of stock"
                  : `Add to cart · ${formatIDR(
                      quickViewProduct.price * quickViewQty,
                    )}`
                  }
                </span>
              </button>
            </div>
          </div>
        </div>
      )}
    </CustomModal>
  );
};
