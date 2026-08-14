export interface ReportStat {
  label: string;
  value: string;
  delta: string;
  direction: "up" | "down";
  sub: string;
  icon: "revenue" | "calls" | "orders" | "time";
  bg: string;
  fg: string;
}

export const reportStats: ReportStat[] = [
  { label: "Total AI Revenue", value: "৳4,85,600", delta: "18.4% vs last month", direction: "up", sub: "Confirmed order revenue", icon: "revenue", bg: "#F3E8FF", fg: "#7C3AED" },
  { label: "Total AI Calls", value: "1,420", delta: "12.6% vs last month", direction: "up", sub: "1,257 answered · 88.5% rate", icon: "calls", bg: "#EFF6FF", fg: "#2563EB" },
  { label: "Order Conversions", value: "1,140", delta: "9.7% vs last month", direction: "up", sub: "80.2% of answered calls", icon: "orders", bg: "#DCFCE7", fg: "#16A34A" },
  { label: "Time Saved", value: "118 Hrs", delta: "6.2% vs last month", direction: "up", sub: "Avg call 1 min 42 sec", icon: "time", bg: "#FEF3C7", fg: "#D97706" },
];

export interface RevenuePoint {
  day: string;
  revenue: number;
}

export const dailyRevenue: RevenuePoint[] = [
  { day: "01 May", revenue: 18000 },
  { day: "03 May", revenue: 24000 },
  { day: "05 May", revenue: 32000 },
  { day: "07 May", revenue: 28000 },
  { day: "09 May", revenue: 40000 },
  { day: "11 May", revenue: 35000 },
  { day: "13 May", revenue: 29000 },
  { day: "15 May", revenue: 38000 },
  { day: "17 May", revenue: 42000 },
];

export interface PerformanceMetric {
  label: string;
  value: string;
  tag: string;
  tone: "blue" | "green" | "purple";
}

export const performanceSummary: PerformanceMetric[] = [
  { label: "Average Call Duration", value: "1 min 42 sec", tag: "Optimal", tone: "blue" },
  { label: "Upsell / Cross-sell Revenue", value: "৳84,200", tag: "17.3% Upsell", tone: "green" },
  { label: "Call Answer Rate", value: "88.5%", tag: "High", tone: "purple" },
];

export interface CallOutcome {
  label: string;
  percent: number;
  count: string;
  icon: "added" | "interested" | "callback" | "no-interest" | "wrong-number";
  bg: string;
  fg: string;
}

export const callOutcomes: CallOutcome[] = [
  { label: "Order Added", percent: 65, count: "923 calls confirmed", icon: "added", bg: "#DCFCE7", fg: "#16A34A" },
  { label: "Interested", percent: 15, count: "213 calls follow-up", icon: "interested", bg: "#EFF6FF", fg: "#2563EB" },
  { label: "Call Back Later", percent: 10, count: "142 calls rescheduled", icon: "callback", bg: "#FEF3C7", fg: "#D97706" },
  { label: "No Interest", percent: 7, count: "99 calls declined", icon: "no-interest", bg: "#F3E8FF", fg: "#7C3AED" },
  { label: "Wrong Number", percent: 3, count: "43 invalid numbers", icon: "wrong-number", bg: "#FEE2E2", fg: "#DC2626" },
];

export interface TopProduct {
  name: string;
  category: string;
  calls: number;
  orders: number;
  rate: string;
  revenue: string;
}

export const topProducts: TopProduct[] = [
  { name: "Premium Cotton Panjabi", category: "Fashion", calls: 450, orders: 380, rate: "84.4%", revenue: "৳1,82,400" },
  { name: "Smart Bluetooth Earbuds", category: "Electronics", calls: 320, orders: 260, rate: "81.2%", revenue: "৳1,17,000" },
  { name: "Organic Black Seed Oil (500ml)", category: "Health & Beauty", calls: 280, orders: 215, rate: "76.8%", revenue: "৳96,750" },
  { name: "Men's Genuine Leather Wallet", category: "Accessories", calls: 220, orders: 185, rate: "84.1%", revenue: "৳83,250" },
];

export interface SentimentStat {
  label: string;
  percent: number;
  description: string;
  tone: "positive" | "neutral" | "negative";
}

export const sentimentStats: SentimentStat[] = [
  { label: "Positive Sentiment", percent: 82, description: "Customers were polite, satisfied, and confirmed orders smoothly.", tone: "positive" },
  { label: "Neutral Sentiment", percent: 14, description: "Standard response — asked about delivery time or cash on delivery.", tone: "neutral" },
  { label: "Negative / Hesitant", percent: 4, description: "Declined due to high price or a change of mind.", tone: "negative" },
];

export const DATE_RANGE_LABEL = "This Month (May 2026)";
