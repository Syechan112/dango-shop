import React, { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, Eye, EyeOff, Check, X, Mail, Lock } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useAuthStore } from "../../store/useAuthStore";
import { cn } from "../../lib/utils";

const REMEMBER_KEY = "dango_seller_remember";

export const SellerLoginPage: React.FC = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [emailTouched, setEmailTouched] = useState(false);
  const [passTouched, setPassTouched] = useState(false);

  const { login } = useAuthStore();

  useEffect(() => {
    try {
      const saved = localStorage.getItem(REMEMBER_KEY);
      if (saved) {
        const { email: savedEmail, remember } = JSON.parse(saved);
        if (remember && savedEmail) {
          setEmail(savedEmail);
          setRememberMe(true);
        }
      }
    } catch {
      localStorage.removeItem(REMEMBER_KEY);
    }
  }, []);

  const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
  const isPasswordValid = password.length >= 6;

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setEmailTouched(true);
    setPassTouched(true);
    if (!isEmailValid || !isPasswordValid) return;

    setIsLoading(true);
    setError("");
    try {
      const result = await login(email, password);
      if (result.ok) {
        if (rememberMe) {
          localStorage.setItem(REMEMBER_KEY, JSON.stringify({ email: email.trim(), remember: true }));
        } else {
          localStorage.removeItem(REMEMBER_KEY);
        }
        navigate("/seller/dashboard");
      } else {
        setError(result.error || "Email atau password salah");
      }
    } catch {
      setError("Terjadi kesalahan jaringan");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-[100dvh] bg-[#F8F8F6] flex flex-col sm:items-center sm:justify-center p-0 sm:p-6 font-sans">
      <div className="sm:hidden px-6 pt-10 pb-10 flex flex-col gap-8 bg-white border-b border-gray-100">
        <Link to="/" className="inline-flex items-center gap-2 text-xs font-semibold text-[#52745B] bg-[#E9EFE8] px-3 py-1.5 rounded-full w-fit">
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Kembali ke Toko</span>
        </Link>
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-[20px] bg-[#22251F] flex items-center justify-center text-2xl shadow-lg">🍡</div>
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#92938B]">Seller Hub</p>
            <h1 className="text-2xl font-bold text-[#22251F] tracking-tight">Maison Dango</h1>
          </div>
        </div>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex-1 sm:flex-initial w-full sm:max-w-[420px] bg-white rounded-t-[32px] sm:rounded-[32px] border-t sm:border border-gray-200/60 px-6 pt-10 pb-12 sm:p-10 shadow-xl sm:shadow-2xl shadow-gray-200/50"
      >
        <div className="hidden sm:block mb-10">
          <div className="flex items-center justify-between mb-8">
            <div className="w-12 h-12 rounded-2xl bg-[#22251F] flex items-center justify-center text-xl shadow-inner">🍡</div>
            <Link to="/" className="text-xs font-bold text-[#92938B] hover:text-[#52745B] transition-colors uppercase tracking-widest">Storefront</Link>
          </div>
          <h1 className="text-2xl font-bold text-[#22251F] tracking-tight">Selamat Datang</h1>
          <p className="text-sm text-[#85857D] mt-2">Kelola pesanan dan katalog produk Anda di satu tempat.</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          <div className="space-y-2">
            <div className="flex items-center justify-between px-1">
              <label htmlFor="seller-email" className="text-[11px] font-bold uppercase tracking-wider text-[#92938B]">Email Address</label>
              <AnimatePresence>
                {emailTouched && (
                  <motion.span 
                    initial={{ opacity: 0, x: 5 }} 
                    animate={{ opacity: 1, x: 0 }}
                    className={cn("text-[10px] font-bold px-2 py-0.5 rounded-full", isEmailValid ? "bg-emerald-50 text-emerald-600" : "bg-rose-50 text-rose-500")}
                  >
                    {isEmailValid ? "Valid" : "Format Email Salah"}
                  </motion.span>
                )}
              </AnimatePresence>
            </div>
            <div className="relative group">
              <div className="absolute left-4 top-1/2 -translate-y-1/2 text-[#A5A69D] group-focus-within:text-[#22251F] transition-colors pointer-events-none">
                <Mail className="w-4 h-4" />
              </div>
              <input
                id="seller-email"
                type="email"
                required
                value={email}
                onChange={(e) => { setEmail(e.target.value); setError(""); }}
                onBlur={() => setEmailTouched(true)}
                placeholder="nama@maison.id"
                className={cn(
                  "w-full pl-11 pr-11 h-14 sm:h-12 bg-[#F8F8F6] rounded-2xl border-2 text-sm font-semibold text-[#22251F] placeholder:text-[#A5A69D] focus:outline-none transition-all",
                  emailTouched 
                    ? isEmailValid 
                      ? "border-emerald-100 focus:border-emerald-500" 
                      : "border-rose-100 focus:border-rose-500"
                    : "border-transparent focus:border-[#22251F] focus:bg-white"
                )}
              />
              <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
                {emailTouched && (isEmailValid ? <Check className="w-4 h-4 text-emerald-500" /> : <X className="w-4 h-4 text-rose-500" />)}
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between px-1">
              <label htmlFor="seller-password" className="text-[11px] font-bold uppercase tracking-wider text-[#92938B]">Password</label>
              <AnimatePresence>
                {passTouched && (
                  <motion.span 
                    initial={{ opacity: 0, x: 5 }} 
                    animate={{ opacity: 1, x: 0 }}
                    className={cn("text-[10px] font-bold px-2 py-0.5 rounded-full", isPasswordValid ? "bg-emerald-50 text-emerald-600" : "bg-rose-50 text-rose-500")}
                  >
                    {isPasswordValid ? "Aman" : "Min. 6 Karakter"}
                  </motion.span>
                )}
              </AnimatePresence>
            </div>
            <div className="relative group">
              <div className="absolute left-4 top-1/2 -translate-y-1/2 text-[#A5A69D] group-focus-within:text-[#22251F] transition-colors pointer-events-none">
                <Lock className="w-4 h-4" />
              </div>
              <input
                id="seller-password"
                type={showPassword ? "text" : "password"}
                required
                value={password}
                onChange={(e) => { setPassword(e.target.value); setError(""); }}
                onBlur={() => setPassTouched(true)}
                placeholder="••••••••"
                className={cn(
                  "w-full pl-11 pr-12 h-14 sm:h-12 bg-[#F8F8F6] rounded-2xl border-2 text-sm font-semibold text-[#22251F] placeholder:text-[#A5A69D] focus:outline-none transition-all",
                  passTouched 
                    ? isPasswordValid 
                      ? "border-emerald-100 focus:border-emerald-500" 
                      : "border-rose-100 focus:border-rose-500"
                    : "border-transparent focus:border-[#22251F] focus:bg-white"
                )}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 flex items-center justify-center rounded-xl text-[#A5A69D] hover:text-[#22251F] hover:bg-white transition-all shadow-sm"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between px-1">
            <label className="flex items-center gap-3 cursor-pointer group">
              <div className="relative flex items-center justify-center">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="peer appearance-none w-5 h-5 rounded-lg border-2 border-[#E2E3DC] checked:bg-[#22251F] checked:border-[#22251F] transition-all cursor-pointer"
                />
                <Check className="absolute w-3 h-3 text-white opacity-0 peer-checked:opacity-100 transition-opacity pointer-events-none" />
              </div>
              <span className="text-xs font-bold text-[#44483F] group-hover:text-[#22251F] transition-colors">Ingat saya di perangkat ini</span>
            </label>
          </div>

          <AnimatePresence>
            {error && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="p-4 rounded-2xl bg-rose-50 border border-rose-100 text-xs text-rose-600 font-bold flex items-center gap-3"
              >
                <div className="w-6 h-6 rounded-full bg-rose-500 text-white flex items-center justify-center shrink-0 shadow-sm"><X className="w-3.5 h-3.5" /></div>
                {error}
              </motion.div>
            )}
          </AnimatePresence>

          <div className="pt-2">
            <motion.button
              type="submit"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              disabled={isLoading || (emailTouched && !isEmailValid) || (passTouched && !isPasswordValid)}
              className="w-full h-14 sm:h-12 rounded-2xl bg-[#22251F] hover:bg-[#52745B] disabled:bg-[#A5A69D] disabled:opacity-50 text-white font-bold text-sm shadow-xl shadow-gray-200 transition-all flex items-center justify-center gap-3 cursor-pointer overflow-hidden relative"
            >
              {isLoading ? (
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                  <span>Memverifikasi...</span>
                </div>
              ) : (
                <>
                  <span>Masuk ke Dashboard</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </motion.button>
          </div>
        </form>
      </motion.div>
    </div>
  );
};
