import React from "react";

interface StatusBadgeProps {
  status: string;
  type?: "order" | "payment";
  size?: "sm" | "md";
}

const STATUS_CONFIG: Record<
  string,
  { label: string; dot: string; text: string }
> = {
  // Payment Status
  paid: { label: "Paid", dot: "bg-emerald-500", text: "text-emerald-700" },
  settled: { label: "Paid", dot: "bg-emerald-500", text: "text-emerald-700" },
  unpaid: { label: "Unpaid", dot: "bg-amber-500", text: "text-amber-700" },
  pending_payment: {
    label: "Unpaid",
    dot: "bg-amber-500",
    text: "text-amber-700",
  },
  failed: { label: "Failed", dot: "bg-rose-500", text: "text-rose-700" },
  refunded: { label: "Refunded", dot: "bg-gray-400", text: "text-gray-600" },

  // Order Status
  pending: { label: "Pending", dot: "bg-amber-500", text: "text-amber-700" },
  processing: {
    label: "Processing",
    dot: "bg-blue-500",
    text: "text-blue-700",
  },
  confirmed: { label: "Confirmed", dot: "bg-blue-500", text: "text-blue-700" },
  shipped: { label: "Shipped", dot: "bg-indigo-500", text: "text-indigo-700" },
  completed: {
    label: "Completed",
    dot: "bg-emerald-500",
    text: "text-emerald-700",
  },
  delivered: {
    label: "Delivered",
    dot: "bg-emerald-500",
    text: "text-emerald-700",
  },
  cancelled: { label: "Cancelled", dot: "bg-rose-500", text: "text-rose-700" },
};

export const StatusBadge: React.FC<StatusBadgeProps> = ({
  status,
  type = "order",
  size = "md",
}) => {
  const normalized = status?.toLowerCase().trim() || "";
  const config = STATUS_CONFIG[normalized] || {
    label: status || "Unknown",
    dot: "bg-gray-400",
    text: "text-gray-600",
  };

  const isOrder = type === "order";

  return (
    <span
      className={`inline-flex items-center gap-1.5 font-medium capitalize shrink-0 ${
        config.text
      } ${size === "sm" ? "text-[11px]" : "text-xs"} ${
        isOrder ? "bg-gray-100/80 px-2 py-0.5 rounded-full" : ""
      }`}
    >
      <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${config.dot}`} />
      <span>{config.label}</span>
    </span>
  );
};
