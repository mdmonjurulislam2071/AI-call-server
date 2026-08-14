export interface ProductListStat {
  label: string;
  value: string;
  subtitle: string;
  icon: "total" | "categories" | "low-stock" | "out-of-stock" | "value";
  bg: string;
  fg: string;
}

export const productListStats: ProductListStat[] = [
  { label: "Total Products", value: "236", subtitle: "Active: 198 | Inactive: 38", icon: "total", bg: "#EFF6FF", fg: "#2563EB" },
  { label: "Categories", value: "18", subtitle: "Manage your product categories", icon: "categories", bg: "#DCFCE7", fg: "#16A34A" },
  { label: "Low Stock Items", value: "24", subtitle: "Products running low on stock", icon: "low-stock", bg: "#FEF3C7", fg: "#D97706" },
  { label: "Out of Stock", value: "6", subtitle: "Products out of stock", icon: "out-of-stock", bg: "#F3E8FF", fg: "#7C3AED" },
  { label: "Total Value", value: "৳12,45,680", subtitle: "Total inventory value", icon: "value", bg: "#E0F2FE", fg: "#0284C7" },
];

export type ProductRowStatus = "Active" | "Inactive" | "Out of Stock";

export interface ProductRow {
  id: string;
  name: string;
  category: string;
  price: number;
  stock: number;
  status: ProductRowStatus;
}

export const productRows: ProductRow[] = [
  { id: "PROD-301", name: "Shampoo", category: "Personal Care", price: 450, stock: 120, status: "Active" },
  { id: "PROD-302", name: "Soap", category: "Personal Care", price: 250, stock: 80, status: "Active" },
  { id: "PROD-303", name: "Toothpaste", category: "Personal Care", price: 250, stock: 150, status: "Active" },
  { id: "PROD-304", name: "Face Wash", category: "Personal Care", price: 300, stock: 60, status: "Active" },
  { id: "PROD-305", name: "Hair Oil", category: "Personal Care", price: 420, stock: 45, status: "Active" },
  { id: "PROD-306", name: "Body Lotion", category: "Personal Care", price: 380, stock: 70, status: "Active" },
  { id: "PROD-307", name: "Conditioner", category: "Personal Care", price: 350, stock: 55, status: "Active" },
  { id: "PROD-308", name: "Hand Wash", category: "Personal Care", price: 220, stock: 90, status: "Inactive" },
  { id: "PROD-309", name: "Hand Sanitizer", category: "Personal Care", price: 180, stock: 0, status: "Out of Stock" },
  { id: "PROD-310", name: "Shaving Cream", category: "Personal Care", price: 260, stock: 25, status: "Active" },
];

export interface ProductCategory {
  name: string;
  count: number;
  bg: string;
  fg: string;
}

export const productCategories: ProductCategory[] = [
  { name: "Personal Care", count: 68, bg: "#CCFBF1", fg: "#0D9488" },
  { name: "Home Care", count: 42, bg: "#FFEDD5", fg: "#EA580C" },
  { name: "Food & Beverages", count: 36, bg: "#FEF3C7", fg: "#D97706" },
  { name: "Baby Care", count: 28, bg: "#FCE7F3", fg: "#DB2777" },
  { name: "Health Care", count: 24, bg: "#F3E8FF", fg: "#7C3AED" },
  { name: "Others", count: 38, bg: "#DBEAFE", fg: "#2563EB" },
];

export interface LowStockProduct {
  name: string;
  left: number;
}

export const lowStockProducts: LowStockProduct[] = [
  { name: "Hair Oil", left: 45 },
  { name: "Conditioner", left: 55 },
  { name: "Face Wash", left: 60 },
  { name: "Body Lotion", left: 70 },
  { name: "Soap", left: 80 },
];
