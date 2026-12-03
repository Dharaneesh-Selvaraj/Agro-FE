"use client";

import Link from "next/link";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative mt-12 sm:mt-20 z-10 border-t border-green-200/50 dark:border-green-800/40 bg-gradient-to-b from-transparent via-green-100/60 to-green-200/80 dark:via-green-950/70 dark:to-neutral-950/90 backdrop-blur-xl transition-colors duration-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
        {/* Top Grid: Brand, Navigation, and Powered-by */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10 items-center justify-between">
          
          {/* Brand Info */}
          <div className="lg:col-span-5 flex flex-col items-center md:items-start text-center md:text-left space-y-3">
            <Link href="/" className="flex items-center space-x-3 group">
              <div className="w-9 h-9 sm:w-10 sm:h-10 shrink-0 overflow-hidden rounded-full border-2 border-green-500 shadow-[0_0_15px_rgba(34,197,94,0.4)] group-hover:scale-110 transition-transform bg-white">
                <img src="/logo.jpg" alt="Sri Venkateswara Traders Logo" className="w-full h-full object-cover mix-blend-multiply" />
              </div>
              <span className="text-lg sm:text-xl font-extrabold text-green-950 dark:text-green-50 tracking-tighter">
                SRI VENKATESWARA <span className="text-green-500">TRADERS</span>
              </span>
            </Link>
            <p className="text-sm text-green-800/80 dark:text-green-300/80 max-w-sm font-medium leading-relaxed">
              Empowering farmers with premium agricultural nutrients, specialized coconut care, and modern farm-supply management.
            </p>

            {/* Address, Phone & Map Link */}
            <div className="pt-2 flex flex-col items-center md:items-start gap-2 text-xs text-green-900/90 dark:text-green-200/90 font-medium">
              <div className="flex items-start gap-2 max-w-sm">
                <span className="shrink-0">📍</span>
                <span>Senjerimalai, Coimbatore - 641669, Tamil Nadu</span>
              </div>
              <div className="flex flex-wrap items-center justify-center md:justify-start gap-4">
                <a
                  href="tel:+919600711292"
                  className="inline-flex items-center gap-1.5 font-bold hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
                >
                  <span>📞</span> +91 96007 11292
                </a>
                <a
                  href="https://maps.app.goo.gl/4aXEt7QbEMNGWaXw7?g_st=iw"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-bold text-emerald-700 dark:text-emerald-400 hover:underline transition-colors"
                >
                  <span>🗺️</span> Google Maps ↗
                </a>
              </div>
            </div>
          </div>

          {/* Quick Navigation Links */}
          <div className="lg:col-span-3 flex flex-wrap justify-center md:justify-end lg:justify-start gap-x-6 gap-y-2 text-sm font-bold text-green-900/90 dark:text-green-200">
            <Link href="/" className="hover:text-green-600 dark:hover:text-green-400 transition-colors">
              Home
            </Link>
            <Link href="/products" className="hover:text-green-600 dark:hover:text-green-400 transition-colors">
              Catalog
            </Link>
            <Link href="/login" className="hover:text-green-600 dark:hover:text-green-400 transition-colors">
              Login
            </Link>
            <Link href="/admin/products" className="hover:text-green-600 dark:hover:text-green-400 transition-colors">
              Admin
            </Link>
          </div>

          {/* Powered By Section */}
          <div className="md:col-span-2 lg:col-span-4 flex flex-col items-center lg:items-end text-center lg:text-right">
            <span className="text-xs uppercase tracking-widest font-extrabold text-green-800 dark:text-green-400 mb-2.5 flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping inline-block"></span>
              Powered By
            </span>

            <div className="flex flex-wrap items-center justify-center lg:justify-end gap-2.5">
              {/* Velora Nexa Link */}
              <a
                href="https://veloranexa.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2.5 px-3.5 py-2 rounded-xl bg-white/70 dark:bg-green-900/30 hover:bg-white dark:hover:bg-green-900/60 border border-green-200 dark:border-green-800 shadow-sm hover:shadow-md hover:border-emerald-400 transition-all duration-200"
                title="Visit Velora Nexa"
              >
                <div className="w-7 h-7 rounded-lg bg-white border border-gray-100 dark:border-green-800/40 flex items-center justify-center overflow-hidden shadow-inner shrink-0 p-0.5">
                  <img
                    src="/veloranexa-logo.png"
                    alt="Velora Nexa Logo"
                    className="w-full h-full object-contain group-hover:scale-110 transition-transform"
                  />
                </div>
                <div className="text-left">
                  <div className="text-xs font-black text-gray-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors leading-tight">
                    Velora Nexa
                  </div>
                  <div className="text-[10px] text-gray-500 dark:text-gray-400 leading-none">
                    veloranexa.com
                  </div>
                </div>
                <svg
                  className="w-3.5 h-3.5 text-gray-400 group-hover:text-emerald-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2.5"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </a>

              {/* Peachcore Link */}
              <a
                href="https://peachcore.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2.5 px-3.5 py-2 rounded-xl bg-white/70 dark:bg-green-900/30 hover:bg-white dark:hover:bg-green-900/60 border border-green-200 dark:border-green-800 shadow-sm hover:shadow-md hover:border-emerald-400 transition-all duration-200"
                title="Visit Peachcore"
              >
                <div className="w-7 h-7 rounded-lg bg-white border border-gray-100 dark:border-green-800/40 flex items-center justify-center overflow-hidden shadow-inner shrink-0 p-0.5">
                  <img
                    src="/peachcore-logo.png"
                    alt="Peachcore Logo"
                    className="w-full h-full object-contain group-hover:scale-110 transition-transform"
                  />
                </div>
                <div className="text-left">
                  <div className="text-xs font-black text-gray-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors leading-tight">
                    Peachcore
                  </div>
                  <div className="text-[10px] text-gray-500 dark:text-gray-400 leading-none">
                    peachcore.in
                  </div>
                </div>
                <svg
                  className="w-3.5 h-3.5 text-gray-400 group-hover:text-emerald-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2.5"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </a>
            </div>
          </div>

        </div>

        {/* Bottom divider and copyright */}
        <div className="mt-10 pt-6 border-t border-green-200/40 dark:border-green-800/30 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-green-800/70 dark:text-green-400/70">
          <p suppressHydrationWarning>
            © {currentYear} Sri Venkateswara Traders. All rights reserved.
          </p>
          <p className="flex items-center gap-1.5 text-center sm:text-right">
            This web application is proudly powered by{" "}
            <a
              href="https://veloranexa.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold underline hover:text-emerald-600 dark:hover:text-emerald-300 transition-colors"
            >
              Velora Nexa
            </a>{" "}
            &{" "}
            <a
              href="https://peachcore.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold underline hover:text-emerald-600 dark:hover:text-emerald-300 transition-colors"
            >
              Peachcore
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
