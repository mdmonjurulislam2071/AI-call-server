export interface CustomerListStat {
  label: string;
  value: string;
  delta: string;
  icon: "users" | "active" | "ordered" | "calls";
  bg: string;
  fg: string;
}

export const customerListStats: CustomerListStat[] = [
  { label: "Total Customers", value: "2,548", delta: "18.6% vs last 7 days", icon: "users", bg: "#EFF6FF", fg: "#2563EB" },
  { label: "Active Customers", value: "1,952", delta: "16.3% vs last 7 days", icon: "active", bg: "#DCFCE7", fg: "#16A34A" },
  { label: "Customers Ordered", value: "1,426", delta: "14.8% vs last 7 days", icon: "ordered", bg: "#FEF3C7", fg: "#D97706" },
  { label: "AI Calls This Week", value: "856", delta: "22.1% vs last 7 days", icon: "calls", bg: "#F3E8FF", fg: "#7C3AED" },
];

export type CustomerRowStatus = "Active" | "Inactive";

export interface CustomerRow {
  id: string;
  name: string;
  phone: string;
  totalOrders: number;
  totalSpent: number;
  lastOrder: string;
  status: CustomerRowStatus;
  avatarColor: string;
  location: string;
}

export const AVATAR_PALETTE = ["#2563EB", "#059669", "#7C3AED", "#2563EB", "#D97706", "#0D9488", "#7C3AED", "#2563EB", "#D97706", "#7C3AED"];

export const customerRows: CustomerRow[] = [
  { id: "CUST-1007", name: "Rahim Uddin", phone: "01712-345678", totalOrders: 12, totalSpent: 18560, lastOrder: "17 May 2024", status: "Active", avatarColor: AVATAR_PALETTE[0], location: "Mirpur, Dhaka, Bangladesh" },
  { id: "CUST-1008", name: "Salma Akter", phone: "01823-456789", totalOrders: 8, totalSpent: 12340, lastOrder: "16 May 2024", status: "Active", avatarColor: AVATAR_PALETTE[1], location: "Bashundhara R/A, Dhaka, Bangladesh" },
  { id: "CUST-1009", name: "Abdul Karim", phone: "01934-567890", totalOrders: 15, totalSpent: 25780, lastOrder: "17 May 2024", status: "Active", avatarColor: AVATAR_PALETTE[2], location: "Agrabad, Chattogram, Bangladesh" },
  { id: "CUST-1010", name: "Mizanur Rahman", phone: "01987-654321", totalOrders: 5, totalSpent: 8450, lastOrder: "15 May 2024", status: "Inactive", avatarColor: AVATAR_PALETTE[3], location: "GEC Circle, Chattogram, Bangladesh" },
  { id: "CUST-1011", name: "Farida Yasmin", phone: "01567-890123", totalOrders: 9, totalSpent: 15630, lastOrder: "14 May 2024", status: "Active", avatarColor: AVATAR_PALETTE[4], location: "Zindabazar, Sylhet, Bangladesh" },
  { id: "CUST-1012", name: "Nazmul Hasan", phone: "01876-543210", totalOrders: 3, totalSpent: 4250, lastOrder: "12 May 2024", status: "Inactive", avatarColor: AVATAR_PALETTE[5], location: "Shahbagh, Dhaka, Bangladesh" },
  { id: "CUST-1013", name: "Taslima Begum", phone: "01765-432109", totalOrders: 7, totalSpent: 9870, lastOrder: "13 May 2024", status: "Active", avatarColor: AVATAR_PALETTE[6], location: "Dhanmondi, Dhaka, Bangladesh" },
  { id: "CUST-1014", name: "Jahid Hossain", phone: "01911-223344", totalOrders: 11, totalSpent: 16980, lastOrder: "17 May 2024", status: "Active", avatarColor: AVATAR_PALETTE[7], location: "Halishahar, Chattogram, Bangladesh" },
  { id: "CUST-1015", name: "Khadija Akter", phone: "01611-334455", totalOrders: 4, totalSpent: 6230, lastOrder: "10 May 2024", status: "Inactive", avatarColor: AVATAR_PALETTE[8], location: "Uttara, Dhaka, Bangladesh" },
  { id: "CUST-1016", name: "Biplob Saha", phone: "01833-445566", totalOrders: 6, totalSpent: 7560, lastOrder: "11 May 2024", status: "Active", avatarColor: AVATAR_PALETTE[9], location: "GEC Circle, Chattogram, Bangladesh" },
];

export type DetailOrderStatus = "Delivered" | "Processing" | "Cancelled";

export interface DetailOrder {
  id: string;
  date: string;
  status: DetailOrderStatus;
  amount: number;
}

export type CallOutcome = "Successful" | "No Answer";

export interface DetailCall {
  date: string;
  time: string;
  note: string;
  outcome: CallOutcome;
}

export const customerDetails: Record<string, { recentOrders: DetailOrder[]; aiCallHistory: DetailCall[] }> = {
  "CUST-1007": {
    recentOrders: [
      { id: "#ORD-10048", date: "17 May 2024", status: "Delivered", amount: 2350 },
      { id: "#ORD-10032", date: "15 May 2024", status: "Delivered", amount: 1860 },
      { id: "#ORD-10021", date: "12 May 2024", status: "Processing", amount: 2780 },
    ],
    aiCallHistory: [
      { date: "17 May 2024", time: "10:30 AM", note: "Order Updated (+2 items)", outcome: "Successful" },
      { date: "15 May 2024", time: "09:15 AM", note: "Interested in offers", outcome: "Successful" },
      { date: "13 May 2024", time: "11:40 AM", note: "No Answer", outcome: "No Answer" },
    ],
  },
  "CUST-1008": {
    recentOrders: [
      { id: "#ORD-10041", date: "16 May 2024", status: "Delivered", amount: 1450 },
      { id: "#ORD-10018", date: "10 May 2024", status: "Delivered", amount: 980 },
    ],
    aiCallHistory: [
      { date: "16 May 2024", time: "02:05 PM", note: "Order confirmed", outcome: "Successful" },
      { date: "09 May 2024", time: "04:20 PM", note: "Asked about delivery time", outcome: "Successful" },
    ],
  },
  "CUST-1009": {
    recentOrders: [
      { id: "#ORD-10052", date: "17 May 2024", status: "Processing", amount: 3200 },
      { id: "#ORD-10039", date: "14 May 2024", status: "Delivered", amount: 2100 },
    ],
    aiCallHistory: [
      { date: "17 May 2024", time: "11:00 AM", note: "Bulk order inquiry", outcome: "Successful" },
      { date: "12 May 2024", time: "01:30 PM", note: "Requested callback", outcome: "Successful" },
    ],
  },
  "CUST-1010": {
    recentOrders: [{ id: "#ORD-10009", date: "15 May 2024", status: "Cancelled", amount: 650 }],
    aiCallHistory: [
      { date: "15 May 2024", time: "05:45 PM", note: "No Answer", outcome: "No Answer" },
      { date: "08 May 2024", time: "03:10 PM", note: "No Answer", outcome: "No Answer" },
    ],
  },
  "CUST-1011": {
    recentOrders: [
      { id: "#ORD-10044", date: "14 May 2024", status: "Delivered", amount: 1450 },
      { id: "#ORD-10025", date: "11 May 2024", status: "Delivered", amount: 890 },
    ],
    aiCallHistory: [{ date: "14 May 2024", time: "10:50 AM", note: "Order Updated (+1 item)", outcome: "Successful" }],
  },
  "CUST-1012": {
    recentOrders: [{ id: "#ORD-10007", date: "12 May 2024", status: "Delivered", amount: 720 }],
    aiCallHistory: [{ date: "12 May 2024", time: "06:15 PM", note: "No Answer", outcome: "No Answer" }],
  },
  "CUST-1013": {
    recentOrders: [
      { id: "#ORD-10036", date: "13 May 2024", status: "Delivered", amount: 1200 },
      { id: "#ORD-10012", date: "07 May 2024", status: "Delivered", amount: 950 },
    ],
    aiCallHistory: [{ date: "13 May 2024", time: "09:40 AM", note: "Interested in offers", outcome: "Successful" }],
  },
  "CUST-1014": {
    recentOrders: [
      { id: "#ORD-10047", date: "17 May 2024", status: "Processing", amount: 2680 },
      { id: "#ORD-10030", date: "13 May 2024", status: "Delivered", amount: 1990 },
    ],
    aiCallHistory: [{ date: "17 May 2024", time: "12:20 PM", note: "Order confirmed", outcome: "Successful" }],
  },
  "CUST-1015": {
    recentOrders: [{ id: "#ORD-10005", date: "10 May 2024", status: "Cancelled", amount: 540 }],
    aiCallHistory: [{ date: "10 May 2024", time: "07:00 PM", note: "No Answer", outcome: "No Answer" }],
  },
  "CUST-1016": {
    recentOrders: [
      { id: "#ORD-10029", date: "11 May 2024", status: "Delivered", amount: 1340 },
      { id: "#ORD-10014", date: "05 May 2024", status: "Delivered", amount: 860 },
    ],
    aiCallHistory: [{ date: "11 May 2024", time: "08:25 AM", note: "Interested in offers", outcome: "Successful" }],
  },
};
