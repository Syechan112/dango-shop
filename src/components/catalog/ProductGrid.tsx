import React from 'react';
import { Product } from '../../types';
import { Product3DCard } from '../Product3DCard';

interface ProductGridProps {
  products: Product[];
  onQuickView: (product: Product) => void;
}

export const ProductGrid: React.FC<ProductGridProps> = ({ products, onQuickView }) => {
  if (products.length === 0) {
    return (
      <div className="bg-white rounded-2xl border border-gray-200/80 p-12 text-center text-app-muted">
        <span className="text-4xl block mb-2">🍡</span>
        <p className="font-semibold text-app-primary">No products found</p>
        <p className="text-xs text-app-secondary mt-1">Try another category or search term.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
      {products.map((product) => (
        <Product3DCard key={product.id} product={product} onQuickView={onQuickView} />
      ))}
    </div>
  );
};
