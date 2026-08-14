/**
 * lib/db.ts — সহজ ফাইল-ভিত্তিক JSON ডাটাবেস
 * ================================================
 * প্রোডাকশনে বড় স্কেলে গেলে এটাকে Postgres/MySQL/Supabase দিয়ে বদলাতে
 * পারবে, কিন্তু এখন ডেমো/পাইলট চালানোর জন্য এটাই যথেষ্ট এবং কোনো
 * external service সেটআপ ছাড়াই সাথে সাথে কাজ করে।
 *
 * ডেটা /data ফোল্ডারে JSON ফাইল হিসেবে সেভ থাকে।
 */
import fs from "fs";
import path from "path";

const DATA_DIR = path.join(process.cwd(), "data");

if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

function filePath(name: string) {
  return path.join(DATA_DIR, `${name}.json`);
}

function readJSON<T>(name: string, fallback: T): T {
  const p = filePath(name);
  if (!fs.existsSync(p)) {
    fs.writeFileSync(p, JSON.stringify(fallback, null, 2));
    return fallback;
  }
  try {
    return JSON.parse(fs.readFileSync(p, "utf-8"));
  } catch {
    return fallback;
  }
}

function writeJSON<T>(name: string, data: T) {
  fs.writeFileSync(filePath(name), JSON.stringify(data, null, 2));
}

// ---------------------------------------------------------------------------
// টাইপ ডেফিনিশন
// ---------------------------------------------------------------------------
export interface Order {
  id: string;
  customerName: string;
  customerPhone: string;
  items: { name: string; quantity: number; price: number }[];
  total: number;
  status: "pending" | "confirmed" | "cancelled" | "calling";
  createdAt: string;
}

export interface AICallSettings {
  callMode: "Auto Call" | "Manual Only";
  callingStart: string;
  callingEnd: string;
  maxAttempts: number;
  nightOrderAction?: string;
  script?: string;
  suggestDeals?: boolean;
  recordCalls?: boolean;
  sendSms?: boolean;
  upsellOfferId?: string;
  callerNumbers: { id: string; number: string; isPrimary: boolean }[];
}

export interface AICallLog {
  id: string;
  orderId: string;
  customerPhone: string;
  status: "queued" | "ringing" | "in_progress" | "completed" | "failed" | "no_answer";
  outcome?: "upsell_accepted" | "declined" | "order_confirmed" | "no_answer";
  transcript?: { role: "ai" | "customer"; text: string; at: string }[];
  startedAt?: string;
  endedAt?: string;
  createdAt: string;
}

// ---------------------------------------------------------------------------
// Orders
// ---------------------------------------------------------------------------
export function getOrders(): Order[] {
  return readJSON<Order[]>("orders", []);
}

export function getOrder(id: string): Order | undefined {
  return getOrders().find((o) => o.id === id);
}

export function createOrder(data: Omit<Order, "id" | "createdAt" | "status">): Order {
  const orders = getOrders();
  const order: Order = {
    ...data,
    id: `ORD${Date.now()}`,
    status: "pending",
    createdAt: new Date().toISOString(),
  };
  orders.unshift(order);
  writeJSON("orders", orders);
  return order;
}

export function updateOrderStatus(id: string, status: Order["status"]) {
  const orders = getOrders();
  const idx = orders.findIndex((o) => o.id === id);
  if (idx === -1) return null;
  orders[idx].status = status;
  writeJSON("orders", orders);
  return orders[idx];
}

// ---------------------------------------------------------------------------
// AI Call Settings
// ---------------------------------------------------------------------------
const DEFAULT_SETTINGS: AICallSettings = {
  callMode: "Auto Call",
  callingStart: "09:00 AM",
  callingEnd: "09:00 PM",
  maxAttempts: 3,
  callerNumbers: [],
};

export function getAICallSettings(): AICallSettings {
  return readJSON<AICallSettings>("ai_call_settings", DEFAULT_SETTINGS);
}

export function saveAICallSettings(settings: AICallSettings) {
  writeJSON("ai_call_settings", settings);
  return settings;
}

// ---------------------------------------------------------------------------
// AI Call Logs
// ---------------------------------------------------------------------------
export function getAICalls(): AICallLog[] {
  return readJSON<AICallLog[]>("ai_calls", []);
}

export function getAICall(id: string): AICallLog | undefined {
  return getAICalls().find((c) => c.id === id);
}

export function createAICallLog(orderId: string, customerPhone: string): AICallLog {
  const calls = getAICalls();
  const call: AICallLog = {
    id: `CALL${Date.now()}`,
    orderId,
    customerPhone,
    status: "queued",
    createdAt: new Date().toISOString(),
  };
  calls.unshift(call);
  writeJSON("ai_calls", calls);
  return call;
}

export function updateAICallLog(id: string, patch: Partial<AICallLog>) {
  const calls = getAICalls();
  const idx = calls.findIndex((c) => c.id === id);
  if (idx === -1) return null;
  calls[idx] = { ...calls[idx], ...patch };
  writeJSON("ai_calls", calls);
  return calls[idx];
}

export function appendTranscriptLine(id: string, role: "ai" | "customer", text: string) {
  const calls = getAICalls();
  const idx = calls.findIndex((c) => c.id === id);
  if (idx === -1) return null;
  if (!calls[idx].transcript) calls[idx].transcript = [];
  calls[idx].transcript!.push({ role, text, at: new Date().toISOString() });
  writeJSON("ai_calls", calls);
  return calls[idx];
}
