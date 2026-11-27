import React, { useRef, useState } from "react";
import { motion } from "framer-motion";
import { Product } from "../types";
import { formatIDR, cn } from "../lib/utils";
import { Plus, Eye } from "lucide-react";
import { useCartStore } from "../store/useCartStore";

interface Product3DCardProps {
  product: Product;
  onQuickView: (product: Product) => void;
}

export const Product3DCard: React.FC<Product3DCardProps> = ({
  product,
  onQuickView,
}) => {
  const cardRef = useRef<HTMLDivElement>(null);

  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const addItem = useCartStore((state) => state.addItem);

  const isOutOfStock = product.stock <= 0;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current || window.matchMedia("(pointer: coarse)").matches) {
      return;
    }

    const rect = cardRef.current.getBoundingClientRect();

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    setRotateX(((y - centerY) / centerY) * -3);
    setRotateY(((x - centerX) / centerX) * 3);
  };

  const handleMouseEnter = () => {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setRotateX(0);
    setRotateY(0);
  };

  const handleAddToCart = () => {
    if (isOutOfStock) return;
    addItem(product, 1);
  };

  return (
    <div className="stage-perspective h-full w-full">
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        animate={{
          rotateX: isHovered ? rotateX : 0,
          rotateY: isHovered ? rotateY : 0,
          scale: isHovered ? 1.01 : 1,
        }}
        transition={{
          type: "spring",
          stiffness: 280,
          damping: 25,
        }}
        className={cn(
          "group flex h-full flex-col rounded-xl border bg-white p-3.5 sm:p-4",
          "transition-shadow duration-200",
          isHovered ?
            "border-neutral-200 shadow-lg"
          : "border-neutral-200/80 shadow-sm",
        )}
      >
        {/* Product Image */}
        <button
          type="button"
          onClick={() => onQuickView(product)}
          aria-label={`View ${product.name} details`}
          className="relative mb-4 block w-full overflow-hidden rounded-lg bg-neutral-100 text-left"
        >
          <div className="aspect-[4/3] w-full">
            <img
              src={product.image_url}
              alt={product.name}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
              loading="lazy"
              decoding="async"
            />
          </div>

          {/* Product Badges */}
          {(product.badge || isOutOfStock) && (
            <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
              {product.badge && (
                <span className="rounded-full bg-white px-2.5 py-1 text-[10px] font-medium text-neutral-800 shadow-sm">
                  {product.badge}
                </span>
              )}

              {isOutOfStock && (
                <span className="rounded-full bg-neutral-900/85 px-2.5 py-1 text-[10px] font-medium text-white">
                  Sold Out
                </span>
              )}
            </div>
          )}
        </button>

        {/* Product Information */}
        <div className="flex flex-1 flex-col">
          <div className="flex-1">
            <button
              type="button"
              onClick={() => onQuickView(product)}
              className="block w-full text-left"
            >
              <h3 className="line-clamp-1 text-sm font-semibold tracking-tight text-neutral-900 transition-colors group-hover:text-[#4A6B53] sm:text-base">
                {product.name}
              </h3>
            </button>

            {product.description && (
              <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-neutral-500">
                {product.description}
              </p>
            )}
          </div>

          {/* Price and Actions */}
          <div className="mt-4 border-t border-neutral-100 pt-3.5">
            <div className="flex items-center justify-between gap-2">
              <span className="min-w-0 truncate text-sm font-semibold tabular-nums text-neutral-900 sm:text-base">
                {formatIDR(product.price)}
              </span>

              <div className="flex shrink-0 items-center gap-2">
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.96 }}
                  onClick={() => onQuickView(product)}
                  className="inline-flex h-9 items-center justify-center gap-1.5 rounded-full border border-neutral-200 px-3 text-xs font-medium text-neutral-700 transition-colors hover:border-neutral-400 hover:text-neutral-900"
                >
                  <Eye size={14} strokeWidth={1.8} />
                  <span>Details</span>
                </motion.button>

                <motion.button
                  type="button"
                  whileTap={isOutOfStock ? undefined : { scale: 0.96 }}
                  disabled={isOutOfStock}
                  onClick={handleAddToCart}
                  aria-label={`Add ${product.name} to cart`}
                  className={cn(
                    "inline-flex h-9 items-center justify-center gap-1.5 rounded-full px-3 text-xs font-medium transition-colors",
                    isOutOfStock ?
                      "cursor-not-allowed bg-neutral-100 text-neutral-400"
                    : "bg-neutral-900 text-white hover:bg-[#4A6B53]",
                  )}
                >
                  <Plus size={14} strokeWidth={2} />
                  <span>Add</span>
                </motion.button>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
