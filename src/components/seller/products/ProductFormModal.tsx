import React from 'react';
import { CustomModal } from '../../CustomModal';
import { CustomSelect } from '../../CustomSelect';
import { Category, Product } from '../../../types';

interface ProductFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  product: Partial<Product> | null;
  categories: Category[];
  onChange: (updated: Partial<Product>) => void;
  onSubmit: (e: React.FormEvent) => void;
}

// Static image assets bundled with the app (public/images/products/*).
// Only these local files are used - no external URLs.
const STATIC_PRODUCT_IMAGES = [
  { path: '/images/products/matcha-mori.webp', label: 'Matcha Mori' },
  { path: '/images/products/choco-maru.webp', label: 'Choco Maru' },
  { path: '/images/products/fuwa-chiizu.webp', label: 'Fuwa Chiizu' },
];

export const ProductFormModal: React.FC<ProductFormModalProps> = ({
  isOpen,
  onClose,
  product,
  categories,
  onChange,
  onSubmit,
}) => {
  if (!product) return null;

  return (
    <CustomModal
      isOpen={isOpen}
      onClose={onClose}
      title={product.id ? 'Edit Product' : 'Add New Product'}
      maxWidth="md"
    >
      <form onSubmit={onSubmit} className="space-y-4 text-xs">
        <div>
          <label className="block text-app-secondary font-semibold uppercase tracking-wider mb-1">
            Product Name
          </label>
          <input
            type="text"
            required
            value={product.name || ''}
            onChange={(e) => onChange({ ...product, name: e.target.value })}
            placeholder="e.g. Kinako Dango Skewer"
            className="w-full px-3 py-2 rounded-lg border border-gray-200 text-app-primary font-medium focus:outline-none focus:border-[#4A6B53]"
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-app-secondary font-semibold uppercase tracking-wider mb-1">
              Price (IDR)
            </label>
            <input
              type="number"
              required
              min={0}
              value={product.price || 0}
              onChange={(e) => onChange({ ...product, price: Number(e.target.value) })}
              className="w-full px-3 py-2 rounded-lg border border-gray-200 text-app-primary font-mono font-medium focus:outline-none focus:border-[#4A6B53]"
            />
          </div>

          <div>
            <label className="block text-app-secondary font-semibold uppercase tracking-wider mb-1">
              Stock
            </label>
            <input
              type="number"
              required
              min={0}
              value={product.stock || 0}
              onChange={(e) => onChange({ ...product, stock: Number(e.target.value) })}
              className="w-full px-3 py-2 rounded-lg border border-gray-200 text-app-primary font-mono font-medium focus:outline-none focus:border-[#4A6B53]"
            />
          </div>
        </div>

        <div>
          <label className="block text-app-secondary font-semibold uppercase tracking-wider mb-1">
            Category
          </label>
          <CustomSelect
            options={categories.map((c) => ({ value: c.id, label: c.name }))}
            value={product.category_id || categories[0]?.id || ''}
            onChange={(val) => onChange({ ...product, category_id: val })}
          />
        </div>

        <div>
          <label className="block text-app-secondary font-semibold uppercase tracking-wider mb-1">
            Description
          </label>
          <textarea
            rows={2}
            value={product.description || ''}
            onChange={(e) => onChange({ ...product, description: e.target.value })}
            placeholder="Char-grilled dango topped with..."
            className="w-full px-3 py-2 rounded-lg border border-gray-200 text-app-primary font-medium focus:outline-none focus:border-[#4A6B53]"
          />
        </div>

        <div>
          <label className="block text-app-secondary font-semibold uppercase tracking-wider mb-2">
            Pilih Foto Produk (Aset Statis Lokal)
          </label>
          <div className="grid grid-cols-3 gap-2.5">
            {STATIC_PRODUCT_IMAGES.map((img) => {
              const isSelected = (product.image_url || STATIC_PRODUCT_IMAGES[0].path) === img.path;
              return (
                <button
                  key={img.path}
                  type="button"
                  onClick={() => onChange({ ...product, image_url: img.path })}
                  className={`p-1.5 rounded-xl border text-left transition-all flex flex-col items-center gap-1.5 ${
                    isSelected
                      ? 'border-[#4A6B53] bg-emerald-50/50 ring-2 ring-[#4A6B53]/20'
                      : 'border-gray-200 hover:border-gray-300 bg-white'
                  }`}
                >
                  <img
                    src={img.path}
                    alt={img.label}
                    className="w-full h-16 object-cover rounded-lg bg-gray-100"
                  />
                  <span className={`text-[10px] font-semibold truncate max-w-full ${
                    isSelected ? 'text-[#4A6B53]' : 'text-app-muted'
                  }`}>
                    {img.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <label className="block text-app-secondary font-semibold uppercase tracking-wider mb-1">
            Highlight Badge (Optional)
          </label>
          <input
            type="text"
            value={product.badge || ''}
            onChange={(e) => onChange({ ...product, badge: e.target.value })}
            placeholder="e.g. Best Seller, Limited"
            className="w-full px-3 py-2 rounded-lg border border-gray-200 text-app-primary font-medium focus:outline-none focus:border-[#4A6B53]"
          />
        </div>

        <div className="pt-3 border-t border-gray-100 flex gap-2">
          <button
            type="button"
            onClick={onClose}
            className="flex-1 py-2 rounded-xl border border-gray-200 font-semibold text-app-secondary hover:bg-gray-50"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="flex-1 py-2 rounded-xl bg-[#171717] hover:bg-[#4A6B53] text-white font-semibold shadow-tactile-sm transition-colors"
          >
            Save Product
          </button>
        </div>
      </form>
    </CustomModal>
  );
};
