import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { cn } from '../lib/utils';

interface CustomModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
  maxWidth?: 'sm' | 'md' | 'lg' | 'xl' | '2xl';
  disableAnimation?: boolean;
}

export const CustomModal: React.FC<CustomModalProps> = ({
  isOpen,
  onClose,
  title,
  children,
  className,
  maxWidth = 'md',
  disableAnimation = false,
}) => {
  // Lock body scroll when open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const maxWidthClass = {
    sm: 'max-w-sm',
    md: 'max-w-md',
    lg: 'max-w-lg',
    xl: 'max-w-xl',
    '2xl': 'max-w-2xl',
  }[maxWidth];

  if (disableAnimation) {
    if (!isOpen) return null;
    return (
      <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4">
        <div
          onClick={onClose}
          className="fixed inset-0 bg-black/40"
        />
        <div
          className={cn(
            'relative w-full bg-white rounded-t-2xl sm:rounded-2xl border border-gray-100 shadow-tactile-lg overflow-hidden max-h-[90vh] flex flex-col',
            maxWidthClass,
            className
          )}
        >
          {title && (
            <div className="flex items-center justify-between px-5 py-4 border-b border-[#E5E5E5]">
              <div className="text-base font-semibold text-app-primary">{title}</div>
              <button
                type="button"
                onClick={onClose}
                className="p-1.5 rounded-lg text-app-muted hover:text-app-primary hover:bg-gray-100 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          )}
          <div className="p-5 overflow-y-auto flex-1">{children}</div>
        </div>
      </div>
    );
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4">
          {/* Backdrop Blur Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm"
          />

          {/* Modal Container with Spring Physics */}
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.96 }}
            transition={{
              type: 'spring',
              damping: 26,
              stiffness: 340,
            }}
            className={cn(
              'relative w-full bg-white rounded-t-2xl sm:rounded-2xl border border-gray-100 shadow-tactile-lg overflow-hidden max-h-[90vh] flex flex-col',
              maxWidthClass,
              className
            )}
          >
            {/* Header */}
            {title && (
              <div className="flex items-center justify-between px-5 py-4 border-b border-[#E5E5E5]">
                <div className="text-base font-semibold text-app-primary">{title}</div>
                <button
                  type="button"
                  onClick={onClose}
                  className="p-1.5 rounded-lg text-app-muted hover:text-app-primary hover:bg-gray-100 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            )}

            {/* Scrollable Content */}
            <div className="p-5 overflow-y-auto flex-1">{children}</div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
