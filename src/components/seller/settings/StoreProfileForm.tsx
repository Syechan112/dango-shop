import React from 'react';
import { Save } from 'lucide-react';
import { Store } from '../../../types';

interface StoreProfileFormProps {
  store: Store;
  onChange: (updated: Store) => void;
  onSubmit: (e: React.FormEvent) => void;
}

export const StoreProfileForm: React.FC<StoreProfileFormProps> = ({
  store,
  onChange,
  onSubmit,
}) => (
  <form onSubmit={onSubmit} className="space-y-4 text-xs">
    <div>
      <label className="block text-app-secondary font-semibold uppercase tracking-wider mb-1">
        Store Name
      </label>
      <input
        type="text"
        required
        value={store.name}
        onChange={(e) => onChange({ ...store, name: e.target.value })}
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
        onChange={(e) => onChange({ ...store, slug: e.target.value })}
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
        onChange={(e) => onChange({ ...store, description: e.target.value })}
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
          onChange={(e) => onChange({ ...store, phone: e.target.value })}
          className="w-full px-3 py-2 rounded-lg border border-gray-200 text-app-primary font-medium focus:outline-none focus:border-[#4A6B53]"
        />
      </div>
      <div>
        <label className="block text-app-secondary font-semibold uppercase tracking-wider mb-1">
          Store Status
        </label>
        <button
          type="button"
          onClick={() => onChange({ ...store, is_active: !store.is_active })}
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
        onChange={(e) => onChange({ ...store, address: e.target.value })}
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
);
