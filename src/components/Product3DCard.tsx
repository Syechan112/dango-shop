import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Product } from '../types';
import { formatIDR, cn } from '../lib/utils';
import { Plus, Eye, Sparkles } from 'lucide-react';
import { useCartStore } from '../store/useCartStore';

interface Product3DCardProps {
  product: Product;
  onQuickView: (product: Product) => void;
}

export const Product3DCard: React.FC<Product3DCardProps> = ({ product, onQuickView }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const addItem = useCartStore((state) => state.addItem);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current || window.matchMedia('(pointer: coarse)').matches) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotX = ((y - centerY) / centerY) * -9;
    const rotY = ((x - centerX) / centerX) * 9;
    setRotateX(rotX);
    setRotateY(rotY);
  };

  const handleMouseEnter = () => {
    if (window.matchMedia('(pointer: coarse)').matches) return;
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setRotateX(0);
    setRotateY(0);
  };

  const isOutOfStock = product.stock <= 0;

  return (
    <div className="stage-perspective w-full h-full">
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        animate={{
          rotateX: isHovered ? rotateX : 0,
          rotateY: isHovered ? rotateY : 0,
          scale: isHovered ? 1.02 : 1,
        }}
        transition={{
          type: 'spring',
          stiffness: 300,
          damping: 24,
        }}
        className={cn(
          'group relative flex flex-col justify-between bg-white rounded-2xl border border-gray-200/80 p-3.5 sm:p-4 transition-shadow h-full',
          isHovered ? 'shadow-stage-3d border-[#4A6B53]/30' : 'shadow-tactile-sm'
        )}
      >
        {/* Top Image Stage with Floating Badges */}
        <div className="relative aspect-[4/3] w-full rounded-xl overflow-hidden bg-gray-50 flex items-center justify-center mb-3.5">
          <img
            src={product.image_url}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
            decoding="async"
          />

          {/* Badges */}
          <div className="absolute top-2.5 left-2.5 flex flex-col gap-1 z-10">
            {product.badge && (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold bg-[#4A6B53] text-white shadow-tactile-sm">
                <Sparkles className="w-3 h-3" />
                {product.badge}
              </span>
            )}
            {isOutOfStock && (
              <span className="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-gray-900/80 backdrop-blur-sm text-white">
                Sold Out
              </span>
            )}
          </div>
        </div>

        {/* Content details */}
        <div className="flex-1 flex flex-col justify-between">
          <div>
            <h3
              onClick={() => onQuickView(product)}
              className="text-sm sm:text-base font-semibold text-app-primary line-clamp-1 group-hover:text-[#4A6B53] transition-colors cursor-pointer"
            >
              {product.name}
            </h3>
            <p className="mt-1 text-xs text-app-secondary line-clamp-2 leading-relaxed">
              {product.description}
            </p>
          </div>

          {/* Price & Action */}
          <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between">
            <div>
              <span className="text-xs text-app-muted block">Price</span>
              <span className="text-sm sm:text-base font-semibold text-app-primary font-mono">
                {formatIDR(product.price)}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <motion.button
                type="button"
                whileTap={{ scale: 0.92 }}
                onClick={() => onQuickView(product)}
                className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg border border-gray-200 bg-white text-app-primary hover:border-[#4A6B53] hover:text-[#4A6B53] text-xs font-semibold transition-all shadow-tactile-sm"
              >
                <Eye className="w-3.5 h-3.5" />
                <span>Details</span>
              </motion.button>

              <motion.button
                type="button"
                whileTap={{ scale: 0.92 }}
                disabled={isOutOfStock}
                onClick={() => addItem(product, 1)}
                className={cn(
                  'inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold transition-all shadow-tactile-sm',
                  isOutOfStock
                    ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                    : 'bg-[#171717] hover:bg-[#4A6B53] text-white active:scale-95'
                )}
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add</span>
              </motion.button>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
