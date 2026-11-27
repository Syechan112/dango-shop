import React from "react";
import { Sparkles, MapPin, Phone, Clock } from "lucide-react";
import { Store } from "../../types";

interface CatalogHeroProps {
  store: Store;
}

export const CatalogHero: React.FC<CatalogHeroProps> = ({ store }) => {
  return (
    <section className="relative overflow-hidden bg-white border-b border-[#E5E5E5] pt-24 sm:pt-28 pb-10 sm:pb-12 px-4">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8 lg:gap-12">
        {/* Kanan: Showcase Image */}
        <div className="relative w-full max-w-md md:max-w-sm aspect-[16/10] md:aspect-[4/3] rounded-2xl overflow-hidden shadow-stage-3d border border-gray-100 group shrink-0">
          <img
            src="/images/products/matcha-mori.webp"
            alt="Maison Dango Showcase"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent flex items-end p-4">
            <div className="text-white">
              <span className="text-[10px] sm:text-[11px] font-mono uppercase tracking-widest text-[#E9F1EC]">
                Menu Andalan
              </span>
              <p className="text-sm font-semibold mt-0.5">
                Artisan Matcha Mori Dango
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
