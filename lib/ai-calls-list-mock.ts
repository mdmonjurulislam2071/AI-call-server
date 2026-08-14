export interface CallListStat {
  label: string;
  value: string;
  delta: string;
  direction: "up" | "down";
  extra?: string;
  icon: "total" | "success" | "progress" | "failed" | "orders";
  bg: string;
  fg: string;
}

export const callListStats: CallListStat[] = [
  { label: "Total Calls", value: "856", delta: "22.1% vs last 7 days", direction: "up", icon: "total", bg: "#F3E8FF", fg: "#7C3AED" },
  { label: "Successful Calls", value: "642", delta: "20.3% vs last 7 days", direction: "up", icon: "success", bg: "#DCFCE7", fg: "#16A34A" },
  { label: "In Progress", value: "120", delta: "10.2% vs last 7 days", direction: "up", icon: "progress", bg: "#FFEDD5", fg: "#EA580C" },
  { label: "Failed Calls", value: "94", delta: "8.6% vs last 7 days", direction: "down", icon: "failed", bg: "#FEE2E2", fg: "#DC2626" },
  { label: "Additional Orders", value: "213", delta: "24.8% vs last 7 days", direction: "up", extra: "Value: ৳56,430", icon: "orders", bg: "#EFF6FF", fg: "#2563EB" },
];

export type CallRowStatus = "Completed" | "In Progress" | "Failed" | "Pending";

export interface CallRow {
  id: string;
  customerId: string;
  customer: string;
  phone: string;
  orderId: string;
  status: CallRowStatus;
  date: string;
  time: string;
  duration: string;
  result: string;
}

export const callRows: CallRow[] = [
  { id: "CALL-9101", customerId: "CUST-1007", customer: "Rahim Uddin", phone: "01712-345678", orderId: "ORD-10048", status: "Completed", date: "17 May 2024", time: "10:30 AM", duration: "03:45", result: "Order Added" },
  { id: "CALL-9102", customerId: "CUST-1008", customer: "Salma Akter", phone: "01823-456789", orderId: "ORD-10047", status: "Completed", date: "17 May 2024", time: "10:22 AM", duration: "02:18", result: "No Interest" },
  { id: "CALL-9103", customerId: "CUST-1009", customer: "Abdul Karim", phone: "01934-567890", orderId: "ORD-10046", status: "In Progress", date: "17 May 2024", time: "10:18 AM", duration: "01:25", result: "—" },
  { id: "CALL-9104", customerId: "CUST-1010", customer: "Mizanur Rahman", phone: "01987-654321", orderId: "ORD-10045", status: "Completed", date: "17 May 2024", time: "10:15 AM", duration: "04:12", result: "Order Added" },
  { id: "CALL-9105", customerId: "CUST-1011", customer: "Farida Yasmin", phone: "01567-890123", orderId: "ORD-10044", status: "Completed", date: "17 May 2024", time: "10:05 AM", duration: "02:54", result: "Order Added" },
  { id: "CALL-9106", customerId: "CUST-1012", customer: "Nazmul Hasan", phone: "01876-543210", orderId: "ORD-10043", status: "Failed", date: "17 May 2024", time: "09:58 AM", duration: "00:30", result: "Call Failed" },
  { id: "CALL-9107", customerId: "CUST-1013", customer: "Taslima Begum", phone: "01765-432109", orderId: "ORD-10042", status: "Completed", date: "17 May 2024", time: "09:45 AM", duration: "03:05", result: "No Interest" },
  { id: "CALL-9108", customerId: "CUST-1014", customer: "Jahid Hossain", phone: "01911-223344", orderId: "ORD-10041", status: "Completed", date: "17 May 2024", time: "09:30 AM", duration: "03:50", result: "Order Added" },
  { id: "CALL-9109", customerId: "CUST-1015", customer: "Khadija Akter", phone: "01611-334455", orderId: "ORD-10040", status: "Pending", date: "", time: "", duration: "—", result: "—" },
  { id: "CALL-9110", customerId: "CUST-1016", customer: "Biplob Saha", phone: "01833-445566", orderId: "ORD-10039", status: "Failed", date: "17 May 2024", time: "09:10 AM", duration: "00:22", result: "No Answer" },
];

export interface TranscriptLine {
  speaker: "AI" | "Customer";
  text: string;
  time: string;
}

export interface AddedProduct {
  name: string;
  qty: number;
  price: number;
}

export interface CallDetail {
  aiAgent: string;
  additionalOrders: string;
  additionalOrderValue: string;
  transcript: TranscriptLine[];
  addedProducts: AddedProduct[];
  note?: string;
}

export const callDetails: Record<string, CallDetail> = {
  "CALL-9101": {
    aiAgent: "AI Sales Assistant",
    additionalOrders: "2 Items",
    additionalOrderValue: "৳1,860",
    transcript: [
      { speaker: "AI", text: "Assalamu Alaikum, Rahim bhai. Apnar order confirm korar jonno call korechi. Apni ki aro kono product nite chan? Amader special offer cholche.", time: "10:30 AM" },
      { speaker: "Customer", text: "Haan, toothpaste ache?", time: "10:31 AM" },
      { speaker: "AI", text: "Haan, toothpaste e 15% discount cholche. Niben?", time: "10:31 AM" },
      { speaker: "Customer", text: "2 ta den.", time: "10:31 AM" },
      { speaker: "AI", text: "Thik ache, 2 ta toothpaste apnar order e add kore dilam. Ar kichu lagbe?", time: "10:32 AM" },
      { speaker: "Customer", text: "Na, ar lagbe na.", time: "10:32 AM" },
      { speaker: "AI", text: "Dhonnobad! Apnar order confirm kora holo.", time: "10:33 AM" },
    ],
    addedProducts: [
      { name: "Toothpaste", qty: 2, price: 500 },
      { name: "Face Wash", qty: 1, price: 300 },
    ],
  },
  "CALL-9102": {
    aiAgent: "AI Sales Assistant",
    additionalOrders: "0 Items",
    additionalOrderValue: "৳0",
    transcript: [
      { speaker: "AI", text: "Assalamu Alaikum Salma apu, apnar last order er upore ekta follow-up call. Notun offer ache, agroho korben?", time: "10:22 AM" },
      { speaker: "Customer", text: "Na dhonnobad, ekhon dorkar nei.", time: "10:23 AM" },
      { speaker: "AI", text: "Thik ache, porer bar dorkar hole janaben. Dhonnobad!", time: "10:23 AM" },
    ],
    addedProducts: [],
  },
  "CALL-9103": {
    aiAgent: "AI Sales Assistant",
    additionalOrders: "—",
    additionalOrderValue: "—",
    transcript: [
      { speaker: "AI", text: "Assalamu Alaikum Abdul bhai, apnar bulk order er byapare kotha bolte call korechi.", time: "10:18 AM" },
      { speaker: "Customer", text: "Bolen, ki offer ache bulk order e?", time: "10:19 AM" },
    ],
    addedProducts: [],
    note: "Call is still in progress...",
  },
  "CALL-9104": {
    aiAgent: "AI Sales Assistant",
    additionalOrders: "1 Item",
    additionalOrderValue: "৳350",
    transcript: [
      { speaker: "AI", text: "Assalamu Alaikum Mizanur bhai, apnar hair oil order ready. Aro kisu nite chan?", time: "10:15 AM" },
      { speaker: "Customer", text: "Conditioner ache? Add koren 1 ta.", time: "10:16 AM" },
      { speaker: "AI", text: "Obossoi, conditioner add kore dilam. Total ৳4,560 hoyeche. Confirm?", time: "10:17 AM" },
      { speaker: "Customer", text: "Hae, confirm.", time: "10:18 AM" },
      { speaker: "AI", text: "Dhonnobad! Apnar order confirm holo.", time: "10:19 AM" },
    ],
    addedProducts: [{ name: "Conditioner", qty: 1, price: 350 }],
  },
  "CALL-9105": {
    aiAgent: "AI Sales Assistant",
    additionalOrders: "1 Item",
    additionalOrderValue: "৳250",
    transcript: [
      { speaker: "AI", text: "Assalamu Alaikum Farida apu, apnar order confirm korar jonno call. Delivery charge free korte parbo jodi aro ৳100 er product nen.", time: "10:05 AM" },
      { speaker: "Customer", text: "Thik ache, soap ekta add koren.", time: "10:06 AM" },
      { speaker: "AI", text: "Add kore dilam, dhonnobad!", time: "10:07 AM" },
    ],
    addedProducts: [{ name: "Soap", qty: 1, price: 250 }],
  },
  "CALL-9106": {
    aiAgent: "AI Sales Assistant",
    additionalOrders: "—",
    additionalOrderValue: "—",
    transcript: [],
    addedProducts: [],
    note: "Call disconnected before the AI agent could connect.",
  },
  "CALL-9107": {
    aiAgent: "AI Sales Assistant",
    additionalOrders: "0 Items",
    additionalOrderValue: "৳0",
    transcript: [
      { speaker: "AI", text: "Assalamu Alaikum Taslima apu, notun facial kit offer ache, nite chan?", time: "09:45 AM" },
      { speaker: "Customer", text: "Na, ekhon lagbe na, porer mash dekhbo.", time: "09:47 AM" },
      { speaker: "AI", text: "Thik ache apu, dhonnobad.", time: "09:48 AM" },
    ],
    addedProducts: [],
  },
  "CALL-9108": {
    aiAgent: "AI Sales Assistant",
    additionalOrders: "1 Item",
    additionalOrderValue: "৳1,220",
    transcript: [
      { speaker: "AI", text: "Assalamu Alaikum Jahid bhai, apnar sunscreen order confirm korte call korechi.", time: "09:30 AM" },
      { speaker: "Customer", text: "Hae, ar ekta serum add koren.", time: "09:32 AM" },
      { speaker: "AI", text: "Serum add kore dilam, total ৳3,890. Confirm?", time: "09:33 AM" },
      { speaker: "Customer", text: "Confirm.", time: "09:33 AM" },
      { speaker: "AI", text: "Dhonnobad!", time: "09:34 AM" },
    ],
    addedProducts: [{ name: "Serum", qty: 1, price: 1220 }],
  },
  "CALL-9109": {
    aiAgent: "AI Sales Assistant",
    additionalOrders: "—",
    additionalOrderValue: "—",
    transcript: [],
    addedProducts: [],
    note: "This call hasn't been placed yet.",
  },
  "CALL-9110": {
    aiAgent: "AI Sales Assistant",
    additionalOrders: "—",
    additionalOrderValue: "—",
    transcript: [],
    addedProducts: [],
    note: "No answer after 3 rings.",
  },
};
