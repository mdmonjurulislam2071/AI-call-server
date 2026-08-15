"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { 
  ShoppingBag, 
  PhoneCall, 
  CheckCircle2, 
  XCircle, 
  Clock, 
  Utensils, 
  Sparkles, 
  Flame, 
  Plus, 
  Minus, 
  RefreshCw,
  X,
  Star,
  ChevronRight
} from "lucide-react";

interface MenuItem {
  id: string;
  name: string;
  category: string;
  price: number;
  originalPrice?: number;
  badge?: string;
  rating?: number;
  image: string;
  description: string;
}

interface CartItem extends MenuItem {
  quantity: number;
}

const MENU_ITEMS: MenuItem[] = [
  {
    id: "item-1",
    name: "শাহি চিকেন বিরিয়ানি (হাফ)",
    category: "বিরিয়ানি",
    price: 250,
    originalPrice: 280,
    badge: "সেরা সেলার 🔥",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=500&auto=format&fit=crop&q=80",
    description: "খাস ঘি ও সুগন্ধি বাসমতী চালে রান্না করা স্পেশাল চিকেন বিরিয়ানি ও ডিম।"
  },
  {
    id: "item-2",
    name: "খাসির কাচ্চি বিরিয়ানি (ফুল)",
    category: "বিরিয়ানি",
    price: 350,
    originalPrice: 420,
    badge: "২০% বিশেষ ছাড় 🎁",
    rating: 5.0,
    image: "https://images.unsplash.com/photo-1633945274405-b6c8069047b0?w=500&auto=format&fit=crop&q=80",
    description: "নরম নরম কচি খাসির মাংসের নরম কাচ্চি আলু ও বাসমতী চাল।"
  },
  {
    id: "item-3",
    name: "স্পেশাল মাটন রেজালা",
    category: "রেজালা ও কারি",
    price: 220,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=500&auto=format&fit=crop&q=80",
    description: "শাহি মসলা ও কাজুবাদামের পেস্টে তৈরি ঘ্রাণযুক্ত মাটন রেজালা।"
  },
  {
    id: "item-4",
    name: "নবাবী বোরহানি (৫০০ মি.লি.)",
    category: "পানীয়",
    price: 60,
    originalPrice: 80,
    badge: "পপুলার 🥤",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=500&auto=format&fit=crop&q=80",
    description: "টক দই, পুদিনা ও শাহি মসলায় তৈরি ঐতিহ্যবাহী ঠান্ডা বোরহানি।"
  },
  {
    id: "item-5",
    name: "ফিরনি ও জর্দা কম্বো",
    category: "মিষ্টি",
    price: 90,
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1517244683847-7456b63c5969?w=500&auto=format&fit=crop&q=80",
    description: "খাটি দুধে তৈরি জাফরানি ফিরনি ও কাজু-কিসমিশ যুক্ত জর্দা।"
  }
];

export default function StorefrontPage() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [customerName, setCustomerName] = useState("রহিম আহমেদ");
  const [customerPhone, setCustomerPhone] = useState("1001");
  const [customerAddress, setCustomerAddress] = useState("ধানমন্ডি ৩২, ঢাকা");
  
  const [activeOrder, setActiveOrder] = useState<any>(null);
  const [activeCall, setActiveCall] = useState<any>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showTrackerModal, setShowTrackerModal] = useState(false);

  // Load saved cart from localStorage on mount
  useEffect(() => {
    try {
      const savedCart = localStorage.getItem("store_cart");
      if (savedCart) {
        setCart(JSON.parse(savedCart));
      } else {
        setCart([{ ...MENU_ITEMS[0], quantity: 1 }]);
      }
    } catch {
      setCart([{ ...MENU_ITEMS[0], quantity: 1 }]);
    }
  }, []);

  // Save cart to localStorage
  useEffect(() => {
    try {
      localStorage.setItem("store_cart", JSON.stringify(cart));
    } catch {}
  }, [cart]);

  // Poll active order & call status
  useEffect(() => {
    if (!activeOrder?.id || !showTrackerModal) return;

    const interval = setInterval(async () => {
      try {
        const resOrders = await fetch("/api/orders");
        if (resOrders.ok) {
          const orders = await resOrders.json();
          const match = orders.find((o: any) => o.id === activeOrder.id);
          if (match) {
            setActiveOrder(match);
          }
        }

        const resCalls = await fetch("/api/ai-calls");
        if (resCalls.ok) {
          const calls = await resCalls.json();
          const matchCall = calls.find((c: any) => c.orderId === activeOrder.id);
          if (matchCall) {
            setActiveCall(matchCall);
          }
        }
      } catch (err) {
        console.error("Order status polling error:", err);
      }
    }, 1500);

    return () => clearInterval(interval);
  }, [activeOrder?.id, showTrackerModal]);

  const addToCart = (item: MenuItem) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.id === item.id);
      if (existing) {
        return prev.map((i) => (i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i));
      }
      return [...prev, { ...item, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const updateQuantity = (id: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) => {
          if (item.id === id) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean) as CartItem[]
    );
  };

  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) return;

    setIsSubmitting(true);
    try {
      const payload = {
        customerName: customerName.trim() || "কাস্টমার",
        customerPhone: customerPhone.trim() || "1001",
        items: cart.map((i) => ({ name: i.name, quantity: i.quantity, price: i.price })),
        upsellItem: "খাসির কাচ্চি বিরিয়ানি (ফুল)",
        upsellDiscountPercent: 20,
        otherOffers: [
          { item: "নবাবী বোরহানি", discountPercent: 25, price: "60 ৳" }
        ]
      };

      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

      if (!res.ok) {
        throw new Error("অর্ডার সাবমিট করতে ব্যর্থ হয়েছে");
      }

      const orderData = await res.json();
      setActiveOrder(orderData);
      setShowTrackerModal(true);
      setIsCartOpen(false);
    } catch (err: any) {
      alert(`সমস্যা: ${err.message || err}`);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-stone-50 text-slate-800 font-sans pb-24 selection:bg-amber-100 selection:text-amber-900">
      {/* Top Navbar */}
      <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-stone-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-amber-500 to-orange-600 flex items-center justify-center shadow-lg shadow-orange-500/20 text-white">
              <Utensils className="w-6 h-6 stroke-[2.5]" />
            </div>
            <div>
              <h1 className="font-extrabold text-xl text-slate-900 leading-tight">ধানমন্ডি শাহি বিরিয়ানি হাউজ</h1>
              <p className="text-xs text-orange-600 font-semibold flex items-center gap-1 mt-0.5">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span>অনলাইন শাহি ফুড ডেলিভারি</span>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link 
              href="/dashboard" 
              className="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-xs font-bold text-white transition shadow-sm"
            >
              🔒 অ্যাডমিন প্যানেল
            </Link>

            <button
              onClick={() => setIsCartOpen(true)}
              className="relative px-4 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-extrabold text-sm flex items-center gap-2 transition shadow-lg shadow-orange-500/25 active:scale-95"
            >
              <ShoppingBag className="w-5 h-5" />
              <span>কার্ট</span>
              {cart.length > 0 && (
                <span className="w-5 h-5 rounded-full bg-white text-orange-600 text-xs font-black flex items-center justify-center shadow-sm ml-1">
                  {cart.reduce((s, i) => s + i.quantity, 0)}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Hero Banner Component */}
      <section className="relative py-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto mt-4">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-amber-600 via-orange-600 to-amber-700 p-8 sm:p-12 text-white shadow-2xl shadow-orange-600/20">
          <div className="relative z-10 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/20 backdrop-blur-md border border-white/30 text-white text-xs font-bold mb-4 shadow-sm">
              <Sparkles className="w-4 h-4 text-amber-300" />
              <span>অর্ডার করলেই সাথে সাথে আপনার ফোনে ডাইরেক্ট কনফার্মেশন কল যাবে!</span>
            </div>
            
            <h2 className="text-3xl sm:text-5xl font-black leading-tight tracking-tight drop-shadow-sm">
              গরম গরম বিরিয়ানি অর্ডার করুন, <span className="text-amber-200">ঘরে বসেই উপভোগ করুন আসল স্বাদ!</span>
            </h2>
            
            <p className="mt-4 text-sm sm:text-base text-amber-100/90 leading-relaxed font-medium">
              অর্ডার সাবমিট করার সাথে সাথেই আপনার নম্বরে কাস্টমার কেয়ার থেকে কনফার্মেশন কল চলে যাবে। অফার উপভোগ করতে ও অর্ডার কনফার্ম করতে <strong className="text-white underline decoration-amber-300 decoration-2">"অ্যাড করে দাও"</strong> অথবা <strong className="text-white underline decoration-emerald-300 decoration-2">"অর্ডার কনফার্ম করুন"</strong> বলুন — সাথে সাথে অর্ডার কনফার্ম হবে!
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button 
                onClick={() => setIsCartOpen(true)}
                className="px-6 py-3 rounded-2xl bg-white text-orange-600 hover:bg-amber-50 font-black text-sm transition shadow-xl shadow-black/10 flex items-center gap-2 active:scale-95"
              >
                <span>এখনই অর্ডার করুন</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* MicroSIP Card overlay */}
          <div className="mt-8 lg:mt-0 lg:absolute lg:right-10 lg:top-1/2 lg:-translate-y-1/2 bg-slate-900/95 border border-white/20 p-6 rounded-2xl shadow-2xl backdrop-blur-md max-w-xs text-white">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-500 text-slate-950 flex items-center justify-center font-bold">
                <PhoneCall className="w-5 h-5 animate-bounce" />
              </div>
              <div>
                <div className="text-xs text-slate-400 font-medium">ইনস্ট্যান্ট কনফার্মেশন টেস্ট নম্বর:</div>
                <div className="text-base font-extrabold text-emerald-400">MicroSIP Extension: 1001</div>
              </div>
            </div>
            <p className="text-xs text-slate-300 bg-slate-950/80 p-3 rounded-xl border border-slate-800 leading-normal">
              ⚡ অর্ডার সাবমিট করলে আপনাকে ডায়াল করতে হবে না — MicroSIP নিজ থেকেই কল রিং পাবে!
            </p>
          </div>
        </div>
      </section>

      {/* Main Menu Catalog */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex items-center justify-between mb-8 border-b border-stone-200 pb-4">
          <div>
            <h3 className="text-2xl font-black text-slate-900 flex items-center gap-2">
              <Flame className="w-6 h-6 text-orange-600" />
              <span>আমাদের জনপ্রিয় শাহি খাবার মেনু</span>
            </h3>
            <p className="text-xs text-slate-500 mt-1 font-medium">পছন্দের সুস্বাদু খাবার নির্বাচন করে কার্টে যোগ করুন</p>
          </div>
        </div>

        {/* Menu Items Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {MENU_ITEMS.map((item) => (
            <div 
              key={item.id}
              className="bg-white border border-stone-200/90 rounded-3xl overflow-hidden transition-all duration-300 hover:shadow-2xl hover:shadow-orange-500/10 hover:-translate-y-1 flex flex-col group"
            >
              <div className="relative h-52 overflow-hidden">
                <img 
                  src={item.image} 
                  alt={item.name} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                {item.badge && (
                  <span className="absolute top-4 left-4 px-3.5 py-1.5 rounded-full bg-orange-600 text-white text-xs font-black shadow-lg">
                    {item.badge}
                  </span>
                )}
                {item.rating && (
                  <span className="absolute top-4 right-4 px-2.5 py-1 rounded-full bg-slate-900/80 backdrop-blur-md text-amber-300 text-xs font-bold flex items-center gap-1 shadow-md">
                    <Star className="w-3.5 h-3.5 fill-amber-300 text-amber-300" />
                    <span>{item.rating}</span>
                  </span>
                )}
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <div className="text-xs text-orange-600 font-extrabold uppercase tracking-wider mb-1">{item.category}</div>
                  <h4 className="font-extrabold text-xl text-slate-900 group-hover:text-orange-600 transition leading-snug">{item.name}</h4>
                  <p className="text-xs text-slate-600 mt-2 line-clamp-2 leading-relaxed">{item.description}</p>
                </div>

                <div className="mt-6 flex items-center justify-between pt-4 border-t border-stone-100">
                  <div>
                    <span className="text-2xl font-black text-slate-900">{item.price} ৳</span>
                    {item.originalPrice && (
                      <span className="text-xs text-slate-400 line-through ml-2 font-bold">{item.originalPrice} ৳</span>
                    )}
                  </div>

                  <button
                    onClick={() => addToCart(item)}
                    className="px-5 py-2.5 rounded-2xl bg-slate-900 hover:bg-orange-600 text-white font-extrabold text-xs flex items-center gap-2 transition shadow-md hover:shadow-orange-600/30 active:scale-95"
                  >
                    <Plus className="w-4 h-4 stroke-[3]" />
                    <span>কার্টে যোগ করুন</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* Cart & Checkout Slide-Over Drawer */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          <div 
            className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity"
            onClick={() => setIsCartOpen(false)}
          />

          <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
            <div className="w-screen max-w-md bg-white border-l border-stone-200 shadow-2xl flex flex-col justify-between">
              
              {/* Drawer Header */}
              <div className="p-6 border-b border-stone-200 flex items-center justify-between bg-stone-50">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-orange-600 text-white flex items-center justify-center font-bold">
                    <ShoppingBag className="w-5 h-5" />
                  </div>
                  <h3 className="font-extrabold text-lg text-slate-900">আপনার খাবার কার্ট</h3>
                </div>
                <button 
                  onClick={() => setIsCartOpen(false)}
                  className="p-2 rounded-xl text-slate-400 hover:text-slate-900 hover:bg-stone-200 transition"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Cart Items List */}
              <div className="flex-1 overflow-y-auto p-6 space-y-4">
                {cart.length === 0 ? (
                  <div className="text-center py-16">
                    <ShoppingBag className="w-14 h-14 text-stone-300 mx-auto mb-3" />
                    <p className="text-base text-slate-800 font-bold">আপনার কার্ট খালি!</p>
                    <p className="text-xs text-slate-500 mt-1">মেনু থেকে খাবার নির্বাচন করে কার্টে যোগ করুন।</p>
                  </div>
                ) : (
                  cart.map((item) => (
                    <div key={item.id} className="bg-stone-50 p-4 rounded-2xl border border-stone-200 flex items-center justify-between gap-3 shadow-sm">
                      <img src={item.image} alt={item.name} className="w-14 h-14 rounded-xl object-cover" />
                      <div className="flex-1 min-w-0">
                        <h5 className="text-xs font-extrabold text-slate-900 truncate">{item.name}</h5>
                        <div className="text-xs font-black text-orange-600 mt-1">{item.price} ৳</div>
                      </div>

                      <div className="flex items-center gap-2 bg-white border border-stone-200 p-1.5 rounded-xl shadow-inner">
                        <button 
                          onClick={() => updateQuantity(item.id, -1)}
                          className="p-1 text-slate-600 hover:text-slate-900 transition"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="text-xs font-black text-slate-900 px-1.5">{item.quantity}</span>
                        <button 
                          onClick={() => updateQuantity(item.id, 1)}
                          className="p-1 text-slate-600 hover:text-slate-900 transition"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))
                )}

                {/* Checkout Form */}
                {cart.length > 0 && (
                  <form onSubmit={handlePlaceOrder} className="mt-8 pt-6 border-t border-stone-200 space-y-4">
                    <h4 className="text-xs font-black text-slate-900 uppercase tracking-wider">ডেলিভারি ও টেস্ট নম্বর তথ্য</h4>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">কাস্টমারের নাম</label>
                      <input 
                        type="text"
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        required
                        className="w-full bg-stone-50 border border-stone-200 rounded-xl px-3.5 py-2.5 text-xs font-semibold text-slate-900 focus:outline-none focus:border-orange-500"
                        placeholder="আপনার নাম লিখুন"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        MicroSIP Extension/ফোন নম্বর <span className="text-emerald-600 font-extrabold">(অটো রিং হবে)</span>
                      </label>
                      <input 
                        type="text"
                        value={customerPhone}
                        onChange={(e) => setCustomerPhone(e.target.value)}
                        required
                        className="w-full bg-emerald-50/50 border border-emerald-500/60 rounded-xl px-3.5 py-2.5 text-xs font-extrabold text-emerald-700 focus:outline-none focus:border-emerald-600"
                        placeholder="1001"
                      />
                      <p className="text-[11px] text-slate-500 mt-1 leading-normal">
                        👉 MicroSIP অ্যাপে নিবন্ধিত এক্সটেনশন (যেমন <code className="text-emerald-700 font-mono font-bold">1001</code>)। অর্ডার দেওয়া মাত্রই অ্যাপ নিজে থেকে বাজবে!
                      </p>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">ডেলিভারি ঠিকানা</label>
                      <input 
                        type="text"
                        value={customerAddress}
                        onChange={(e) => setCustomerAddress(e.target.value)}
                        required
                        className="w-full bg-stone-50 border border-stone-200 rounded-xl px-3.5 py-2.5 text-xs font-semibold text-slate-900 focus:outline-none focus:border-orange-500"
                        placeholder="আপনার ডেলিভারি ঠিকানা"
                      />
                    </div>

                    <div className="pt-3">
                      <div className="flex items-center justify-between text-xs text-slate-600 mb-1.5">
                        <span>মোট খাবার মূল্য</span>
                        <span className="font-bold text-slate-900">{cartTotal} ৳</span>
                      </div>
                      <div className="flex items-center justify-between text-xs text-slate-600 mb-3">
                        <span>ডেলিভারি চার্জ</span>
                        <span className="font-bold text-emerald-600">৫০ ৳ (কল অফারে ফ্রি!)</span>
                      </div>
                      <div className="flex items-center justify-between text-base font-black text-slate-900 pt-3 border-t border-stone-200">
                        <span>সর্বমোট মূল্য</span>
                        <span className="text-orange-600">{cartTotal + 50} ৳</span>
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 hover:from-amber-600 hover:to-orange-600 text-white font-black text-sm flex items-center justify-center gap-2 shadow-xl shadow-orange-500/25 transition active:scale-98 disabled:opacity-50"
                    >
                      {isSubmitting ? (
                        <>
                          <RefreshCw className="w-5 h-5 animate-spin" />
                          <span>কল পাঠানো হচ্ছে...</span>
                        </>
                      ) : (
                        <>
                          <PhoneCall className="w-5 h-5" />
                          <span>অর্ডার করুন (কনফার্মেশন কল রিং হবে)</span>
                        </>
                      )}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Live Order Tracker Modal */}
      {showTrackerModal && activeOrder && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-white border border-stone-200 rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl">
            {/* Modal Header */}
            <div className="bg-gradient-to-r from-amber-500 to-orange-600 p-6 text-white flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-white text-orange-600 flex items-center justify-center font-bold shadow-md">
                  <PhoneCall className="w-5 h-5 animate-pulse" />
                </div>
                <div>
                  <h3 className="font-black text-white text-base">লাইভ অডিও কল ও অর্ডার স্ট্যাটাস</h3>
                  <p className="text-xs text-amber-200 font-mono">অর্ডার আইডি: #{activeOrder.id}</p>
                </div>
              </div>

              <button 
                onClick={() => setShowTrackerModal(false)}
                className="p-1.5 rounded-xl bg-white/20 hover:bg-white/30 text-white transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Status Indicator */}
            <div className="p-6 space-y-6">
              <div className="bg-stone-50 p-4 rounded-2xl border border-stone-200 flex items-center justify-between">
                <div>
                  <div className="text-xs text-slate-500 font-bold mb-1">অর্ডার ও ভয়েস স্ট্যাটাস:</div>
                  <div className="flex items-center gap-2">
                    {activeOrder.status === "confirmed" ? (
                      <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-700 text-xs font-black">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                        <span>অর্ডার কনফার্মড (Confirmed) ✅</span>
                      </span>
                    ) : activeOrder.status === "cancelled" ? (
                      <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-rose-500/10 border border-rose-500/30 text-rose-700 text-xs font-black">
                        <XCircle className="w-4 h-4 text-rose-600" />
                        <span>অর্ডার বাতিল করা হয়েছে (Cancelled) ❌</span>
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-800 text-xs font-black animate-pulse">
                        <Clock className="w-4 h-4 text-amber-600" />
                        <span>MicroSIP রিং হচ্ছে... কনফার্মেশন কল দেওয়া হচ্ছে 📞</span>
                      </span>
                    )}
                  </div>
                </div>

                <div className="text-right">
                  <div className="text-xs text-slate-400 font-bold">ফোন নম্বর</div>
                  <div className="text-sm font-mono font-extrabold text-slate-900">{activeOrder.customerPhone}</div>
                </div>
              </div>

              {/* Call Outcome Details */}
              {activeCall?.outcome && (
                <div className={`p-4 rounded-2xl border text-xs font-bold leading-normal ${
                  activeCall.outcome === "upsell_accepted" 
                    ? "bg-emerald-50 border-emerald-300 text-emerald-800"
                    : activeCall.outcome === "order_confirmed"
                    ? "bg-blue-50 border-blue-300 text-blue-800"
                    : "bg-rose-50 border-rose-300 text-rose-800"
                }`}>
                  {activeCall.outcome === "upsell_accepted" && "🎉 মাটন বিরিয়ানি ২০% ছাড়ের অফারসহ অর্ডার কার্টে সফলভাবে যোগ হয়েছে!"}
                  {activeCall.outcome === "order_confirmed" && "✅ শাহি চিকেন বিরিয়ানি মূল অর্ডারটি সফলভাবে কনফার্ম করা হয়েছে।"}
                  {(activeCall.outcome === "declined" || activeCall.outcome === "order_cancelled") && "❌ কাস্টমার কল রিজেক্ট বা বাতিল করেছেন — অর্ডার স্ট্যাটাস Cancelled করা হয়েছে।"}
                </div>
              )}

              {/* Live Transcript Stream */}
              <div>
                <h4 className="text-xs font-black text-slate-700 mb-2 uppercase tracking-wider">লাইভ ফোনালাপ (Transcript Log):</h4>
                <div className="bg-stone-50 p-4 rounded-2xl border border-stone-200 max-h-48 overflow-y-auto space-y-2.5 text-xs font-medium">
                  {(!activeCall?.transcript || activeCall.transcript.length === 0) ? (
                    <div className="text-slate-500 text-center py-6">
                      MicroSIP (<code className="text-emerald-700 font-bold">1001</code>) বেজে উঠছে... কল রিসিভ করে কথা বলুন!
                    </div>
                  ) : (
                    activeCall.transcript.map((line: any, idx: number) => (
                      <div key={idx} className={`p-3 rounded-xl border ${line.role === "ai" ? "bg-amber-50 text-amber-950 border-amber-200" : "bg-white text-slate-900 border-stone-200 shadow-sm"}`}>
                        <strong className={line.role === "ai" ? "text-amber-700" : "text-emerald-700"}>
                          {line.role === "ai" ? "🤖 কাস্টমার কেয়ার:" : "👤 আপনি (কাস্টমার):"}
                        </strong>{" "}
                        {line.text}
                      </div>
                    ))
                  )}
                </div>
              </div>

              {/* Buttons */}
              <div className="flex items-center gap-3 pt-2">
                <Link
                  href="/orders"
                  className="flex-1 py-3.5 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs text-center transition shadow-md"
                >
                  অ্যাডমিন প্যানেলে অর্ডার দেখুন
                </Link>
                <button
                  onClick={() => setShowTrackerModal(false)}
                  className="px-6 py-3.5 rounded-2xl bg-orange-600 hover:bg-orange-500 text-white font-extrabold text-xs transition shadow-lg shadow-orange-600/20"
                >
                  বন্ধ করুন
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
