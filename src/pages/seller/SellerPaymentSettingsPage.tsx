import React, { useEffect, useState } from 'react';
import { SellerSidebar } from '../../components/SellerSidebar';
import { SellerHeader } from '../../components/SellerHeader';
import { api } from '../../lib/api';
import { Store } from '../../types';
import { QrCode, Clock, ShieldCheck, Save, Check } from 'lucide-react';

export const SellerPaymentSettingsPage: React.FC = () => {
  const [store, setStore] = useState<Store | null>(null);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    async function loadStore() {
      const data = await api.getStoreBySlug('maison-dango');
      setStore(data);
    }
    loadStore();
  }, []);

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
          title="Payment & QRIS Settings"
          subtitle="Configure physical QRIS merchant details and payment expiration timeouts"
        />

        <main className="p-4 sm:p-6 lg:p-8 space-y-4 sm:space-y-6 w-full flex-1">
          <div className="bg-white rounded-2xl border border-gray-200/80 p-4 sm:p-6 shadow-tactile-sm">
            <h3 className="text-sm font-bold text-app-primary mb-4 pb-2 border-b border-gray-100 flex items-center gap-2">
              <QrCode className="w-4 h-4 text-[#4A6B53]" />
              <span>Physical QRIS Configuration</span>
            </h3>

            {saved && (
              <div className="p-3 mb-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold flex items-center gap-2">
                <Check className="w-4 h-4" />
                <span>Payment settings saved successfully!</span>
              </div>
            )}

            <form onSubmit={handleSave} className="space-y-4 text-xs">
              <div>
                <label className="block text-app-secondary font-semibold uppercase tracking-wider mb-1">
                  QRIS Static Code / Image URL
                </label>
                <input
                  type="text"
                  required
                  value={store.qris_image_url}
                  onChange={(e) => setStore({ ...store, qris_image_url: e.target.value })}
                  placeholder="https://..."
                  className="w-full px-3 py-2 rounded-lg border border-gray-200 text-app-primary font-mono focus:outline-none focus:border-[#4A6B53]"
                />
                <span className="text-[11px] text-app-muted mt-1 block">
                  This QR code image is displayed to customers on the payment instructions screen.
                </span>
              </div>

              <div>
                <label className="block text-app-secondary font-semibold uppercase tracking-wider mb-1">
                  Payment Expiration Timeout (Minutes)
                </label>
                <input
                  type="number"
                  min={5}
                  max={60}
                  value={store.payment_expiry_minutes || 15}
                  onChange={(e) =>
                    setStore({ ...store, payment_expiry_minutes: Number(e.target.value) })
                  }
                  className="w-full max-w-xs px-3 py-2 rounded-lg border border-gray-200 text-app-primary font-mono font-medium focus:outline-none focus:border-[#4A6B53]"
                />
                <span className="text-[11px] text-app-muted mt-1 block">
                  Recommended default: 15 minutes before unverified orders expire and release reserved stock.
                </span>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#171717] hover:bg-[#4A6B53] text-white font-semibold shadow-tactile-sm transition-colors"
                >
                  <Save className="w-4 h-4" />
                  <span>Update Payment Settings</span>
                </button>
              </div>
            </form>
          </div>
        </main>
      </div>
    </div>
  );
};
