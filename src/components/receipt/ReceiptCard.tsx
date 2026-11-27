import React, { forwardRef } from "react";
import { Order, Store } from "../../types";
import { formatIDR } from "../../lib/utils";

interface ReceiptCardProps {
  order: Order;
  store: Store;
}

const BARCODE_WIDTHS = [
  2, 1, 3, 1, 2, 1, 1, 3, 2, 1, 2, 3, 1, 1, 2, 1, 3, 2, 1, 2, 1, 3, 1, 2, 1, 1,
  2,
];

export const ReceiptCard = forwardRef<HTMLDivElement, ReceiptCardProps>(
  ({ order, store }, ref) => (
    <div
      ref={ref}
      data-receipt-card="true"
      className="relative w-full max-w-[380px] bg-white rounded-2xl border border-gray-200/80 px-5 py-6 shadow-tactile-lg text-app-primary"
    >
      {/* Header Toko */}
      <div className="text-center pb-5 border-b border-dashed border-gray-200">
        <h1 className="text-base font-bold tracking-tight text-app-primary">
          {store.name || "Maison Dango"}
        </h1>

        {store.address && (
          <p className="text-xs text-app-secondary mt-1 leading-relaxed max-w-xs mx-auto">
            {store.address}
          </p>
        )}

        {store.phone && (
          <p className="text-[11px] font-mono text-app-muted mt-0.5">
            Telp: {store.phone}
          </p>
        )}
      </div>

      {/* Metadata Transaksi */}
      <div className="py-4 border-b border-gray-100 text-xs space-y-2">
        <div className="flex items-baseline gap-4">
          <span className="shrink-0 text-app-muted">No. Pesanan</span>
          <span className="min-w-0 flex-1 text-right font-mono font-bold text-app-primary break-words">
            {order.order_number}
          </span>
        </div>

        <div className="flex items-baseline gap-4">
          <span className="shrink-0 text-app-muted">Waktu</span>
          <span className="min-w-0 flex-1 text-right font-mono text-app-primary break-words">
            {new Date(order.created_at).toLocaleString("id-ID", {
              day: "numeric",
              month: "short",
              year: "numeric",
              hour: "2-digit",
              minute: "2-digit",
            })}
          </span>
        </div>

        <div className="flex items-baseline gap-4">
          <span className="shrink-0 text-app-muted">Pemesan</span>
          <span className="min-w-0 flex-1 text-right font-semibold text-app-primary break-words">
            {order.customer_name}
          </span>
        </div>

        <div className="flex items-baseline gap-4">
          <span className="shrink-0 text-app-muted">Metode Bayar</span>
          <span className="min-w-0 flex-1 text-right text-app-primary break-words">
            QRIS (Terverifikasi)
          </span>
        </div>
      </div>

      {/* Daftar Item */}
      <div className="py-4 border-b border-dashed border-gray-200 space-y-3">
        {order.items?.map((it) => (
          <div
            key={it.id}
            className="flex items-start justify-between gap-3 text-xs"
          >
            <div className="flex-1 min-w-0 pr-2">
              <span className="font-semibold text-app-primary block break-words">
                {it.product_name}
              </span>
              <span className="text-[11px] text-app-muted font-mono block mt-0.5">
                {it.quantity} × {formatIDR(it.unit_price)}
              </span>
              {it.variant_note && (
                <span className="text-[11px] text-app-secondary block mt-0.5 break-words">
                  Catatan: {it.variant_note}
                </span>
              )}
            </div>
            <span className="font-mono font-semibold text-app-primary tabular-nums shrink-0 pt-0.5">
              {formatIDR(it.subtotal)}
            </span>
          </div>
        ))}
      </div>

      {/* Rincian Total + Overlay Stempel Lunas */}
      <div className="relative py-4 border-b border-gray-100 space-y-2 text-xs">
        <div className="flex justify-between">
          <span className="text-app-secondary">Subtotal</span>
          <span className="font-mono text-app-primary tabular-nums">
            {formatIDR(order.total_amount)}
          </span>
        </div>

        <div className="flex justify-between">
          <span className="text-app-secondary">Pajak & Biaya Layanan</span>
          <span className="font-mono text-app-muted">Termasuk</span>
        </div>

        {/* Baris Total Dibayar dengan Stempel Overlay di Lapisan Teratas */}
        <div className="relative pt-3 mt-1 flex items-baseline justify-between border-t border-gray-100">
          {/* Stempel Hijau Overlay */}
          <div
            data-receipt-stamp="true"
            aria-hidden="true"
            className="pointer-events-none absolute right-6 -top-2.5 z-10 -rotate-6 select-none"
            style={{ opacity: 0.75 }}
          >
            <div className="rounded-md border-2 border-[#4A6B53] px-3.5 py-1 text-center shadow-[inset_0_0_0_1.5px_rgba(74,107,83,0.45)]">
              <span className="block border-b border-[#4A6B53]/50 pb-0.5 mb-0.5 text-[7px] font-mono font-bold uppercase tracking-[0.22em] text-[#4A6B53]">
                Struk Resmi
              </span>
              <span className="block text-xs font-mono font-black uppercase tracking-[0.24em] leading-none text-[#4A6B53]">
                LUNAS
              </span>
            </div>
          </div>

          <span className="text-sm font-bold text-app-primary">
            Total Dibayar
          </span>
          <span className="font-mono text-base sm:text-lg font-bold text-[#4A6B53] tabular-nums">
            {formatIDR(order.total_amount)}
          </span>
        </div>
      </div>

      {/* Footer & Token Verifikasi */}
      <div className="text-center pt-5">
        <p className="text-xs font-semibold text-app-primary">
          Terima kasih telah memesan di {store.name || "Maison Dango"}!
        </p>
        <p className="text-[11px] text-app-muted mt-0.5">
          Simpan struk digital ini sebagai bukti pembayaran yang sah.
        </p>

        {/* Visual Barcode */}
        <div
          aria-hidden="true"
          className="mt-5 flex items-center justify-center gap-[2px] h-7 opacity-40"
        >
          {BARCODE_WIDTHS.map((width, idx) => (
            <span
              key={idx}
              style={{ width: `${width}px` }}
              className="h-full bg-neutral-900 rounded-[0.5px]"
            />
          ))}
        </div>

        <span className="text-[10px] font-mono tracking-wider text-app-muted block mt-1.5 break-all">
          {order.tracking_token}
        </span>
      </div>
    </div>
  ),
);

ReceiptCard.displayName = "ReceiptCard";
