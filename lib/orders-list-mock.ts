export interface OrderListStat {
  label: string;
  value: string;
  delta: string;
  direction: "up" | "down";
  icon: "orders" | "completed" | "processing" | "cancelled" | "revenue";
  bg: string;
  fg: string;
}

export const orderListStats: OrderListStat[] = [
  { label: "Total Orders", value: "1,248", delta: "18.5% vs last 7 days", direction: "up", icon: "orders", bg: "#EFF6FF", fg: "#2563EB" },
  { label: "Completed Orders", value: "892", delta: "16.3% vs last 7 days", direction: "up", icon: "completed", bg: "#DCFCE7", fg: "#16A34A" },
  { label: "Processing Orders", value: "210", delta: "9.8% vs last 7 days", direction: "up", icon: "processing", bg: "#FEF3C7", fg: "#D97706" },
  { label: "Cancelled Orders", value: "146", delta: "7.6% vs last 7 days", direction: "down", icon: "cancelled", bg: "#F3E8FF", fg: "#7C3AED" },
  { label: "Total Revenue", value: "৳1,25,430", delta: "20.4% vs last 7 days", direction: "up", icon: "revenue", bg: "#E0F2FE", fg: "#0284C7" },
];

export type OrderRowStatus = "Delivered" | "Processing" | "Cancelled";
export type OrderSource = "Website" | "AI Call";

export interface OrderRow {
  id: string;
  customerId: string;
  customer: string;
  phone: string;
  date: string;
  time: string;
  amount: number;
  status: OrderRowStatus;
  source: OrderSource;
}

export const orderRows: OrderRow[] = [
  { id: "ORD-10048", customerId: "CUST-1007", customer: "Rahim Uddin", phone: "01712-345678", date: "17 May 2024", time: "10:30 AM", amount: 2350, status: "Delivered", source: "Website" },
  { id: "ORD-10047", customerId: "CUST-1008", customer: "Salma Akter", phone: "01823-456789", date: "17 May 2024", time: "10:22 AM", amount: 1860, status: "Delivered", source: "AI Call" },
  { id: "ORD-10046", customerId: "CUST-1009", customer: "Abdul Karim", phone: "01934-567890", date: "17 May 2024", time: "09:45 AM", amount: 3240, status: "Processing", source: "Website" },
  { id: "ORD-10045", customerId: "CUST-1010", customer: "Mizanur Rahman", phone: "01987-654321", date: "16 May 2024", time: "05:15 PM", amount: 4560, status: "Processing", source: "AI Call" },
  { id: "ORD-10044", customerId: "CUST-1011", customer: "Farida Yasmin", phone: "01567-890123", date: "16 May 2024", time: "04:20 PM", amount: 1590, status: "Delivered", source: "Website" },
  { id: "ORD-10043", customerId: "CUST-1012", customer: "Nazmul Hasan", phone: "01876-543210", date: "16 May 2024", time: "03:10 PM", amount: 2780, status: "Cancelled", source: "Website" },
  { id: "ORD-10042", customerId: "CUST-1013", customer: "Taslima Begum", phone: "01765-432109", date: "15 May 2024", time: "02:35 PM", amount: 2150, status: "Delivered", source: "AI Call" },
  { id: "ORD-10041", customerId: "CUST-1014", customer: "Jahid Hossain", phone: "01911-223344", date: "15 May 2024", time: "01:05 PM", amount: 3890, status: "Processing", source: "Website" },
  { id: "ORD-10040", customerId: "CUST-1015", customer: "Khadija Akter", phone: "01611-334455", date: "15 May 2024", time: "12:10 PM", amount: 1420, status: "Delivered", source: "AI Call" },
  { id: "ORD-10039", customerId: "CUST-1016", customer: "Biplob Saha", phone: "01833-445566", date: "14 May 2024", time: "11:50 AM", amount: 2620, status: "Cancelled", source: "Website" },
];

export interface OrderLineItem {
  name: string;
  qty: number;
  price: number;
  addedByAI?: boolean;
}

export interface OrderTimelineStep {
  label: string;
  date: string;
  time: string;
  note?: string;
  tone: "done" | "cancelled";
}

export interface OrderDetail {
  subtotal: number;
  discount: number;
  deliveryCharge: number;
  total: number;
  items: OrderLineItem[];
  timeline: OrderTimelineStep[];
}

export const orderDetails: Record<string, OrderDetail> = {
  "ORD-10048": {
    subtotal: 2150,
    discount: 200,
    deliveryCharge: 100,
    total: 2350,
    items: [
      { name: "Shampoo", qty: 2, price: 450 },
      { name: "Soap", qty: 3, price: 250 },
      { name: "Toothpaste", qty: 2, price: 250 },
      { name: "Face Wash", qty: 1, price: 300, addedByAI: true },
    ],
    timeline: [
      { label: "Order Placed", date: "17 May 2024", time: "10:15 AM", tone: "done" },
      { label: "AI Call Completed", date: "17 May 2024", time: "10:20 AM", note: "Additional item added", tone: "done" },
      { label: "Order Delivered", date: "17 May 2024", time: "02:35 PM", tone: "done" },
    ],
  },
  "ORD-10047": {
    subtotal: 1680,
    discount: 0,
    deliveryCharge: 100,
    total: 1860,
    items: [
      { name: "Hair Oil", qty: 2, price: 480 },
      { name: "Toothpaste", qty: 3, price: 240 },
      { name: "Perfume", qty: 1, price: 80, addedByAI: true },
    ],
    timeline: [
      { label: "Order Placed", date: "17 May 2024", time: "10:05 AM", tone: "done" },
      { label: "AI Call Completed", date: "17 May 2024", time: "10:12 AM", note: "Additional item added", tone: "done" },
      { label: "Order Delivered", date: "17 May 2024", time: "10:22 AM", tone: "done" },
    ],
  },
  "ORD-10046": {
    subtotal: 3240,
    discount: 0,
    deliveryCharge: 0,
    total: 3240,
    items: [
      { name: "Facial Kit", qty: 1, price: 1450 },
      { name: "Sunscreen", qty: 2, price: 895 },
    ],
    timeline: [
      { label: "Order Placed", date: "17 May 2024", time: "09:45 AM", tone: "done" },
      { label: "Preparing for Delivery", date: "17 May 2024", time: "11:00 AM", tone: "done" },
    ],
  },
  "ORD-10045": {
    subtotal: 4460,
    discount: 100,
    deliveryCharge: 200,
    total: 4560,
    items: [
      { name: "Serum", qty: 3, price: 950 },
      { name: "Lipstick", qty: 2, price: 805 },
    ],
    timeline: [
      { label: "Order Placed", date: "16 May 2024", time: "05:15 PM", tone: "done" },
      { label: "AI Call Completed", date: "16 May 2024", time: "05:22 PM", tone: "done" },
    ],
  },
  "ORD-10044": {
    subtotal: 1490,
    discount: 0,
    deliveryCharge: 100,
    total: 1590,
    items: [
      { name: "Body Lotion", qty: 1, price: 890 },
      { name: "Soap", qty: 2, price: 300 },
    ],
    timeline: [
      { label: "Order Placed", date: "16 May 2024", time: "04:20 PM", tone: "done" },
      { label: "Order Delivered", date: "16 May 2024", time: "06:40 PM", tone: "done" },
    ],
  },
  "ORD-10043": {
    subtotal: 2780,
    discount: 0,
    deliveryCharge: 0,
    total: 2780,
    items: [
      { name: "Hair Oil", qty: 4, price: 480 },
      { name: "Shampoo", qty: 2, price: 430 },
    ],
    timeline: [
      { label: "Order Placed", date: "16 May 2024", time: "03:10 PM", tone: "done" },
      { label: "Order Cancelled", date: "16 May 2024", time: "03:40 PM", note: "Customer requested cancellation", tone: "cancelled" },
    ],
  },
  "ORD-10042": {
    subtotal: 2050,
    discount: 0,
    deliveryCharge: 100,
    total: 2150,
    items: [
      { name: "Facial Kit", qty: 1, price: 1450 },
      { name: "Toothpaste", qty: 2, price: 300 },
    ],
    timeline: [
      { label: "Order Placed", date: "15 May 2024", time: "02:35 PM", tone: "done" },
      { label: "AI Call Completed", date: "15 May 2024", time: "02:41 PM", tone: "done" },
      { label: "Order Delivered", date: "15 May 2024", time: "05:10 PM", tone: "done" },
    ],
  },
  "ORD-10041": {
    subtotal: 3890,
    discount: 0,
    deliveryCharge: 0,
    total: 3890,
    items: [
      { name: "Sunscreen", qty: 3, price: 890 },
      { name: "Serum", qty: 1, price: 1220 },
    ],
    timeline: [
      { label: "Order Placed", date: "15 May 2024", time: "01:05 PM", tone: "done" },
      { label: "Preparing for Delivery", date: "15 May 2024", time: "02:30 PM", tone: "done" },
    ],
  },
  "ORD-10040": {
    subtotal: 1320,
    discount: 0,
    deliveryCharge: 100,
    total: 1420,
    items: [
      { name: "Soap", qty: 4, price: 250 },
      { name: "Toothpaste", qty: 1, price: 320 },
    ],
    timeline: [
      { label: "Order Placed", date: "15 May 2024", time: "12:10 PM", tone: "done" },
      { label: "AI Call Completed", date: "15 May 2024", time: "12:16 PM", tone: "done" },
      { label: "Order Delivered", date: "15 May 2024", time: "03:00 PM", tone: "done" },
    ],
  },
  "ORD-10039": {
    subtotal: 2620,
    discount: 0,
    deliveryCharge: 0,
    total: 2620,
    items: [
      { name: "Hair Oil", qty: 3, price: 480 },
      { name: "Lipstick", qty: 2, price: 590 },
    ],
    timeline: [
      { label: "Order Placed", date: "14 May 2024", time: "11:50 AM", tone: "done" },
      { label: "Order Cancelled", date: "14 May 2024", time: "01:20 PM", note: "Out of stock", tone: "cancelled" },
    ],
  },
};
