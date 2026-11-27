import React from 'react';
import { ExternalLink, MessageSquare } from 'lucide-react';
import { Order } from '../../../types';

interface WhatsAppHandoffProps {
  order: Order | null;
  generateWhatsAppLink?: (ord: Order) => string;
}

export const WhatsAppHandoff: React.FC<WhatsAppHandoffProps> = ({
  order,
  generateWhatsAppLink,
}) => {
  if (!order?.customer_phone || !generateWhatsAppLink) return null;

  return (
    <div className="pt-1">
      <a
        href={generateWhatsAppLink(order)}
        target="_blank"
        rel="noreferrer"
        className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-[#171717] hover:bg-[#4A6B53] text-white text-xs font-semibold shadow-tactile-sm transition-colors"
      >
        <MessageSquare className="w-4 h-4" />
        <span>Send WhatsApp Notification</span>
        <ExternalLink className="w-3.5 h-3.5 opacity-75" />
      </a>
    </div>
  );
};
