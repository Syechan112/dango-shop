import React from "react";
import { Minus, Plus, Trash2 } from "lucide-react";
import { CartItem } from "../../types";
import { formatIDR } from "../../lib/utils";

interface CartItemsListProps {
  items: CartItem[];
  onRemove: (productId: string) => void;
  onUpdateQuantity: (productId: string, quantity: number) => void;
}

export const CartItemsList: React.FC<CartItemsListProps> = ({
  items,
  onRemove,
  onUpdateQuantity,
}) => {
  if (items.length === 0) {
    return (
      <div className="flex h-full min-h-[280px] flex-col items-center justify-center text-center">
        <ShoppingBagEmpty />
        <p className="mt-4 text-sm font-medium text-app-primary">
          Your cart is empty
        </p>
        <p className="mt-1 text-xs text-app-muted">
          Add something you love to get started.
        </p>
      </div>
    );
  }

  return (
    <div className="divide-y divide-gray-100">
      {items.map((item) => (
        <div
          key={`${item.product.id}-${item.variant_note || ""}`}
          className="flex gap-4 py-4 first:pt-0"
        >
          <div className="h-[72px] w-[72px] shrink-0 overflow-hidden rounded-lg bg-gray-50">
            <img
              src={item.product.image_url}
              alt={item.product.name}
              className="h-full w-full object-cover"
              loading="lazy"
            />
          </div>

          <div className="flex min-w-0 flex-1 flex-col justify-between">
            <div>
              <div className="flex items-start justify-between gap-2">
                <h4 className="truncate text-sm font-medium text-app-primary">
                  {item.product.name}
                </h4>

                <button
                  type="button"
                  onClick={() => onRemove(item.product.id)}
                  aria-label={`Remove ${item.product.name}`}
                  className="shrink-0 p-1 text-app-muted transition-colors hover:text-red-500"
                >
                  <Trash2 size={15} strokeWidth={1.7} />
                </button>
              </div>

              {item.variant_note && (
                <p className="mt-1 text-xs text-app-secondary">
                  {item.variant_note}
                </p>
              )}
            </div>

            <div className="mt-3 flex items-center justify-between gap-3">
              <span className="text-sm font-semibold text-app-primary">
                {formatIDR(item.product.price * item.quantity)}
              </span>

              <div className="flex h-8 items-center rounded-md border border-gray-200">
                <button
                  type="button"
                  onClick={() =>
                    onUpdateQuantity(item.product.id, item.quantity - 1)
                  }
                  aria-label={`Decrease ${item.product.name} quantity`}
                  className="flex h-full w-8 items-center justify-center text-app-secondary transition-colors hover:bg-gray-50 hover:text-app-primary"
                >
                  <Minus size={13} strokeWidth={1.8} />
                </button>

                <span className="w-7 text-center text-xs font-medium tabular-nums text-app-primary">
                  {item.quantity}
                </span>

                <button
                  type="button"
                  onClick={() =>
                    onUpdateQuantity(item.product.id, item.quantity + 1)
                  }
                  aria-label={`Increase ${item.product.name} quantity`}
                  className="flex h-full w-8 items-center justify-center text-app-secondary transition-colors hover:bg-gray-50 hover:text-app-primary"
                >
                  <Plus size={13} strokeWidth={1.8} />
                </button>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

const ShoppingBagEmpty: React.FC = () => (
  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-gray-50 text-app-muted">
    <span className="text-2xl">🍡</span>
  </div>
);
