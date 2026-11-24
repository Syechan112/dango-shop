import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../../lib/api';
import { Lock, Mail, ArrowRight, Store } from 'lucide-react';
import { motion } from 'framer-motion';

export const SellerLoginPage: React.FC = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('sean.dango@maison.id');
  const [password, setPassword] = useState('password123');
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      api.loginSeller(email);
      setIsLoading(false);
      navigate('/seller/dashboard');
    }, 400);
  };

  return (
    <div className="min-h-screen bg-[#F3F4F6] flex items-center justify-center p-4">
      <div className="max-w-sm w-full bg-white rounded-2xl border border-gray-200/80 p-8 shadow-tactile-sm">
        {/* Logo / Header */}
        <div className="text-center mb-6">
          <div className="w-12 h-12 rounded-2xl bg-gray-50 border border-gray-200 flex items-center justify-center text-2xl mx-auto mb-3 shadow-tactile-sm">
            🍡
          </div>
          <h1 className="text-lg font-bold text-app-primary">Maison Dango Portal</h1>
          <p className="text-xs text-app-secondary mt-1">
            Sign in to manage orders, catalog, and QRIS payments
          </p>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-app-secondary uppercase tracking-wider mb-1.5">
              Email Address
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-app-muted" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-9 pr-3.5 py-2.5 bg-white rounded-xl border border-gray-200 text-xs font-medium text-app-primary focus:outline-none focus:border-[#4A6B53] focus:ring-2 focus:ring-[#4A6B53]/15 transition-all"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-app-secondary uppercase tracking-wider mb-1.5">
              Password
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-app-muted" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-9 pr-3.5 py-2.5 bg-white rounded-xl border border-gray-200 text-xs font-medium text-app-primary focus:outline-none focus:border-[#4A6B53] focus:ring-2 focus:ring-[#4A6B53]/15 transition-all"
              />
            </div>
          </div>

          <motion.button
            type="submit"
            whileTap={{ scale: 0.98 }}
            disabled={isLoading}
            className="w-full mt-2 py-2.5 rounded-xl bg-[#171717] hover:bg-[#4A6B53] text-white font-semibold text-xs transition-colors shadow-tactile-sm flex items-center justify-center gap-2"
          >
            <span>{isLoading ? 'Signing in...' : 'Sign In to Dashboard'}</span>
            <ArrowRight className="w-4 h-4" />
          </motion.button>
        </form>

        <div className="mt-6 pt-4 border-t border-gray-100 text-center">
          <a
            href="/"
            className="inline-flex items-center gap-1.5 text-xs text-app-secondary hover:text-app-primary font-medium transition-colors"
          >
            <Store className="w-3.5 h-3.5" />
            <span>Back to Public Catalog</span>
          </a>
        </div>
      </div>
    </div>
  );
};
