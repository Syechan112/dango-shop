import React from 'react';
import { QrCode, Download, Copy, Check } from 'lucide-react';

interface StoreQrCardProps {
  catalogUrl: string;
  qrCodeUrl: string;
  copied: boolean;
  onCopy: () => void;
}

export const StoreQrCard: React.FC<StoreQrCardProps> = ({
  catalogUrl,
  qrCodeUrl,
  copied,
  onCopy,
}) => (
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
        onClick={onCopy}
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
);
