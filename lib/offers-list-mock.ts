export interface OfferListStat {
  label: string;
  value: string;
  delta: string;
  direction: "up" | "down";
  icon: "total" | "active" | "scheduled" | "expired";
  bg: string;
  fg: string;
}

export const offerListStats: OfferListStat[] = [
  { label: "Total Offers", value: "24", delta: "20.0% vs last 7 days", direction: "up", icon: "total", bg: "#F3E8FF", fg: "#7C3AED" },
  { label: "Active Offers", value: "12", delta: "9.1% vs last 7 days", direction: "up", icon: "active", bg: "#DCFCE7", fg: "#16A34A" },
  { label: "Scheduled Offers", value: "6", delta: "14.3% vs last 7 days", direction: "down", icon: "scheduled", bg: "#FFEDD5", fg: "#EA580C" },
  { label: "Expired Offers", value: "6", delta: "25.0% vs last 7 days", direction: "down", icon: "expired", bg: "#FEE2E2", fg: "#DC2626" },
];

export type OfferRowStatus = "Active" | "Scheduled" | "Expired";

export interface OfferRow {
  id: string;
  name: string;
  subtitle: string;
  products: string;
  discountLabel: string;
  discountBg: string;
  discountFg: string;
  iconBg: string;
  iconFg: string;
  icon: "percent" | "gift" | "package" | "truck" | "star" | "sun" | "clearance";
  validFrom: string;
  validTo: string;
  status: OfferRowStatus;
}

export const offerRows: OfferRow[] = [
  {
    id: "OFF-305",
    name: "Shampoo 10% OFF",
    subtitle: "On all shampoo products",
    products: "8 products",
    discountLabel: "10% OFF",
    discountBg: "#F3E8FF",
    discountFg: "#7C3AED",
    iconBg: "#F3E8FF",
    iconFg: "#7C3AED",
    icon: "percent",
    validFrom: "10 May 2024",
    validTo: "20 May 2024",
    status: "Active",
  },
  {
    id: "OFF-306",
    name: "Face Wash Buy 1 Get 1",
    subtitle: "Buy any 1 face wash get 1 free",
    products: "6 products",
    discountLabel: "Buy 1 Get 1",
    discountBg: "#DCFCE7",
    discountFg: "#15803D",
    iconBg: "#DCFCE7",
    iconFg: "#16A34A",
    icon: "gift",
    validFrom: "08 May 2024",
    validTo: "18 May 2024",
    status: "Active",
  },
  {
    id: "OFF-307",
    name: "Toothpaste 15% OFF",
    subtitle: "On all toothpaste",
    products: "5 products",
    discountLabel: "15% OFF",
    discountBg: "#FFEDD5",
    discountFg: "#C2410C",
    iconBg: "#FFEDD5",
    iconFg: "#EA580C",
    icon: "percent",
    validFrom: "12 May 2024",
    validTo: "22 May 2024",
    status: "Active",
  },
  {
    id: "OFF-308",
    name: "Combo Pack Offer",
    subtitle: "Save more on combo packs",
    products: "12 products",
    discountLabel: "20% OFF",
    discountBg: "#EFF6FF",
    discountFg: "#2563EB",
    iconBg: "#EFF6FF",
    iconFg: "#2563EB",
    icon: "package",
    validFrom: "15 May 2024",
    validTo: "25 May 2024",
    status: "Scheduled",
  },
  {
    id: "OFF-309",
    name: "Free Delivery Offer",
    subtitle: "On order above ৳1,000",
    products: "All products",
    discountLabel: "Free Delivery",
    discountBg: "#FCE7F3",
    discountFg: "#DB2777",
    iconBg: "#FCE7F3",
    iconFg: "#DB2777",
    icon: "truck",
    validFrom: "01 May 2024",
    validTo: "31 May 2024",
    status: "Active",
  },
  {
    id: "OFF-310",
    name: "Weekend Special",
    subtitle: "Special discount on weekends",
    products: "10 products",
    discountLabel: "12% OFF",
    discountBg: "#CCFBF1",
    discountFg: "#0D9488",
    iconBg: "#CCFBF1",
    iconFg: "#0D9488",
    icon: "star",
    validFrom: "11 May 2024",
    validTo: "26 May 2024",
    status: "Active",
  },
  {
    id: "OFF-311",
    name: "Summer Sale",
    subtitle: "Big savings for summer",
    products: "15 products",
    discountLabel: "Up to 25%",
    discountBg: "#EEF2FF",
    discountFg: "#4F46E5",
    iconBg: "#EEF2FF",
    iconFg: "#4F46E5",
    icon: "sun",
    validFrom: "01 Jun 2024",
    validTo: "15 Jun 2024",
    status: "Scheduled",
  },
  {
    id: "OFF-312",
    name: "Old Year Clearance",
    subtitle: "Clearance sale offer",
    products: "7 products",
    discountLabel: "30% OFF",
    discountBg: "#F1F5F9",
    discountFg: "#475569",
    iconBg: "#F1F5F9",
    iconFg: "#64748B",
    icon: "clearance",
    validFrom: "01 Apr 2024",
    validTo: "10 Apr 2024",
    status: "Expired",
  },
];

export const activeOffersPreview = offerRows.filter((o) => o.status === "Active").slice(0, 4);
