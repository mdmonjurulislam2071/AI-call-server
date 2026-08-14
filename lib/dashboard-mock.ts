export interface StatCard {
  label: string;
  value: string;
  delta: string;
  direction: "up" | "down";
  icon: "orders" | "calls" | "success" | "additional-orders" | "order-value" | "success-rate" | "failed";
  color: string;
}

export const statCardsRow1: StatCard[] = [
  { label: "Total Orders", value: "1,248", delta: "18.5% vs last 7 days", direction: "up", icon: "orders", color: "#2563EB" },
  { label: "AI Calls", value: "856", delta: "22.1% vs last 7 days", direction: "up", icon: "calls", color: "#7C3AED" },
  { label: "Successful Calls", value: "642", delta: "20.3% vs last 7 days", direction: "up", icon: "success", color: "#16A34A" },
  { label: "Additional Orders", value: "213", delta: "24.8% vs last 7 days", direction: "up", icon: "additional-orders", color: "#0284C7" },
];

export const statCardsRow2: StatCard[] = [
  { label: "Additional Order Value", value: "৳56,430", delta: "19.7% vs last 7 days", direction: "up", icon: "order-value", color: "#F59E0B" },
  { label: "Call Success Rate", value: "74.8%", delta: "4.3% vs last 7 days", direction: "up", icon: "success-rate", color: "#16A34A" },
  { label: "Failed Calls", value: "214", delta: "8.6% vs last 7 days", direction: "down", icon: "failed", color: "#DC2626" },
];

export interface OrdersPoint {
  date: string;
  total: number;
  additional: number;
}

export const ordersOverview: OrdersPoint[] = [
  { date: "11 May", total: 420, additional: 45 },
  { date: "12 May", total: 512, additional: 60 },
  { date: "13 May", total: 465, additional: 55 },
  { date: "14 May", total: 589, additional: 78 },
  { date: "15 May", total: 612, additional: 92 },
  { date: "16 May", total: 598, additional: 98 },
  { date: "17 May", total: 645, additional: 115 },
];

export const ordersOverview14: OrdersPoint[] = [
  { date: "04 May", total: 310, additional: 28 },
  { date: "05 May", total: 345, additional: 32 },
  { date: "06 May", total: 298, additional: 25 },
  { date: "07 May", total: 380, additional: 40 },
  { date: "08 May", total: 402, additional: 44 },
  { date: "09 May", total: 388, additional: 38 },
  { date: "10 May", total: 435, additional: 50 },
  ...ordersOverview,
];

export interface CallStatusSlice {
  label: string;
  value: number;
  percent: string;
  color: string;
}

export const callsStatus: CallStatusSlice[] = [
  { label: "Successful", value: 642, percent: "74.8%", color: "#16A34A" },
  { label: "In Progress", value: 120, percent: "14.0%", color: "#F59E0B" },
  { label: "Failed", value: 214, percent: "25.0%", color: "#DC2626" },
];
export const callsStatusTotal = 856;

export type CallLogStatus = "Successful" | "In Progress" | "Failed";

export interface CallLogRow {
  customer: string;
  phone: string;
  status: CallLogStatus;
  result: string;
  time: string;
}

export const recentCallsLog: CallLogRow[] = [
  { customer: "Rahim Uddin", phone: "01712-345678", status: "Successful", result: "Order Added", time: "10:30 AM" },
  { customer: "Salma Akter", phone: "01823-456789", status: "Successful", result: "No Interest", time: "10:22 AM" },
  { customer: "Al Amin", phone: "01678-901234", status: "In Progress", result: "—", time: "10:20 AM" },
  { customer: "Mizanur Rahman", phone: "01987-654321", status: "Failed", result: "Call Failed", time: "10:15 AM" },
  { customer: "Farida Yasmin", phone: "01567-890123", status: "Successful", result: "Order Added", time: "10:05 AM" },
];

export interface TopOfferedProduct {
  name: string;
  offeredCalls: number;
  addedOrders: number;
}

export const topOfferedProducts: TopOfferedProduct[] = [
  { name: "Shampoo", offeredCalls: 312, addedOrders: 98 },
  { name: "Toothpaste", offeredCalls: 289, addedOrders: 76 },
  { name: "Face Wash", offeredCalls: 245, addedOrders: 61 },
  { name: "Hair Oil", offeredCalls: 198, addedOrders: 48 },
  { name: "Body Lotion", offeredCalls: 176, addedOrders: 35 },
];
