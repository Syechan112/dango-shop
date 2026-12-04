import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { PageSkeleton } from './components/ui/PageSkeletons';
import { RoleRoute } from './components/auth/RoleRoute';

const CheckoutPage = lazy(() => import('./pages/CheckoutPage').then((m) => ({ default: m.CheckoutPage })));
const PaymentInstructionsPage = lazy(() =>
  import('./pages/PaymentInstructionsPage').then((m) => ({ default: m.PaymentInstructionsPage }))
);
const OrderTrackingPage = lazy(() =>
  import('./pages/OrderTrackingPage').then((m) => ({ default: m.OrderTrackingPage }))
);
const TrackOrdersPage = lazy(() =>
  import('./pages/TrackOrdersPage').then((m) => ({ default: m.TrackOrdersPage }))
);
const ReceiptPage = lazy(() =>
  import('./pages/ReceiptPage').then((m) => ({ default: m.ReceiptPage }))
);
const SellerLoginPage = lazy(() =>
  import('./pages/seller/SellerLoginPage').then((m) => ({ default: m.SellerLoginPage }))
);
const SellerOverviewPage = lazy(() =>
  import('./pages/seller/SellerOverviewPage').then((m) => ({ default: m.SellerOverviewPage }))
);
const SellerOrdersPage = lazy(() =>
  import('./pages/seller/SellerOrdersPage').then((m) => ({ default: m.SellerOrdersPage }))
);
const SellerProductsPage = lazy(() =>
  import('./pages/seller/SellerProductsPage').then((m) => ({ default: m.SellerProductsPage }))
);
const SellerCategoriesPage = lazy(() =>
  import('./pages/seller/SellerCategoriesPage').then((m) => ({ default: m.SellerCategoriesPage }))
);
const SellerReportsPage = lazy(() =>
  import('./pages/seller/SellerReportsPage').then((m) => ({ default: m.SellerReportsPage }))
);
const SellerStoreSettingsPage = lazy(() =>
  import('./pages/seller/SellerStoreSettingsPage').then((m) => ({ default: m.SellerStoreSettingsPage }))
);

import { CatalogPage } from './pages/CatalogPage';
const DangumiLandingPage = lazy(() => import('./pages/DangumiLandingPage').then((m) => ({ default: m.DangumiLandingPage })));

export const App: React.FC = () => {
  return (
    <BrowserRouter>
      <Suspense fallback={<PageSkeleton />}>
        <Routes>
          {/* Public catalog & ordering */}
          <Route path="/" element={<CatalogPage />} />
        <Route path="/dangumi" element={<DangumiLandingPage />} />
        <Route path="/store/:storeSlug" element={<CatalogPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/order/payment/:token" element={<PaymentInstructionsPage />} />
          <Route path="/order/track/:token" element={<OrderTrackingPage />} />
          <Route path="/order/receipt/:token" element={<ReceiptPage />} />
          <Route path="/track" element={<TrackOrdersPage />} />

          {/* Seller login */}
          <Route path="/seller/login" element={<SellerLoginPage />} />

          {/* Protected seller dashboard */}
          <Route element={<RoleRoute />}>
            <Route path="/seller/dashboard" element={<SellerOverviewPage />} />
            <Route path="/seller/orders" element={<SellerOrdersPage />} />
            <Route path="/seller/products" element={<SellerProductsPage />} />
            <Route path="/seller/categories" element={<SellerCategoriesPage />} />
            <Route path="/seller/reports" element={<SellerReportsPage />} />
            <Route path="/seller/settings/store" element={<SellerStoreSettingsPage />} />
          </Route>

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
};