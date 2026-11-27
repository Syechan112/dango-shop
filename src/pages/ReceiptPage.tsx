import React, { useEffect, useRef, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Order, Store } from "../types";
import { api } from "../lib/api";
import {
  Printer,
  Share2,
  ArrowLeft,
  Download,
  Check,
  Loader2,
} from "lucide-react";
import { ReceiptCard } from "../components/receipt/ReceiptCard";
import { ReceiptSkeleton } from "../components/ui/PageSkeletons";

export const ReceiptPage: React.FC = () => {
  const { token } = useParams<{ token: string }>();
  const [order, setOrder] = useState<Order | null>(null);
  const [store, setStore] = useState<Store | null>(null);
  const [copied, setCopied] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    async function loadData() {
      if (!token) return;
      const [ord, st] = await Promise.all([
        api.getOrderByToken(token),
        api.getStoreBySlug("maison-dango"),
      ]);
      setOrder(ord);
      setStore(st);
    }
    loadData();
  }, [token]);

  if (!order || !store) {
    return <ReceiptSkeleton />;
  }

  const handlePrint = () => {
    window.print();
  };

  const handleShare = async () => {
    const shareUrl = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({
          title: `Struk Pesanan ${order.order_number} - ${store.name}`,
          url: shareUrl,
        });
        return;
      } catch {
        // Fallback ke copy clipboard jika dialog dibatalkan
      }
    }
    await navigator.clipboard.writeText(shareUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = async () => {
    if (!cardRef.current) return;
    setIsDownloading(true);
    try {
      const { default: html2canvas } = await import("html2canvas");
      const canvas = await html2canvas(cardRef.current, {
        scale: 2,
        useCORS: true,
        backgroundColor: "#ffffff",
        logging: false,
        onclone: (clonedDocument) => {
          const stamp = clonedDocument.querySelector(
            '[data-receipt-stamp="true"]',
          ) as HTMLElement | null;
          if (stamp) {
            stamp.style.transform = "none";
            stamp.style.top = "0px";
            stamp.style.right = "12px";
          }
        },
      });
      const link = document.createElement("a");
      link.download = `struk-${order.order_number}.png`;
      link.href = canvas.toDataURL("image/png");
      link.click();
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <main className="min-h-[100dvh] bg-[#F3F4F6] py-6 sm:py-10 px-4 flex flex-col items-center">
      <div className="w-full max-w-md flex flex-col items-center">
        {/* Top Bar Ringkas */}
        <header className="w-full mb-5 flex items-center justify-between gap-3 no-print">
          <Link
            to={`/order/track/${order.tracking_token}`}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-white border border-gray-200/80 text-xs font-semibold text-app-secondary hover:text-app-primary hover:border-gray-300 active:scale-95 transition-all shadow-xs"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Kembali</span>
          </Link>

          <button
            type="button"
            onClick={handlePrint}
            aria-label="Cetak struk"
            title="Cetak struk"
            className="w-9 h-9 rounded-full bg-white border border-gray-200/80 flex items-center justify-center text-app-secondary hover:text-app-primary hover:border-gray-300 active:scale-95 transition-all shadow-xs cursor-pointer"
          >
            <Printer className="w-4 h-4" />
          </button>
        </header>

        {/* Kartu Struk Digital */}
        <ReceiptCard ref={cardRef} order={order} store={store} />

        {/* Bar Tombol Aksi di Bawah Struk */}
        <div className="w-full mt-5 grid grid-cols-2 gap-2.5 no-print">
          <button
            type="button"
            onClick={handleShare}
            className="inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl border border-gray-200/90 bg-white hover:bg-gray-50 active:scale-[0.99] text-xs font-semibold text-app-primary shadow-tactile-sm transition-all cursor-pointer"
          >
            {copied ?
              <>
                <Check className="w-4 h-4 text-[#4A6B53]" />
                <span className="text-[#4A6B53]">Tautan Tersalin</span>
              </>
            : <>
                <Share2 className="w-4 h-4 text-app-secondary" />
                <span>Bagikan</span>
              </>
            }
          </button>

          <button
            type="button"
            onClick={handleDownload}
            disabled={isDownloading}
            className="inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#171717] hover:bg-[#4A6B53] active:scale-[0.99] text-white text-xs font-semibold shadow-tactile-sm transition-all disabled:opacity-50 cursor-pointer"
          >
            {isDownloading ?
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Menyimpan...</span>
              </>
            : <>
                <Download className="w-4 h-4" />
                <span>Unduh Struk</span>
              </>
            }
          </button>
        </div>
      </div>
    </main>
  );
};
