import React from 'react';
import { Sparkles, MapPin, Phone } from 'lucide-react';
import { Store } from '../../types';

interface CatalogHeroProps {
  store: Store;
}

export const CatalogHero: React.FC<CatalogHeroProps> = ({ store }) => {
  return (
    <section className="relative overflow-hidden bg-white border-b border-[#E5E5E5] pt-8 pb-10 px-4">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="max-w-xl text-center md:text-left">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#4A6B53]/10 text-[#4A6B53] mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            Charcoal Grilled Kyoto Mochi & Ceremonial Matcha
          </span>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-app-primary tracking-tight leading-tight">
            Authentic Kyoto Dango, Handcrafted Fresh Daily.
          </h1>
          <p className="mt-3 text-xs sm:text-sm text-app-secondary leading-relaxed">
            Order directly via your smartphone without signing up. Select your favorites, pay via
            merchant QRIS, and receive an instant digital receipt.
          </p>

          <div className="mt-5 flex flex-wrap items-center justify-center md:justify-start gap-4 text-xs text-app-muted">
            <span className="flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-[#4A6B53]" />
              {store.address}
            </span>
            <span className="flex items-center gap-1">
              <Phone className="w-3.5 h-3.5 text-[#4A6B53]" />
              {store.phone}
            </span>
          </div>
        </div>

        <div className="relative w-full max-w-sm aspect-[4/3] rounded-2xl overflow-hidden shadow-stage-3d border border-gray-100 group">
          <img
            src="/images/products/matcha-mori.webp"
            alt="Maison Dango Showcase"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent flex items-end p-4">
            <div className="text-white">
              <span className="text-[11px] font-mono uppercase tracking-widest text-[#E9F1EC]">
                Chef's Special Selection
              </span>
              <p className="text-sm font-semibold">Artisan Matcha Mori Dango</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
