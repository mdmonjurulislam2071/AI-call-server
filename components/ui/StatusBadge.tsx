import React from "react";

export type BadgeTone = "green" | "blue" | "amber" | "red" | "purple" | "gray";

const toneClasses: Record<BadgeTone, string> = {
  green: "bg-[#DCFCE7] text-[#15803D] border-[#16A34A]/20",
  blue: "bg-[#E0F2FE] text-[#0369A1] border-[#0284C7]/20",
  amber: "bg-[#FEF3C7] text-[#D97706] border-[#F59E0B]/20",
  red: "bg-[#FEE2E2] text-[#B91C1C] border-[#DC2626]/20",
  purple: "bg-[#F3E8FF] text-[#6D28D9] border-[#7C3AED]/20",
  gray: "bg-[#F1F5F9] text-[#475569] border-[#CBD5E1]/40",
};

export function StatusBadge({
  label,
  tone,
  icon,
}: {
  label: string;
  tone: BadgeTone;
  icon?: React.ReactNode;
}) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold border ${toneClasses[tone]}`}
    >
      {icon}
      {label}
    </span>
  );
}

const customerStatusTone: Record<string, BadgeTone> = {
  active: "green",
  inactive: "gray",
};

const orderStatusTone: Record<string, BadgeTone> = {
  pending: "amber",
  confirmed: "green",
  delivered: "purple",
  cancelled: "red",
};

const productStatusTone: Record<string, BadgeTone> = {
  "in-stock": "green",
  "low-stock": "amber",
  "out-of-stock": "red",
};

const offerStatusTone: Record<string, BadgeTone> = {
  active: "green",
  scheduled: "blue",
  expired: "gray",
};

const callOutcomeTone: Record<string, BadgeTone> = {
  "order-placed": "green",
  "callback-requested": "amber",
  "no-answer": "gray",
  declined: "red",
};

function titleCase(s: string) {
  return s
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

export function CustomerStatusBadge({ status }: { status: string }) {
  return <StatusBadge label={titleCase(status)} tone={customerStatusTone[status] ?? "gray"} />;
}
export function OrderStatusBadge({ status }: { status: string }) {
  return <StatusBadge label={titleCase(status)} tone={orderStatusTone[status] ?? "gray"} />;
}
export function ProductStatusBadge({ status }: { status: string }) {
  return <StatusBadge label={titleCase(status)} tone={productStatusTone[status] ?? "gray"} />;
}
export function OfferStatusBadge({ status }: { status: string }) {
  return <StatusBadge label={titleCase(status)} tone={offerStatusTone[status] ?? "gray"} />;
}
export function CallOutcomeBadge({ outcome }: { outcome: string }) {
  return <StatusBadge label={titleCase(outcome)} tone={callOutcomeTone[outcome] ?? "gray"} />;
}
