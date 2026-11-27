import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, Package } from 'lucide-react';
import { useCartStore } from '../store/useCartStore';
import { getProgress } from '../components/tracking/trackingHelpers';
import { TrackingHeader } from '../components/tracking/TrackingHeader';
import { TrackingJourneyIntro } from '../components/tracking/TrackingJourneyIntro';
import { TrackingTimeline } from '../components/tracking/TrackingTimeline';
import { TrackingItemList } from '../components/tracking/TrackingItemList';
import { TrackingSidebar } from '../components/tracking/TrackingSidebar';
import { OrderTrackingSkeleton } from '../components/ui/PageSkeletons';
import { useLiveOrder } from '../components/tracking/useLiveOrder';

export const OrderTrackingPage: React.FC = () => {
  const navigate = useNavigate();
  const { addItem } = useCartStore();
  const { order, isRefreshing, hasError, refresh } = useLiveOrder();

  const [isReordering, setIsReordering] = useState(false);

  const handleOrderAgain = async () => {
    if (!order || !order.items?.length) return;
    setIsReordering(true);
    try {
      order.items.forEach((item) => {
        addItem({
          id: item.product_id,
          store_id: order.store_id,
          category_id: '',
          name: item.product_name,
          slug: '',
          description: '',
          price: item.unit_price,
          stock: 999,
          image_url: item.image_url || '',
          is_active: true,
          created_at: '',
          updated_at: '',
        }, item.quantity, item.variant_note);
      });
      navigate('/');
    } finally {
      setIsReordering(false);
    }
  };

  if (!order) {
    if (hasError) return (
      <main className="min-h-screen bg-[#F8F8F6] flex items-center justify-center px-5">
        <div className="w-full max-w-sm text-center">
          <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-full bg-white border border-[#EAEAE5]">
            <Package className="w-6 h-6 text-[#77776F]" />
          </div>
          <h2 className="text-lg font-semibold tracking-tight text-[#22251F]">Order not found</h2>
          <p className="mt-2 text-sm leading-6 text-[#85857D]">Check your tracking link.</p>
          <Link to="/" className="inline-flex items-center gap-2 mt-6 text-sm font-semibold text-[#52745B] hover:text-[#354D3B]">
            <ArrowLeft className="w-4 h-4" /> Back to catalog
          </Link>
        </div>
      </main>
    );
    return <OrderTrackingSkeleton />;
  }

  const isReceiptAccessible = ['verified', 'paid', 'completed'].includes(order.payment_status) || ['paid', 'completed'].includes(order.order_status);
  const progress = getProgress(order.order_status);
  const totalItems = order.items?.reduce((t, i) => t + i.quantity, 0) || 0;

  return (
    <main className="min-h-screen bg-[#F8F8F6] text-[#22251F]">
      <div className="mx-auto max-w-5xl px-5 py-7 sm:px-8 sm:py-10 lg:py-14">
        <TrackingHeader showPaymentButton paymentToken={order.tracking_token} />
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-8 lg:gap-12">
          <div className="min-w-0 space-y-9">
            <TrackingJourneyIntro order={order} progress={progress} totalItems={totalItems} isRefreshing={isRefreshing} onRefresh={refresh} />
            <TrackingTimeline order={order} />
            <TrackingItemList items={order.items || []} />
          </div>
          <TrackingSidebar order={order} totalItems={totalItems} isReceiptAccessible={isReceiptAccessible} isReordering={isReordering} onOrderAgain={handleOrderAgain} />
        </div>
      </div>
    </main>
  );
};