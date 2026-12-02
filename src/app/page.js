"use client";

import ShopGallery from "@/components/ShopGallery";
import Link from "next/link";
import { useAppContext } from "@/context/AppContext";
import AwarenessSection from "@/components/AwarenessSection";
import EffectsStory from "@/components/EffectsStory";

export default function Home() {
  const { user } = useAppContext();
  
  const today = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  return (
    <div className="flex flex-col">
      {/* Ultra-Modern Hero Section */}
      <section className="relative w-full min-h-[68vh] sm:min-h-[72vh] lg:min-h-[75vh] flex items-center justify-center overflow-hidden rounded-b-[2rem] sm:rounded-b-[3rem] lg:rounded-b-[4rem] mx-auto max-w-[98%] shadow-2xl mb-10 sm:mb-16 bg-green-950 py-14 sm:py-16">
        <div 
          className="absolute inset-0 bg-[url('/coconut-hero-3.jpg')] bg-cover bg-center bg-no-repeat z-0 animate-ken-burns"
        ></div>
        
        {/* Subtle dark overlay for readability in both modes, removing the washed-out white filter */}
        <div className="absolute inset-0 bg-black/45 z-10 transition-colors duration-500"></div>
        
        <div className="relative z-20 px-4 sm:px-8 w-full max-w-7xl mx-auto flex flex-col items-center text-center justify-center gap-8 sm:gap-12 mt-6 sm:mt-12 lg:mt-16">
          
          <div className="flex-1 animate-in slide-in-from-bottom duration-1000 w-full">
            <div className="flex flex-col sm:flex-row items-center justify-center gap-2.5 sm:gap-3 mb-6 sm:mb-8">
              <div className="inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-1.5 sm:py-2 rounded-full text-amber-200 font-extrabold text-xs sm:text-sm shadow-lg backdrop-blur-md bg-amber-500/20 border border-amber-400/40 tracking-wide">
                <span>🏆</span>
                <span>Stepping into Our 43rd Year</span>
              </div>

              <div suppressHydrationWarning className="inline-flex items-center justify-center gap-2 glass-modern px-4 sm:px-5 py-1.5 sm:py-2 rounded-full text-white font-semibold text-xs sm:text-sm shadow-lg backdrop-blur-md bg-black/20 border border-white/10 transition-colors duration-500 max-w-full">
                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse shrink-0"></span>
                <span className="truncate">Open Today • {today}</span>
              </div>
            </div>
            
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-light text-white mb-4 sm:mb-6 tracking-wide drop-shadow-2xl transition-colors duration-500 leading-tight">
              The Core of <br/><span className="font-bold">Coconut Care.</span>
            </h1>
            
            <p className="text-base sm:text-lg lg:text-xl text-white/90 mb-8 sm:mb-10 max-w-2xl mx-auto font-light leading-relaxed drop-shadow-lg transition-colors duration-500 px-2">
              We specialize in absolute perfection for Coconut Palms. Premium, organically formulated nutrients designed to guarantee maximum yield, stronger trunks, and vibrant fronds.
            </p>

            {!user && (
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-6 justify-center items-center w-full sm:w-auto px-2 sm:px-0">
                <Link 
                  href="/products" 
                  className="w-full sm:w-auto bg-green-500 hover:bg-green-400 text-green-950 text-base sm:text-lg font-extrabold py-3.5 sm:py-4 px-8 sm:px-10 rounded-full shadow-[0_0_30px_rgba(34,197,94,0.4)] transition-all transform hover:scale-105 text-center"
                >
                  Explore Catalog
                </Link>
                <a
                  href="#features"
                  className="w-full sm:w-auto glass-modern text-white hover:bg-white/20 text-base sm:text-lg font-bold py-3.5 sm:py-4 px-8 sm:px-10 rounded-full transition-all text-center"
                >
                  Our Method
                </a>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Content Section: Features */}
      <section id="features" className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-16 w-full">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-10 text-center">
          <div className="glass-modern p-7 sm:p-8 lg:p-10 rounded-3xl hover:-translate-y-2 transition-transform duration-300">
            <div className="w-14 h-14 sm:w-16 sm:h-16 bg-green-500 rounded-full flex items-center justify-center text-2xl sm:text-3xl mx-auto mb-5 sm:mb-6 shadow-lg">🥥</div>
            <h3 className="text-xl sm:text-2xl font-bold text-green-900 dark:text-green-50 mb-3 sm:mb-4">Coconut First</h3>
            <p className="text-sm sm:text-base text-green-800 dark:text-green-300 font-medium">Every formulation is engineered from the ground up to serve the unique biochemistry of coconut trees.</p>
          </div>
          <div className="glass-modern p-7 sm:p-8 lg:p-10 rounded-3xl hover:-translate-y-2 transition-transform duration-300">
            <div className="w-14 h-14 sm:w-16 sm:h-16 bg-green-500 rounded-full flex items-center justify-center text-2xl sm:text-3xl mx-auto mb-5 sm:mb-6 shadow-lg">🌴</div>
            <h3 className="text-xl sm:text-2xl font-bold text-green-900 dark:text-green-50 mb-3 sm:mb-4">Tropical Climate Ready</h3>
            <p className="text-sm sm:text-base text-green-800 dark:text-green-300 font-medium">Our nutrients resist heavy rainfall washout and perform flawlessly in high humidity environments.</p>
          </div>
          <div className="glass-modern p-7 sm:p-8 lg:p-10 rounded-3xl hover:-translate-y-2 transition-transform duration-300 md:col-span-2 lg:col-span-1">
            <div className="w-14 h-14 sm:w-16 sm:h-16 bg-green-500 rounded-full flex items-center justify-center text-2xl sm:text-3xl mx-auto mb-5 sm:mb-6 shadow-lg">📈</div>
            <h3 className="text-xl sm:text-2xl font-bold text-green-900 dark:text-green-50 mb-3 sm:mb-4">Unprecedented Yield</h3>
            <p className="text-sm sm:text-base text-green-800 dark:text-green-300 font-medium">Experience up to 40% more nut production in your very first harvest season.</p>
          </div>
        </div>
      </section>

      {/* Awareness Section (Interactive Flip Cards) */}
      <AwarenessSection />

      {/* Cinematic GSAP Storytelling Gallery */}
      <EffectsStory />

      {/* Content Section: Mission */}
      <section className="bg-green-100 dark:bg-green-950 py-14 sm:py-20 lg:py-24 my-8 sm:my-10 relative overflow-hidden rounded-[2rem] sm:rounded-[3rem] lg:rounded-[4rem] mx-3 sm:mx-4 md:mx-auto max-w-[95%] transition-colors duration-500">
        <div className="absolute top-0 right-0 w-72 sm:w-96 h-72 sm:h-96 bg-green-500/20 rounded-full blur-[100px] animate-pulse"></div>
        <div className="max-w-4xl mx-auto px-5 sm:px-6 text-center relative z-10">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-green-950 dark:text-green-50 mb-4 sm:mb-6 transition-colors duration-500">Our Coconut Mission</h2>
          <p className="text-base sm:text-lg lg:text-xl text-green-800 dark:text-green-200 leading-relaxed font-light transition-colors duration-500">
            Coconuts are the tree of life. We are dedicated entirely to their preservation and propagation. By supplying farmers with highly specialized, laboratory-tested nutrients, we ensure that every coconut palm reaches its absolute genetic potential.
          </p>
        </div>
      </section>

      {/* Content Section: Visit & Contact Us */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-16 w-full">
        <div className="text-center mb-8 sm:mb-12">
          <span className="text-green-600 dark:text-green-400 font-bold tracking-widest uppercase text-xs sm:text-sm mb-2 sm:mb-3 block">
            Get In Touch
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-green-950 dark:text-green-50 mb-3 sm:mb-4 tracking-tight">
            Visit Our Store
          </h2>
          <p className="text-base sm:text-lg text-green-800 dark:text-green-300 font-medium max-w-2xl mx-auto">
            Reach out for expert coconut nutrition guidance, product orders, or visit us directly in Senjerimalai.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {/* Address Card */}
          <div className="glass-modern p-6 sm:p-8 rounded-3xl flex flex-col items-center text-center hover:-translate-y-1.5 transition-transform duration-300">
            <div className="w-14 h-14 bg-green-500/15 dark:bg-green-500/20 border border-green-500/30 rounded-2xl flex items-center justify-center text-3xl mb-4 sm:mb-5">
              📍
            </div>
            <h3 className="text-xl font-bold text-green-950 dark:text-green-50 mb-2">Store Address</h3>
            <p className="text-sm sm:text-base text-green-800 dark:text-green-300 font-medium leading-relaxed">
              Senjerimalai, Coimbatore - 641669,
              <br />
              Tamil Nadu
            </p>
          </div>

          {/* Phone Card */}
          <div className="glass-modern p-6 sm:p-8 rounded-3xl flex flex-col items-center text-center hover:-translate-y-1.5 transition-transform duration-300">
            <div className="w-14 h-14 bg-green-500/15 dark:bg-green-500/20 border border-green-500/30 rounded-2xl flex items-center justify-center text-3xl mb-4 sm:mb-5">
              📞
            </div>
            <h3 className="text-xl font-bold text-green-950 dark:text-green-50 mb-2">Phone Number</h3>
            <a
              href="tel:+919600711292"
              className="text-lg sm:text-xl font-extrabold text-emerald-700 dark:text-emerald-400 hover:underline mb-4"
            >
              +91 96007 11292
            </a>
            <div className="flex flex-wrap justify-center gap-2 mt-auto">
              <a
                href="tel:+919600711292"
                className="px-4 py-2 rounded-full bg-green-600 hover:bg-green-500 text-white font-bold text-xs shadow transition-colors"
              >
                Call Now
              </a>
              <a
                href="https://wa.me/919600711292"
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-full bg-[#25D366] hover:bg-[#20ba59] text-white font-bold text-xs shadow transition-colors"
              >
                WhatsApp
              </a>
            </div>
          </div>

          {/* Location Card */}
          <div className="glass-modern p-6 sm:p-8 rounded-3xl flex flex-col items-center text-center hover:-translate-y-1.5 transition-transform duration-300 md:col-span-2 lg:col-span-1">
            <div className="w-14 h-14 bg-green-500/15 dark:bg-green-500/20 border border-green-500/30 rounded-2xl flex items-center justify-center text-3xl mb-4 sm:mb-5">
              🗺️
            </div>
            <h3 className="text-xl font-bold text-green-950 dark:text-green-50 mb-2">Store Location</h3>
            <p className="text-sm sm:text-base text-green-800 dark:text-green-300 font-medium mb-5">
              View exact directions on Google Maps to reach our shop easily.
            </p>
            <a
              href="https://maps.app.goo.gl/4aXEt7QbEMNGWaXw7?g_st=iw"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-auto inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-green-500 hover:bg-green-400 text-green-950 font-extrabold text-sm shadow-md transition-all transform hover:scale-105"
            >
              Open in Google Maps ↗
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
