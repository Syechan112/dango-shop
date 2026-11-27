import React from 'react';
import { CheckCircle2, Flame } from 'lucide-react';
import { Order } from '../../../types';

interface StatusTransitionButtonsProps {
  order: Order;
  onProcessing: () => void;
  onCompleted: () => void;
}

export const StatusTransitionButtons: React.FC<StatusTransitionButtonsProps> = ({
  order,
  onProcessing,
  onCompleted,
}) => (
  <div className="p-4 rounded-2xl bg-[#F7F7F8] border border-gray-200/80 space-y-2.5">
    <span className="text-xs font-bold text-app-primary uppercase tracking-wider block">
      Update Preparation Status
    </span>
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
      <button
        type="button"
        onClick={onProcessing}
        disabled={order.order_status === 'processing'}
        className={`inline-flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-xl text-xs font-semibold border transition-all ${
          order.order_status === 'processing'
            ? 'bg-blue-600 text-white border-blue-600 shadow-tactile-sm'
            : 'bg-white text-app-primary border-gray-200 hover:border-blue-300 hover:bg-blue-50/40'
        }`}
      >
        <Flame className="w-3.5 h-3.5" />
        <span>Set to Processing</span>
      </button>
      <button
        type="button"
        onClick={onCompleted}
        disabled={order.order_status === 'completed'}
        className={`inline-flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-xl text-xs font-semibold border transition-all ${
          order.order_status === 'completed'
            ? 'bg-emerald-600 text-white border-emerald-600 shadow-tactile-sm'
            : 'bg-white text-app-primary border-gray-200 hover:border-emerald-300 hover:bg-emerald-50/40'
        }`}
      >
        <CheckCircle2 className="w-3.5 h-3.5" />
        <span>Mark as Completed</span>
      </button>
    </div>
  </div>
);
