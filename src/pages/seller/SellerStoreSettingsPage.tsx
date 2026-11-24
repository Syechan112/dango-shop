import React, { useEffect, useState } from 'react';
import { SellerSidebar } from '../../components/SellerSidebar';
import { SellerHeader } from '../../components/SellerHeader';
import { api } from '../../lib/api';
import { Store } from '../../types';
import { Store as StoreIcon, QrCode, Download, Copy, Check, Save } from 'lucide-react';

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

      <div className="flex-1 flex flex-col min-w-0">
        <SellerHeader
          title="Store Settings"
          subtitle="Configure store information, availability, and customer catalog QR code"
        />

        <main className="p-6 lg:p-8 space-y-6 w-full flex-1">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Store Information Form (design-dango.md Section 11) */}
            <div className="md:col-span-2 bg-white rounded-2xl border border-gray-200/80 p-6 shadow-tactile-sm">
              <h3 className="text-sm font-bold text-app-primary mb-4 pb-2 border-b border-gray-100">
                Store Profile & Information
              </h3>

              {saved && (
                <div className="p-3 mb-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold flex items-center gap-2">
                  <Check className="w-4 h-4" />
                  <span>Store profile saved successfully!</span>
                </div>
              )}

              <form onSubmit={handleSave} className="space-y-4 text-xs">
                <div>
                  <label className="block text-app-secondary font-semibold uppercase tracking-wider mb-1">
                    Store Name
                  </label>
                  <input
                    type="text"
                    required
                    value={store.name}
                    onChange={(e) => setStore({ ...store, name: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg border border-gray-200 text-app-primary font-medium focus:outline-none focus:border-[#4A6B53]"
                  />
                </div>

                <div>
                  <label className="block text-app-secondary font-semibold uppercase tracking-wider mb-1">
                    Store URL Slug
                  </label>
                  <input
                    type="text"
                    required
                    value={store.slug}
                    onChange={(e) => setStore({ ...store, slug: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg border border-gray-200 font-mono text-app-primary font-medium focus:outline-none focus:border-[#4A6B53]"
                  />
                </div>

                <div>
                  <label className="block text-app-secondary font-semibold uppercase tracking-wider mb-1">
                    Store Description
                  </label>
                  <textarea
                    rows={3}
                    value={store.description}
                    onChange={(e) => setStore({ ...store, description: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg border border-gray-200 text-app-primary font-medium focus:outline-none focus:border-[#4A6B53]"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-app-secondary font-semibold uppercase tracking-wider mb-1">
                      Phone Number
                    </label>
                    <input
                      type="text"
                      value={store.phone}
                      onChange={(e) => setStore({ ...store, phone: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg border border-gray-200 text-app-primary font-medium focus:outline-none focus:border-[#4A6B53]"
                    />
                  </div>
                  <div>
                    <label className="block text-app-secondary font-semibold uppercase tracking-wider mb-1">
                      Store Status
                    </label>
                    <button
                      type="button"
                      onClick={() => setStore({ ...store, is_active: !store.is_active })}
                      className={`w-full py-2 px-3 rounded-lg border text-xs font-semibold transition-colors ${
                        store.is_active
                          ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                          : 'bg-rose-50 text-rose-700 border-rose-200'
                      }`}
                    >
                      {store.is_active ? 'Store Open (Active)' : 'Store Closed (Paused)'}
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-app-secondary font-semibold uppercase tracking-wider mb-1">
                    Physical Address
                  </label>
                  <input
                    type="text"
                    value={store.address}
                    onChange={(e) => setStore({ ...store, address: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg border border-gray-200 text-app-primary font-medium focus:outline-none focus:border-[#4A6B53]"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#171717] hover:bg-[#4A6B53] text-white font-semibold shadow-tactile-sm transition-colors"
                  >
                    <Save className="w-4 h-4" />
                    <span>Save Changes</span>
                  </button>
                </div>
              </form>
            </div>

            {/* Store QR Code Generator Section (design-dango.md Section 11) */}
            <div className="bg-white rounded-2xl border border-gray-200/80 p-6 shadow-tactile-sm flex flex-col justify-between">
              <div>
                <h3 className="text-sm font-bold text-app-primary mb-1">Store QR Standee</h3>
                <p className="text-xs text-app-secondary mb-4">
                  Print this QR Code for tables or store counter to let guests order directly.
                </p>

                <div className="w-48 h-48 mx-auto p-3 bg-white rounded-2xl border border-gray-200 shadow-tactile-sm flex items-center justify-center mb-4">
                  <img
                    src={qrCodeUrl}
                    alt="Store QR Code"
                    className="w-full h-full object-contain"
                  />
                </div>

                <div className="text-center font-mono text-xs text-app-secondary truncate mb-4">
                  {catalogUrl}
                </div>
              </div>

              <div className="space-y-2">
                <button
                  type="button"
                  onClick={handleCopy}
                  className="w-full flex items-center justify-center gap-2 py-2 rounded-xl border border-gray-200 text-xs font-semibold text-app-primary hover:bg-gray-50 transition-colors"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? 'Link Copied' : 'Copy Catalog Link'}</span>
                </button>

                <a
                  href={qrCodeUrl}
                  download="maison-dango-qr.png"
                  target="_blank"
                  rel="noreferrer"
                  className="w-full flex items-center justify-center gap-2 py-2 rounded-xl bg-[#171717] hover:bg-[#4A6B53] text-white text-xs font-semibold shadow-tactile-sm transition-colors"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download QR Image</span>
                </a>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};
