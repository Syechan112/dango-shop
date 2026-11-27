import React, { useEffect, useState } from 'react';
import { SellerSidebar } from '../../components/SellerSidebar';
import { SellerHeader } from '../../components/SellerHeader';
import { api } from '../../lib/api';
import { Store } from '../../types';
import { Check } from 'lucide-react';
import { StoreQrCard } from '../../components/seller/settings/StoreQrCard';
import { StoreProfileForm } from '../../components/seller/settings/StoreProfileForm';

export const SellerStoreSettingsPage: React.FC = () => {
  const [store, setStore] = useState<Store | null>(null);
  const [copied, setCopied] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    async function loadStore() {
      const data = await api.getStoreBySlug('maison-dango');
      setStore(data);
    }
    loadStore();
  }, []);

  const catalogUrl = `${window.location.origin}/`;
  const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=350x350&data=${encodeURIComponent(
    catalogUrl
  )}`;

  const handleCopy = () => {
    navigator.clipboard.writeText(catalogUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!store) return;
    await api.updateStore(store);
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  if (!store) return null;

  return (
    <div className="min-h-screen bg-[#F3F4F6] flex">
      <SellerSidebar />
      <div className="flex-1 flex flex-col min-w-0 overflow-x-clip">
        <SellerHeader
          title="Store Settings"
          subtitle="Configure store information, availability, and customer catalog QR code"
        />
        <main className="p-4 sm:p-6 lg:p-8 space-y-4 sm:space-y-6 w-full flex-1">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
            <div className="md:col-span-2 bg-white rounded-2xl border border-gray-200/80 p-4 sm:p-6 shadow-tactile-sm">
              <h3 className="text-sm font-bold text-app-primary mb-4 pb-2 border-b border-gray-100">
                Store Profile & Information
              </h3>

              {saved && (
                <div className="p-3 mb-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold flex items-center gap-2">
                  <Check className="w-4 h-4" />
                  <span>Store profile saved successfully!</span>
                </div>
              )}

              <StoreProfileForm store={store} onChange={setStore} onSubmit={handleSave} />
            </div>

            <StoreQrCard
              catalogUrl={catalogUrl}
              qrCodeUrl={qrCodeUrl}
              copied={copied}
              onCopy={handleCopy}
            />
          </div>
        </main>
      </div>
    </div>
  );
};
