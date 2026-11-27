import React from 'react';
import { Edit2, Package, Sparkles } from 'lucide-react';
import { Category, Product } from '../../../types';
import { formatIDR } from '../../../lib/utils';

interface SellerProductsTableProps {
  products: Product[];
  categories: Category[];
  onEdit: (product: Product) => void;
}

export const SellerProductsTable: React.FC<SellerProductsTableProps> = ({
  products,
  categories,
  onEdit,
}) => (
  <div className="bg-white rounded-2xl border border-gray-200/80 shadow-tactile-sm">
    {/* MOBILE VIEW: Card List */}
    <div className="md:hidden p-3.5 space-y-3">
      {products.length === 0 ? (
        <div className="py-12 text-center">
          <div className="w-12 h-12 mx-auto rounded-2xl bg-gray-100 flex items-center justify-center mb-3">
            <Package className="w-5 h-5 text-app-muted" />
          </div>
          <p className="text-xs text-app-muted">Tidak ada produk yang cocok dengan filter.</p>
        </div>
      ) : products.map((p) => {
          const cat = categories.find((c) => c.id === p.category_id);
          return (
            <article
              key={p.id}
              className="rounded-xl border border-gray-200/80 bg-white p-3.5 space-y-2.5"
            >
              <div className="flex items-center gap-3">
                <img
                  src={p.image_url}
                  alt={p.name}
                  className="w-12 h-12 rounded-xl object-cover bg-gray-50 border border-gray-100 shrink-0"
                />
                <div className="min-w-0 flex-1">
                  <span className="text-sm font-bold text-app-primary block truncate">
                    {p.name}
                  </span>
                  {p.badge ? (
                    <span className="inline-flex items-center gap-1 text-[10px] text-[#4A6B53] font-semibold mt-0.5">
                      <Sparkles className="w-2.5 h-2.5" />
                      {p.badge}
                    </span>
                  ) : null}
                  <span className="block text-[11px] text-app-muted mt-0.5">
                    {cat ? cat.name : 'General'}
                  </span>
                </div>
                <div className="text-right shrink-0">
                  <p className="font-mono text-sm font-bold text-app-primary">
                    {formatIDR(p.price)}
                  </p>
                  <p
                    className={`font-mono text-[11px] font-semibold ${
                      p.stock <= 5 ? 'text-rose-600' : p.stock <= 15 ? 'text-orange-600' : 'text-app-muted'
                    }`}
                  >
                    {p.stock} stok
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between gap-2 pt-2.5 border-t border-gray-100">
                <span
                  className={`inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold ${
                    p.is_active
                      ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                      : 'bg-gray-100 text-gray-500 border border-gray-200'
                  }`}
                >
                  {p.is_active ? 'Active' : 'Inactive'}
                </span>
                <button
                  type="button"
                  onClick={() => onEdit(p)}
                  className="min-h-10 inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-[#171717] active:scale-[0.98] text-white text-xs font-semibold transition-all"
                >
                  <Edit2 className="w-3.5 h-3.5" />
                  <span>Edit</span>
                </button>
              </div>
            </article>
          );
        })}
    </div>

    {/* DESKTOP VIEW: Table */}
    <div className="hidden md:block p-5 overflow-x-auto">
      <table className="w-full text-left text-xs">
        <thead>
          <tr className="border-b border-gray-100 text-app-muted uppercase tracking-wider font-semibold">
            <th className="py-2.5 px-3">Item</th>
            <th className="py-2.5 px-3">Category</th>
            <th className="py-2.5 px-3">Price</th>
            <th className="py-2.5 px-3">Stock</th>
            <th className="py-2.5 px-3">Status</th>
            <th className="py-2.5 px-3 text-right">Action</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-50">
          {products.map((p) => {
            const cat = categories.find((c) => c.id === p.category_id);
            return (
              <tr key={p.id} className="hover:bg-gray-50/70 transition-colors">
                <td className="py-3 px-3">
                  <div className="flex items-center gap-3">
                    <img
                      src={p.image_url}
                      alt={p.name}
                      className="w-10 h-10 rounded-lg object-cover bg-gray-50 border border-gray-100 shrink-0"
                    />
                    <div>
                      <span className="font-semibold text-app-primary block">{p.name}</span>
                      {p.badge && (
                        <span className="inline-flex items-center gap-1 text-[10px] text-[#4A6B53] font-semibold">
                          <Sparkles className="w-2.5 h-2.5" />
                          {p.badge}
                        </span>
                      )}
                    </div>
                  </div>
                </td>
                <td className="py-3 px-3 text-app-secondary">{cat ? cat.name : 'General'}</td>
                <td className="py-3 px-3 font-mono font-bold text-app-primary">{formatIDR(p.price)}</td>
                <td className="py-3 px-3 font-mono">
                  <span
                    className={`font-semibold ${
                      p.stock <= 5 ? 'text-rose-600' : p.stock <= 15 ? 'text-orange-600' : 'text-app-primary'
                    }`}
                  >
                    {p.stock} units
                  </span>
                </td>
                <td className="py-3 px-3">
                  <span
                    className={`inline-flex items-center px-2 py-0.5 rounded text-[11px] font-semibold ${
                      p.is_active
                        ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                        : 'bg-gray-100 text-gray-500 border border-gray-200'
                    }`}
                  >
                    {p.is_active ? 'Active' : 'Inactive'}
                  </span>
                </td>
                <td className="py-3 px-3 text-right">
                  <button
                    type="button"
                    onClick={() => onEdit(p)}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-semibold border border-gray-200 text-app-secondary hover:text-app-primary hover:bg-gray-50"
                  >
                    <Edit2 className="w-3 h-3" />
                    <span>Edit</span>
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  </div>
);
