"use client";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="mt-auto py-6 text-center text-xs font-medium text-slate-400 border-t border-slate-200/60 w-full space-y-1.5">
      <p className="tracking-wide">
        © {currentYear} AI Sales Caller. All rights reserved.
      </p>
      <p className="text-[11px] text-slate-500 flex flex-wrap items-center justify-center gap-x-2 gap-y-1">
        <span>Design and Development by</span>
        <a
          href="https://www.deshit-bd.com"
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-blue-600 hover:underline hover:text-blue-700 transition-colors"
        >
          deshit-bd
        </a>
        <span className="text-slate-300">•</span>
        <a
          href="tel:01537570379"
          className="font-medium text-slate-600 hover:text-blue-600 hover:underline transition-colors"
        >
          01537-570379
        </a>
        <span className="text-slate-300">•</span>
        <a
          href="https://www.deshit-bd.com"
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium text-slate-600 hover:text-blue-600 hover:underline transition-colors"
        >
          www.deshit-bd.com
        </a>
      </p>
    </footer>
  );
}
