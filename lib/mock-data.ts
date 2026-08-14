export type CustomerStatus = "active" | "inactive";

export interface Customer {
  id: string;
  name: string;
  phone: string;
  email: string;
  address: string;
  status: CustomerStatus;
  totalOrders: number;
  totalSpent: number;
  joinedAt: string;
  notes: string;
}

export type OrderStatus = "pending" | "confirmed" | "delivered" | "cancelled";

export interface OrderItem {
  productId: string;
  name: string;
  qty: number;
  price: number;
}

export interface Order {
  id: string;
  customerId: string;
  customerName: string;
  items: OrderItem[];
  total: number;
  status: OrderStatus;
  placedAt: string;
  channel: "AI Call" | "Manual" | "Website";
}

export type ProductStatus = "in-stock" | "low-stock" | "out-of-stock";

export interface Product {
  id: string;
  name: string;
  sku: string;
  category: string;
  price: number;
  stock: number;
  status: ProductStatus;
  description: string;
}

export type OfferStatus = "active" | "scheduled" | "expired";

export interface Offer {
  id: string;
  title: string;
  code: string;
  discount: string;
  status: OfferStatus;
  validFrom: string;
  validTo: string;
  redemptions: number;
  description: string;
}

export type CallOutcome =
  | "order-placed"
  | "callback-requested"
  | "no-answer"
  | "declined";
export type CallSentiment = "positive" | "neutral" | "negative";

export interface TranscriptLine {
  speaker: "AI" | "Customer";
  text: string;
  timestamp: string;
}

export interface AICall {
  id: string;
  customerId: string;
  customerName: string;
  phone: string;
  duration: string;
  outcome: CallOutcome;
  sentiment: CallSentiment;
  date: string;
  summary: string;
  transcript: TranscriptLine[];
}

export const customers: Customer[] = [
  { id: "CUST-1001", name: "Rahim Uddin", phone: "+880 1711-223344", email: "rahim.uddin@example.com", address: "House 12, Road 5, Dhanmondi, Dhaka", status: "active", totalOrders: 14, totalSpent: 48200, joinedAt: "2025-02-11", notes: "Prefers Bengali. Repeat customer for skincare bundle." },
  { id: "CUST-1002", name: "Fatima Akhter", phone: "+880 1822-334455", email: "fatima.akhter@example.com", address: "Flat 4B, Bashundhara R/A, Dhaka", status: "active", totalOrders: 9, totalSpent: 27650, joinedAt: "2025-03-22", notes: "Sensitive to delivery delays, always confirm ETA." },
  { id: "CUST-1003", name: "Karim Sheikh", phone: "+880 1933-445566", email: "karim.sheikh@example.com", address: "Sector 7, Uttara, Dhaka", status: "inactive", totalOrders: 2, totalSpent: 3400, joinedAt: "2025-05-02", notes: "No response on last 2 AI calls." },
  { id: "CUST-1004", name: "Nusrat Jahan", phone: "+880 1644-556677", email: "nusrat.jahan@example.com", address: "Agrabad, Chattogram", status: "active", totalOrders: 21, totalSpent: 71300, joinedAt: "2024-11-08", notes: "VIP — always offer loyalty discount." },
  { id: "CUST-1005", name: "Sabbir Hossain", phone: "+880 1555-667788", email: "sabbir.hossain@example.com", address: "GEC Circle, Chattogram", status: "active", totalOrders: 5, totalSpent: 12800, joinedAt: "2025-06-14", notes: "Interested in bulk orders for reselling." },
  { id: "CUST-1006", name: "Taslima Begum", phone: "+880 1766-778899", email: "taslima.begum@example.com", address: "Zindabazar, Sylhet", status: "inactive", totalOrders: 1, totalSpent: 1200, joinedAt: "2025-07-01", notes: "Requested callback, not yet contacted." },
  { id: "CUST-1007", name: "Rahim Uddin", phone: "+880 1712-345678", email: "rahim.uddin2@example.com", address: "Mirpur, Dhaka, Bangladesh", status: "active", totalOrders: 12, totalSpent: 18560, joinedAt: "2024-09-14", notes: "Frequent AI call customer, responsive to bundle offers." },
  { id: "CUST-1008", name: "Salma Akter", phone: "+880 1823-456789", email: "salma.akter@example.com", address: "Bashundhara R/A, Dhaka, Bangladesh", status: "active", totalOrders: 8, totalSpent: 12340, joinedAt: "2024-10-02", notes: "Prefers evening calls." },
  { id: "CUST-1009", name: "Abdul Karim", phone: "+880 1934-567890", email: "abdul.karim@example.com", address: "Agrabad, Chattogram, Bangladesh", status: "active", totalOrders: 15, totalSpent: 25780, joinedAt: "2024-08-19", notes: "Regularly asks about bulk pricing." },
  { id: "CUST-1010", name: "Mizanur Rahman", phone: "+880 1987-654321", email: "mizanur.rahman@example.com", address: "GEC Circle, Chattogram, Bangladesh", status: "inactive", totalOrders: 5, totalSpent: 8450, joinedAt: "2024-12-01", notes: "Last two AI calls went unanswered." },
  { id: "CUST-1011", name: "Farida Yasmin", phone: "+880 1567-890123", email: "farida.yasmin@example.com", address: "Zindabazar, Sylhet, Bangladesh", status: "active", totalOrders: 9, totalSpent: 15630, joinedAt: "2025-01-06", notes: "Asks for delivery updates via SMS." },
  { id: "CUST-1012", name: "Nazmul Hasan", phone: "+880 1876-543210", email: "nazmul.hasan@example.com", address: "Shahbagh, Dhaka, Bangladesh", status: "inactive", totalOrders: 3, totalSpent: 4250, joinedAt: "2025-02-27", notes: "Low engagement, consider re-engagement offer." },
  { id: "CUST-1013", name: "Taslima Begum", phone: "+880 1765-432109", email: "taslima.begum2@example.com", address: "Dhanmondi, Dhaka, Bangladesh", status: "active", totalOrders: 7, totalSpent: 9870, joinedAt: "2025-01-30", notes: "Interested in seasonal offers." },
  { id: "CUST-1014", name: "Jahid Hossain", phone: "+880 1911-223344", email: "jahid.hossain@example.com", address: "Halishahar, Chattogram, Bangladesh", status: "active", totalOrders: 11, totalSpent: 16980, joinedAt: "2024-11-21", notes: "Consistent repeat customer." },
  { id: "CUST-1015", name: "Khadija Akter", phone: "+880 1611-334455", email: "khadija.akter@example.com", address: "Uttara, Dhaka, Bangladesh", status: "inactive", totalOrders: 4, totalSpent: 6230, joinedAt: "2025-03-11", notes: "Price-sensitive, responds to discount codes." },
  { id: "CUST-1016", name: "Biplob Saha", phone: "+880 1833-445566", email: "biplob.saha@example.com", address: "GEC Circle, Chattogram, Bangladesh", status: "active", totalOrders: 6, totalSpent: 7560, joinedAt: "2025-02-08", notes: "New customer, onboarded via referral." },
];

export const products: Product[] = [
  { id: "PROD-201", name: "Glow Serum 30ml", sku: "GLW-SER-30", category: "Skincare", price: 950, stock: 128, status: "in-stock", description: "Vitamin C brightening serum for daily use." },
  { id: "PROD-202", name: "Herbal Hair Oil 100ml", sku: "HRB-OIL-100", category: "Haircare", price: 480, stock: 12, status: "low-stock", description: "Cold-pressed herbal oil blend for hair fall control." },
  { id: "PROD-203", name: "Matte Lipstick - Ruby Red", sku: "LIP-MAT-RR", category: "Cosmetics", price: 650, stock: 0, status: "out-of-stock", description: "Long-lasting matte finish lipstick." },
  { id: "PROD-204", name: "Sunscreen SPF50+ 60ml", sku: "SUN-SPF-60", category: "Skincare", price: 890, stock: 74, status: "in-stock", description: "Broad spectrum, non-greasy sunscreen lotion." },
  { id: "PROD-205", name: "Whitening Facial Kit", sku: "FAC-KIT-WHT", category: "Skincare", price: 1450, stock: 30, status: "in-stock", description: "5-step facial kit for glowing skin." },
  { id: "PROD-206", name: "Perfume Mist 50ml", sku: "PER-MST-50", category: "Fragrance", price: 1100, stock: 8, status: "low-stock", description: "Long-lasting floral fragrance body mist." },
  { id: "PROD-301", name: "Shampoo", sku: "PC-SHM-001", category: "Personal Care", price: 450, stock: 120, status: "in-stock", description: "Everyday nourishing shampoo for all hair types." },
  { id: "PROD-302", name: "Soap", sku: "PC-SOP-002", category: "Personal Care", price: 250, stock: 80, status: "low-stock", description: "Gentle moisturizing bath soap bar." },
  { id: "PROD-303", name: "Toothpaste", sku: "PC-TPS-003", category: "Personal Care", price: 250, stock: 150, status: "in-stock", description: "Fluoride toothpaste for cavity protection." },
  { id: "PROD-304", name: "Face Wash", sku: "PC-FWS-004", category: "Personal Care", price: 300, stock: 60, status: "low-stock", description: "Oil-control face wash for daily use." },
  { id: "PROD-305", name: "Hair Oil", sku: "PC-HRO-005", category: "Personal Care", price: 420, stock: 45, status: "low-stock", description: "Nourishing hair oil blend for scalp care." },
  { id: "PROD-306", name: "Body Lotion", sku: "PC-BDL-006", category: "Personal Care", price: 380, stock: 70, status: "low-stock", description: "Hydrating body lotion for daily moisture." },
  { id: "PROD-307", name: "Conditioner", sku: "PC-CND-007", category: "Personal Care", price: 350, stock: 55, status: "low-stock", description: "Smoothing conditioner for frizz-free hair." },
  { id: "PROD-308", name: "Hand Wash", sku: "PC-HDW-008", category: "Personal Care", price: 220, stock: 90, status: "in-stock", description: "Antibacterial hand wash, currently delisted." },
  { id: "PROD-309", name: "Hand Sanitizer", sku: "PC-HSN-009", category: "Personal Care", price: 180, stock: 0, status: "out-of-stock", description: "70% alcohol-based hand sanitizer gel." },
  { id: "PROD-310", name: "Shaving Cream", sku: "PC-SHV-010", category: "Personal Care", price: 260, stock: 25, status: "low-stock", description: "Smooth lather shaving cream for sensitive skin." },
];

export const offers: Offer[] = [
  { id: "OFF-301", title: "Eid Mega Sale", code: "EID25", discount: "25% off", status: "active", validFrom: "2026-08-01", validTo: "2026-08-20", redemptions: 214, description: "Storewide discount for the Eid shopping season." },
  { id: "OFF-302", title: "First Order Discount", code: "WELCOME10", discount: "10% off", status: "active", validFrom: "2026-01-01", validTo: "2026-12-31", redemptions: 892, description: "Automatically offered by AI on a customer's first call." },
  { id: "OFF-303", title: "Skincare Bundle Deal", code: "GLOW3", discount: "Buy 2 Get 1 Free", status: "scheduled", validFrom: "2026-09-01", validTo: "2026-09-15", redemptions: 0, description: "Bundle offer for skincare category, launching next month." },
  { id: "OFF-304", title: "Winter Clearance", code: "WINTER20", discount: "20% off", status: "expired", validFrom: "2025-12-01", validTo: "2026-01-15", redemptions: 356, description: "Seasonal clearance on select haircare items." },
  { id: "OFF-305", title: "Shampoo 10% OFF", code: "SHAMP10", discount: "10% off", status: "active", validFrom: "2026-05-10", validTo: "2026-05-20", redemptions: 142, description: "On all shampoo products." },
  { id: "OFF-306", title: "Face Wash Buy 1 Get 1", code: "FACE1G1", discount: "Buy 1 Get 1", status: "active", validFrom: "2026-05-08", validTo: "2026-05-18", redemptions: 96, description: "Buy any 1 face wash get 1 free." },
  { id: "OFF-307", title: "Toothpaste 15% OFF", code: "TOOTH15", discount: "15% off", status: "active", validFrom: "2026-05-12", validTo: "2026-05-22", redemptions: 88, description: "On all toothpaste." },
  { id: "OFF-308", title: "Combo Pack Offer", code: "COMBO20", discount: "20% off", status: "scheduled", validFrom: "2026-05-15", validTo: "2026-05-25", redemptions: 0, description: "Save more on combo packs." },
  { id: "OFF-309", title: "Free Delivery Offer", code: "FREEDEL", discount: "Free Delivery", status: "active", validFrom: "2026-05-01", validTo: "2026-05-31", redemptions: 421, description: "On order above ৳1,000." },
  { id: "OFF-310", title: "Weekend Special", code: "WEEKEND12", discount: "12% off", status: "active", validFrom: "2026-05-11", validTo: "2026-05-26", redemptions: 203, description: "Special discount on weekends." },
  { id: "OFF-311", title: "Summer Sale", code: "SUMMER25", discount: "Up to 25% off", status: "scheduled", validFrom: "2026-06-01", validTo: "2026-06-15", redemptions: 0, description: "Big savings for summer." },
  { id: "OFF-312", title: "Old Year Clearance", code: "OLDYEAR30", discount: "30% off", status: "expired", validFrom: "2026-04-01", validTo: "2026-04-10", redemptions: 267, description: "Clearance sale offer." },
];

export const orders: Order[] = [
  { id: "ORD-5001", customerId: "CUST-1001", customerName: "Rahim Uddin", items: [{ productId: "PROD-201", name: "Glow Serum 30ml", qty: 2, price: 950 }, { productId: "PROD-204", name: "Sunscreen SPF50+ 60ml", qty: 1, price: 890 }], total: 2790, status: "confirmed", placedAt: "2026-08-09 14:22", channel: "AI Call" },
  { id: "ORD-5002", customerId: "CUST-1002", customerName: "Fatima Akhter", items: [{ productId: "PROD-205", name: "Whitening Facial Kit", qty: 1, price: 1450 }], total: 1450, status: "pending", placedAt: "2026-08-10 09:05", channel: "AI Call" },
  { id: "ORD-5003", customerId: "CUST-1004", customerName: "Nusrat Jahan", items: [{ productId: "PROD-206", name: "Perfume Mist 50ml", qty: 2, price: 1100 }, { productId: "PROD-201", name: "Glow Serum 30ml", qty: 1, price: 950 }], total: 3150, status: "delivered", placedAt: "2026-08-05 11:40", channel: "Website" },
  { id: "ORD-5004", customerId: "CUST-1005", customerName: "Sabbir Hossain", items: [{ productId: "PROD-202", name: "Herbal Hair Oil 100ml", qty: 5, price: 480 }], total: 2400, status: "confirmed", placedAt: "2026-08-08 16:10", channel: "Manual" },
  { id: "ORD-5005", customerId: "CUST-1001", customerName: "Rahim Uddin", items: [{ productId: "PROD-203", name: "Matte Lipstick - Ruby Red", qty: 1, price: 650 }], total: 650, status: "cancelled", placedAt: "2026-08-02 13:00", channel: "AI Call" },
  { id: "ORD-5006", customerId: "CUST-1004", customerName: "Nusrat Jahan", items: [{ productId: "PROD-205", name: "Whitening Facial Kit", qty: 1, price: 1450 }, { productId: "PROD-204", name: "Sunscreen SPF50+ 60ml", qty: 1, price: 890 }], total: 2340, status: "pending", placedAt: "2026-08-11 10:15", channel: "AI Call" },
];

export const aiCalls: AICall[] = [
  {
    id: "CALL-9001",
    customerId: "CUST-1001",
    customerName: "Rahim Uddin",
    phone: "+880 1711-223344",
    duration: "3m 42s",
    outcome: "order-placed",
    sentiment: "positive",
    date: "2026-08-09 14:18",
    summary: "Customer reordered Glow Serum and added Sunscreen after AI suggested the bundle discount.",
    transcript: [
      { speaker: "AI", text: "Hello Rahim! This is your AI assistant from Sales Caller. How can I help you today?", timestamp: "00:01" },
      { speaker: "Customer", text: "Hi, I want to order the Glow Serum again.", timestamp: "00:07" },
      { speaker: "AI", text: "Sure! I can add 2 bottles of Glow Serum. Would you also like Sunscreen SPF50+? It pairs well and there's a small bundle discount today.", timestamp: "00:15" },
      { speaker: "Customer", text: "Okay sure, add one Sunscreen too.", timestamp: "00:26" },
      { speaker: "AI", text: "Great, your order total is 2790 Taka. Shall I confirm delivery to your Dhanmondi address?", timestamp: "00:35" },
      { speaker: "Customer", text: "Yes, that's correct.", timestamp: "00:41" },
      { speaker: "AI", text: "Perfect, your order is confirmed. Thank you Rahim!", timestamp: "00:47" },
    ],
  },
  {
    id: "CALL-9002",
    customerId: "CUST-1002",
    customerName: "Fatima Akhter",
    phone: "+880 1822-334455",
    duration: "2m 10s",
    outcome: "callback-requested",
    sentiment: "neutral",
    date: "2026-08-10 09:02",
    summary: "Customer was busy and asked to be called back in the evening about the Facial Kit order.",
    transcript: [
      { speaker: "AI", text: "Hi Fatima, calling about the Whitening Facial Kit you asked about. Is now a good time?", timestamp: "00:01" },
      { speaker: "Customer", text: "Actually I'm at work right now, can you call after 7pm?", timestamp: "00:09" },
      { speaker: "AI", text: "Of course, I'll call back after 7 PM today. Have a great day!", timestamp: "00:14" },
    ],
  },
  {
    id: "CALL-9003",
    customerId: "CUST-1003",
    customerName: "Karim Sheikh",
    phone: "+880 1933-445566",
    duration: "0m 0s",
    outcome: "no-answer",
    sentiment: "neutral",
    date: "2026-08-07 17:30",
    summary: "No answer after 3 rings. Scheduled for automatic retry tomorrow.",
    transcript: [],
  },
  {
    id: "CALL-9004",
    customerId: "CUST-1006",
    customerName: "Taslima Begum",
    phone: "+880 1766-778899",
    duration: "1m 55s",
    outcome: "declined",
    sentiment: "negative",
    date: "2026-08-06 12:44",
    summary: "Customer said prices were too high compared to local shop and declined the offer.",
    transcript: [
      { speaker: "AI", text: "Hello Taslima, we have a special 25% Eid discount on your favorite hair oil. Interested?", timestamp: "00:01" },
      { speaker: "Customer", text: "It's still expensive compared to the shop near my house.", timestamp: "00:12" },
      { speaker: "AI", text: "I understand. Would a bigger bundle discount help next time?", timestamp: "00:20" },
      { speaker: "Customer", text: "Maybe later, not now.", timestamp: "00:27" },
    ],
  },
  {
    id: "CALL-9005",
    customerId: "CUST-1004",
    customerName: "Nusrat Jahan",
    phone: "+880 1644-556677",
    duration: "4m 05s",
    outcome: "order-placed",
    sentiment: "positive",
    date: "2026-08-11 10:08",
    summary: "VIP customer placed a repeat order for Facial Kit and Sunscreen, loyalty discount applied.",
    transcript: [
      { speaker: "AI", text: "Hi Nusrat, as one of our VIP customers, you get an extra 5% off today. Would you like your usual Facial Kit?", timestamp: "00:02" },
      { speaker: "Customer", text: "Yes please, and add a sunscreen as well.", timestamp: "00:11" },
      { speaker: "AI", text: "Done! Total after your loyalty discount is 2340 Taka. Confirm delivery to Agrabad address?", timestamp: "00:19" },
      { speaker: "Customer", text: "Yes, confirmed.", timestamp: "00:24" },
    ],
  },
];

export function getCustomerById(id: string) {
  return customers.find((c) => c.id === id);
}
export function getOrdersForCustomer(id: string) {
  return orders.filter((o) => o.customerId === id);
}
export function getOrderById(id: string) {
  return orders.find((o) => o.id === id);
}
export function getProductById(id: string) {
  return products.find((p) => p.id === id);
}
export function getOfferById(id: string) {
  return offers.find((o) => o.id === id);
}
export function getCallById(id: string) {
  return aiCalls.find((c) => c.id === id);
}
