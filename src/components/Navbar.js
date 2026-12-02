"use client";

import { useState } from "react";
import Link from "next/link";
import { useAppContext } from "@/context/AppContext";
import { useRouter } from "next/navigation";

export default function Navbar() {
  const { user, logout, theme, toggleTheme } = useAppContext();
  const router = useRouter();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    setMobileMenuOpen(false);
    router.push("/");
  };

  const closeMenu = () => setMobileMenuOpen(false);

  return (
    <header className="sticky top-3 sm:top-4 z-50 mx-3 sm:mx-6 lg:mx-12 mt-3 sm:mt-4 mb-6 sm:mb-8">
      <nav className="glass-modern backdrop-blur-xl bg-white/70 dark:bg-green-950/70 px-4 sm:px-6 lg:px-8 py-3 sm:py-3.5 lg:py-4 rounded-2xl lg:rounded-full flex items-center justify-between gap-3 transition-all duration-300 shadow-sm border border-green-200/30 dark:border-green-800/30">
        {/* Brand Logo */}
        <Link href="/" onClick={closeMenu} className="flex items-center gap-2.5 sm:gap-3 group min-w-0">
          <div className="w-9 h-9 sm:w-10 sm:h-10 shrink-0 overflow-hidden rounded-full border-2 border-green-500 shadow-[0_0_15px_rgba(34,197,94,0.4)] group-hover:scale-110 transition-transform bg-white">
            <img src="/logo.jpg" alt="AgroSystem Logo" className="w-full h-full object-cover mix-blend-multiply" />
          </div>
          <span className="text-sm sm:text-lg lg:text-xl xl:text-2xl font-extrabold text-green-900 dark:text-green-50 tracking-tighter truncate">
            SRI VENKATESWARA <span className="text-green-500">TRADERS</span>
          </span>
        </Link>

        {/* Desktop & Tablet Landscape Navigation (lg and up: >=1024px) */}
        <div className="hidden lg:flex items-center space-x-5 xl:space-x-8 shrink-0">
          <button
            onClick={toggleTheme}
            className="text-2xl hover:scale-110 transition-transform p-2 rounded-full hover:bg-green-100 dark:hover:bg-green-900"
            title="Toggle Theme"
            aria-label="Toggle Theme"
          >
            {theme === "dark" ? "☀️" : "🌙"}
          </button>
          <Link href="/products" className="text-sm font-semibold text-green-900 dark:text-green-50 hover:text-green-500 transition-colors uppercase tracking-widest">
            Products
          </Link>
          {user ? (
            <>
              {user.role === "admin" && (
                <Link href="/admin" className="text-sm font-semibold text-green-900 dark:text-green-50 hover:text-green-500 transition-colors uppercase tracking-widest">
                  Dashboard
                </Link>
              )}
              <div className="flex items-center gap-4 border-l border-green-300 dark:border-green-700 pl-5">
                <span className="text-sm font-medium text-green-800 dark:text-green-200 whitespace-nowrap">
                  Hi, {user.username}
                </span>
                <button
                  onClick={handleLogout}
                  className="bg-green-100 hover:bg-green-200 text-green-900 dark:bg-green-900 dark:hover:bg-green-800 dark:text-green-50 px-5 py-2 rounded-full font-bold text-sm transition-all transform hover:scale-105 whitespace-nowrap"
                >
                  Logout
                </button>
              </div>
            </>
          ) : (
            <Link
              href="/login"
              className="bg-[#25D366] hover:bg-[#20ba59] text-white px-5 xl:px-6 py-2.5 rounded-full font-bold text-sm tracking-wider transition-all transform hover:scale-105 hover:shadow-[0_0_20px_rgba(37,211,102,0.4)] flex items-center gap-2 whitespace-nowrap"
            >
              <span>💬</span> WhatsApp Sign In
            </Link>
          )}
        </div>

        {/* Mobile & Tablet Portrait Controls (< lg: <1024px) */}
        <div className="flex lg:hidden items-center gap-1.5 sm:gap-2 shrink-0">
          <button
            onClick={toggleTheme}
            className="text-xl sm:text-2xl p-2 rounded-full hover:bg-green-100 dark:hover:bg-green-900 transition-colors"
            title="Toggle Theme"
            aria-label="Toggle Theme"
          >
            {theme === "dark" ? "☀️" : "🌙"}
          </button>
          <button
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="p-2 rounded-xl bg-green-100/80 dark:bg-green-900/60 text-green-900 dark:text-green-50 hover:bg-green-200 dark:hover:bg-green-800 transition-colors"
            aria-label="Toggle Navigation Menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </nav>

      {/* Mobile & Tablet Portrait Dropdown Panel */}
      {mobileMenuOpen && (
        <div className="lg:hidden mt-2 glass-modern backdrop-blur-xl bg-white/95 dark:bg-green-950/95 rounded-2xl p-4 sm:p-5 border border-green-200/50 dark:border-green-800/50 shadow-2xl flex flex-col gap-3 animate-in slide-in-from-top-2 duration-200">
          <Link
            href="/products"
            onClick={closeMenu}
            className="w-full px-4 py-3 rounded-xl font-bold text-sm uppercase tracking-wider text-green-900 dark:text-green-50 hover:bg-green-100 dark:hover:bg-green-900/60 transition-colors flex items-center justify-between"
          >
            <span>🛍️ Products Catalog</span>
            <span>→</span>
          </Link>

          {user ? (
            <>
              {user.role === "admin" && (
                <Link
                  href="/admin"
                  onClick={closeMenu}
                  className="w-full px-4 py-3 rounded-xl font-bold text-sm uppercase tracking-wider text-green-900 dark:text-green-50 hover:bg-green-100 dark:hover:bg-green-900/60 transition-colors flex items-center justify-between"
                >
                  <span>⚙️ Admin Dashboard</span>
                  <span>→</span>
                </Link>
              )}
              <div className="pt-2 border-t border-green-200/60 dark:border-green-800/60 flex items-center justify-between gap-3 px-2">
                <span className="text-sm font-semibold text-green-800 dark:text-green-200 truncate">
                  Hi, {user.username}
                </span>
                <button
                  onClick={handleLogout}
                  className="bg-green-100 hover:bg-green-200 text-green-900 dark:bg-green-900 dark:hover:bg-green-800 dark:text-green-50 px-5 py-2.5 rounded-full font-bold text-sm transition-colors"
                >
                  Logout
                </button>
              </div>
            </>
          ) : (
            <Link
              href="/login"
              onClick={closeMenu}
              className="w-full bg-[#25D366] hover:bg-[#20ba59] text-white px-5 py-3 rounded-xl font-bold text-sm tracking-wider transition-all flex items-center justify-center gap-2 shadow-md"
            >
              <span>💬</span> WhatsApp Sign In
            </Link>
          )}
        </div>
      )}
    </header>
  );
}
