"use client";

import React, { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Footer } from "@/components/layout/Footer";
import {
  User,
  Lock,
  Eye,
  EyeOff,
  Globe,
  ChevronDown,
  PhoneCall,
  Tag,
  ShoppingBag,
  Check,
  Bot,
  Sparkles,
} from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [selectedLang, setSelectedLang] = useState("English");
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const languages = ["English", "বাংলা (Bengali)", "Español", "Français", "Deutsch"];

  const handleSignIn = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      showToast("Please fill in both Email/Phone and Password.");
      return;
    }
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      showToast("Welcome back! Signed in successfully 🎉");
      router.push("/dashboard");
    }, 900);
  };

  const handleGoogleSignIn = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      showToast("Redirecting to Google Authentication...");
    }, 1000);
  };

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 4000);
  };

  return (
    <main className="min-h-screen w-full bg-[#F8FAFC] flex flex-col items-center justify-center p-4 sm:p-6 lg:p-8 relative">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-6 right-6 z-50 bg-slate-900 text-white px-5 py-3 rounded-2xl shadow-2xl flex items-center gap-3 animate-bounce border border-slate-700 text-sm font-medium">
          <Sparkles className="w-4 h-4 text-yellow-400" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Main Card Container */}
      <div className="w-full max-w-[1120px] bg-white rounded-3xl shadow-2xl shadow-blue-900/10 overflow-hidden grid grid-cols-1 lg:grid-cols-12 min-h-[640px] border border-slate-100">

        {/* LEFT COLUMN - Brand & Hero Section */}
        <div className="lg:col-span-5 bg-gradient-to-b from-[#172554] via-[#1E3A8A] to-[#2563EB] p-8 lg:p-10 text-white flex flex-col justify-between relative overflow-hidden">
          {/* Subtle Abstract Background Accents */}
          <div className="absolute -top-24 -left-24 w-72 h-72 bg-blue-400/20 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-24 -right-24 w-80 h-80 bg-blue-300/15 rounded-full blur-3xl pointer-events-none" />

          {/* Decorative Vector Waves */}
          <svg
            className="absolute inset-0 w-full h-full opacity-10 pointer-events-none stroke-white fill-none"
            viewBox="0 0 500 800"
          >
            <path d="M-100,200 C150,300 250,100 600,400" strokeWidth="2" />
            <path d="M-100,350 C200,450 300,200 600,550" strokeWidth="2" />
            <path d="M-100,500 C150,600 350,300 600,700" strokeWidth="2" />
          </svg>

          {/* Top Branding */}
          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-11 h-11 bg-white/10 backdrop-blur-md rounded-xl flex items-center justify-center border border-white/20 shadow-inner">
                <div className="relative">
                  <Bot className="w-6 h-6 text-white" />
                  <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-[#16A34A] rounded-full animate-ping" />
                  <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-[#16A34A] rounded-full" />
                </div>
              </div>
              <h1 className="text-2xl lg:text-3xl font-extrabold tracking-tight">
                AI Sales Caller
              </h1>
            </div>
            <p className="text-blue-100/90 text-xs sm:text-sm font-medium pl-14">
              AI Powered Sales Calling & Smart Order Management
            </p>
          </div>

          {/* Middle Graphic & Speech Bubble */}
          <div className="relative z-10 my-6 flex flex-col items-center justify-center">
            {/* Speech Bubble */}
            <div className="relative mb-2 animate-float">
              <div className="bg-white text-slate-900 px-4 py-2.5 rounded-2xl shadow-xl flex items-center gap-2 border border-blue-50/50">
                <div>
                  <p className="text-xs font-bold flex items-center gap-1 text-slate-800">
                    Hello! 👋
                  </p>
                  <p className="text-[11px] font-medium text-slate-600">
                    How can I help you today?
                  </p>
                </div>
              </div>
              {/* Bubble Pointer */}
              <div className="w-3 h-3 bg-white rotate-45 absolute -bottom-1.5 left-8 border-r border-b border-slate-100 shadow-sm" />
            </div>

            {/* 3D Robot Image Mockup */}
            <div className="relative w-full max-w-[280px] sm:max-w-[320px] aspect-square flex items-center justify-center">
              {/* Soundwaves SVG Graphic on the side */}
              <div className="absolute right-2 top-1/3 flex items-center gap-1 bg-white/10 backdrop-blur-md px-2.5 py-1.5 rounded-full border border-white/15 z-20 shadow-md">
                <span className="w-1 h-3 bg-white rounded-full animate-pulse-wave-1" />
                <span className="w-1 h-5 bg-white rounded-full animate-pulse-wave-2" />
                <span className="w-1 h-2 bg-white rounded-full animate-pulse-wave-3" />
                <span className="w-1 h-6 bg-white rounded-full animate-pulse-wave-4" />
                <span className="w-1 h-3 bg-white rounded-full animate-pulse-wave-2" />
              </div>

              <Image
                src="/ai_sales_robot.jpg"
                alt="AI Sales Caller Robot"
                width={340}
                height={340}
                priority
                className="object-contain drop-shadow-2xl hover:scale-105 transition-transform duration-500"
              />
            </div>
          </div>

          {/* Bottom Bullet Features */}
          <div className="relative z-10 space-y-3.5">
            <div className="flex items-center gap-3.5 group cursor-default">
              <div className="w-9 h-9 bg-white rounded-full flex items-center justify-center shadow-md shrink-0 group-hover:scale-110 transition-transform">
                <PhoneCall className="w-4 h-4 text-[#172554]" />
              </div>
              <span className="text-sm font-semibold text-white/95 tracking-wide">
                AI Calls to Customers
              </span>
            </div>

            <div className="flex items-center gap-3.5 group cursor-default">
              <div className="w-9 h-9 bg-white rounded-full flex items-center justify-center shadow-md shrink-0 group-hover:scale-110 transition-transform">
                <Tag className="w-4 h-4 text-[#172554]" />
              </div>
              <span className="text-sm font-semibold text-white/95 tracking-wide">
                Offer Best Deals
              </span>
            </div>

            <div className="flex items-center gap-3.5 group cursor-default">
              <div className="w-9 h-9 bg-white rounded-full flex items-center justify-center shadow-md shrink-0 group-hover:scale-110 transition-transform">
                <ShoppingBag className="w-4 h-4 text-[#172554]" />
              </div>
              <span className="text-sm font-semibold text-white/95 tracking-wide">
                Increase Additional Orders
              </span>
            </div>
          </div>

        </div>

        {/* RIGHT COLUMN - Login Form */}
        <div className="lg:col-span-7 p-8 lg:p-12 xl:p-14 flex flex-col justify-between bg-white relative">

          {/* Top Language Selector */}
          <div className="flex justify-end relative z-30">
            <div className="relative">
              <button
                type="button"
                onClick={() => setLangDropdownOpen(!langDropdownOpen)}
                className="flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-slate-200 text-xs font-semibold text-slate-700 hover:border-slate-300 hover:bg-slate-50 transition-all cursor-pointer shadow-2xs"
              >
                <Globe className="w-3.5 h-3.5 text-slate-500" />
                <span>{selectedLang}</span>
                <ChevronDown className={`w-3.5 h-3.5 text-slate-400 transition-transform duration-200 ${langDropdownOpen ? "rotate-180" : ""}`} />
              </button>

              {/* Language Dropdown Menu */}
              {langDropdownOpen && (
                <div className="absolute right-0 mt-2 w-44 bg-white rounded-2xl shadow-xl border border-slate-100 py-1.5 z-50">
                  {languages.map((lang) => (
                    <button
                      key={lang}
                      type="button"
                      onClick={() => {
                        setSelectedLang(lang);
                        setLangDropdownOpen(false);
                      }}
                      className="w-full text-left px-4 py-2 text-xs font-medium text-slate-700 hover:bg-blue-50 hover:text-blue-600 flex items-center justify-between transition-colors"
                    >
                      <span>{lang}</span>
                      {selectedLang === lang && (
                        <Check className="w-3.5 h-3.5 text-blue-600" />
                      )}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Form Content Wrapper */}
          <div className="max-w-md mx-auto w-full my-auto py-6">

            {/* Header */}
            <div className="mb-8">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
                Welcome Back! <span className="inline-block animate-bounce">👋</span>
              </h2>
              <p className="text-slate-500 text-sm mt-1.5">
                Sign in to your account to continue
              </p>
            </div>

            {/* Form */}
            <form onSubmit={handleSignIn} className="space-y-5">

              {/* Email or Phone Input */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5 uppercase tracking-wider">
                  Email or Phone
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                    <User className="w-4 h-4 text-slate-400" />
                  </div>
                  <input
                    type="text"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email or phone number"
                    className="w-full pl-10 pr-4 py-3 bg-slate-50/50 border border-slate-200 rounded-xl text-sm text-slate-900 placeholder-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:border-transparent transition-all shadow-2xs"
                  />
                </div>
              </div>

              {/* Password Input */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5 uppercase tracking-wider">
                  Password
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                    <Lock className="w-4 h-4 text-slate-400" />
                  </div>
                  <input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    className="w-full pl-10 pr-10 py-3 bg-slate-50/50 border border-slate-200 rounded-xl text-sm text-slate-900 placeholder-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:border-transparent transition-all shadow-2xs"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400 hover:text-slate-600 transition-colors cursor-pointer"
                  >
                    {showPassword ? (
                      <EyeOff className="w-4 h-4" />
                    ) : (
                      <Eye className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>

              {/* Remember Me & Forgot Password */}
              <div className="flex items-center justify-between pt-1">
                <label className="flex items-center gap-2 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="w-4 h-4 rounded border-slate-300 text-[#2563EB] focus:ring-[#2563EB] cursor-pointer"
                  />
                  <span className="text-xs font-medium text-slate-600">
                    Remember me
                  </span>
                </label>

                <a
                  href="#forgot"
                  onClick={(e) => {
                    e.preventDefault();
                    showToast("Password reset link sent to your registered email.");
                  }}
                  className="text-xs font-semibold text-[#2563EB] hover:text-blue-700 hover:underline transition-colors"
                >
                  Forgot password?
                </a>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-semibold py-3.5 px-4 rounded-xl shadow-lg shadow-blue-500/25 hover:shadow-blue-500/35 active:scale-[0.99] transition-all duration-200 flex items-center justify-center gap-2 text-sm cursor-pointer disabled:opacity-75"
              >
                {isLoading ? (
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : (
                  <>
                    <Lock className="w-4 h-4" />
                    <span>Sign In</span>
                  </>
                )}
              </button>
            </form>

            {/* Divider */}
            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-slate-200" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-white px-3 text-slate-400 font-semibold tracking-wider">
                  OR
                </span>
              </div>
            </div>

            {/* Social Google Button */}
            <button
              type="button"
              onClick={handleGoogleSignIn}
              disabled={isLoading}
              className="w-full bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 font-semibold py-3 px-4 rounded-xl transition-all duration-200 flex items-center justify-center gap-3 shadow-2xs hover:border-slate-300 cursor-pointer"
            >
              {/* Google Colored G Icon */}
              <svg className="w-4 h-4" viewBox="0 0 24 24">
                <path
                  fill="#4285F4"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="#34A853"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                />
                <path
                  fill="#EA4335"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                />
              </svg>
              <span className="text-sm">Sign in with Google</span>
            </button>

            {/* Footer Admin Link */}
            <p className="text-center text-xs text-slate-500 mt-7 font-medium">
              Don&apos;t have an account?{" "}
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  showToast("Please contact support at admin@aisalescaller.com");
                }}
                className="text-[#2563EB] font-semibold hover:underline transition-colors"
              >
                Contact your administrator
              </a>
            </p>

          </div>

          {/* Bottom Space / Placeholder for vertical balance */}
          <div />

        </div>

      </div>

      {/* Copyright Footer */}
      <Footer />
    </main>
  );
}
