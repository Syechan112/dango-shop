import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { CatalogPage } from './pages/CatalogPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { PaymentInstructionsPage } from './pages/PaymentInstructionsPage';
import { OrderTrackingPage } from './pages/OrderTrackingPage';
import { ReceiptPage } from './pages/ReceiptPage';
import { SellerLoginPage } from './pages/seller/SellerLoginPage';
import { SellerOverviewPage } from './pages/seller/SellerOverviewPage';
import { SellerOrdersPage } from './pages/seller/SellerOrdersPage';
import { SellerProductsPage } from './pages/seller/SellerProductsPage';
import { SellerCategoriesPage } from './pages/seller/SellerCategoriesPage';
import { SellerReportsPage } from './pages/seller/SellerReportsPage';
import { SellerStoreSettingsPage } from './pages/seller/SellerStoreSettingsPage';
import { SellerPaymentSettingsPage } from './pages/seller/SellerPaymentSettingsPage';

export const App: React.FC = () => {
  return (
    <BrowserRouter>
      <Routes>
        {/* Customer Public Catalog & Ordering */}
        <Route path="/" element={<CatalogPage />} />
        <Route path="/store/:storeSlug" element={<CatalogPage />} />
        <Route path="/checkout" element={<CheckoutPage />} />
        <Route path="/order/payment/:token" element={<PaymentInstructionsPage />} />
        <Route path="/order/track/:token" element={<OrderTrackingPage />} />
        <Route path="/order/receipt/:token" element={<ReceiptPage />} />

        {/* Seller Dashboard & Auth */}
        <Route path="/seller/login" element={<SellerLoginPage />} />
        <Route path="/seller/dashboard" element={<SellerOverviewPage />} />
        <Route path="/seller/orders" element={<SellerOrdersPage />} />
        <Route path="/seller/products" element={<SellerProductsPage />} />
        <Route path="/seller/categories" element={<SellerCategoriesPage />} />
        <Route path="/seller/reports" element={<SellerReportsPage />} />
        <Route path="/seller/settings/store" element={<SellerStoreSettingsPage />} />
        <Route path="/seller/settings/payment" element={<SellerPaymentSettingsPage />} />

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
};
