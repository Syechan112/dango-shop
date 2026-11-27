import React, { useState } from 'react';
import { useCartStore } from '../store/useCartStore';
import { api } from '../lib/api';
import { formatIDR, saveGuestOrderToken } from '../lib/utils';
import { useNavigate, Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { CheckoutForm } from '../components/checkout/CheckoutForm';
import { CheckoutSummary } from '../components/checkout/CheckoutSummary';

export const CheckoutPage: React.FC = () => {
  const { items, getSubtotal, clearCart } = useCartStore();
  const navigate = useNavigate();

  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [orderNotes, setOrderNotes] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  const subtotal = getSubtotal();

  const handleSubmitOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim()) {
      setError('Please enter your customer name.');
      return;
    }
    if (items.length === 0) {
      setError('Your cart is empty. Please add products first.');
      return;
    }

    try {
      setIsSubmitting(true);
      setError('');

      const order = await api.createOrder({
        customerName: customerName.trim(),
        customerPhone: customerPhone.trim() || undefined,
        orderNotes: orderNotes.trim() || undefined,
        items: items.map((it) => ({
          product: it.product,
          quantity: it.quantity,
          variantNote: it.variant_note,
        })),
      });

      saveGuestOrderToken(order.tracking_token);

      clearCart();
      navigate(`/order/payment/${order.tracking_token}`);
    } catch (err: any) {
      setError(err?.message || 'Failed to submit order. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-[#F3F4F6] flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl border border-gray-200 p-8 text-center max-w-md w-full shadow-tactile-sm">
          <div className="text-4xl mb-3">🍡</div>
          <h2 className="text-lg font-bold text-app-primary">No Items in Cart</h2>
          <p className="text-xs text-app-secondary mt-1 mb-6">
            Please add items from the catalog before proceeding to checkout.
          </p>
          <Link
            to="/"
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#171717] hover:bg-[#4A6B53] text-white text-xs font-semibold transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Return to Catalog</span>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F3F4F6] py-8 px-4">
      <div className="max-w-3xl mx-auto">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-xs font-semibold text-app-secondary hover:text-app-primary mb-6 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Catalog</span>
        </Link>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
          <CheckoutForm
            customerName={customerName}
            customerPhone={customerPhone}
            orderNotes={orderNotes}
            error={error}
            isSubmitting={isSubmitting}
            subtotal={subtotal}
            onNameChange={setCustomerName}
            onPhoneChange={setCustomerPhone}
            onNotesChange={setOrderNotes}
            onSubmit={handleSubmitOrder}
            formatCurrency={formatIDR}
          />

          <CheckoutSummary items={items} subtotal={subtotal} />
        </div>
      </div>
    </div>
  );
};
