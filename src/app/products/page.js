"use client";

import { useAppContext } from "@/context/AppContext";
import FertilizerCard from "@/components/FertilizerCard";
import Link from "next/link";
import { useState, useMemo, useEffect } from "react";

export default function ProductsPage() {
  const { fertilizers } = useAppContext();
  
  // Filter States
  const [activeCategory, setActiveCategory] = useState("All");
  const [activeSubCategory, setActiveSubCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  
  // UI State
  const [expandedCategory, setExpandedCategory] = useState(null);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  // Get unique main categories from inventory (excluding 'All')
  const mainCategories = useMemo(() => {
    return Array.from(new Set(fertilizers.map(f => f.category)));
  }, [fertilizers]);

  // Helper to get subcategories for a specific main category
  const getSubCategories = (category) => {
    return Array.from(
      new Set(
        fertilizers
          .filter(f => f.category === category)
          .map(f => f.subCategory)
          .filter(Boolean)
      )
    );
  };

  const handleCategoryClick = (cat) => {
    if (expandedCategory === cat) {
      setExpandedCategory(null); // Collapse if already open
    } else {
      setExpandedCategory(cat);  // Expand
      setActiveCategory(cat);    // Select the category
      setActiveSubCategory("All"); // Reset subcategory
    }
  };

  const handleSubCategoryClick = (cat, subCat) => {
    setActiveCategory(cat);
    setActiveSubCategory(subCat);
  };

  const handleClearFilters = () => {
    setActiveCategory("All");
    setActiveSubCategory("All");
    setExpandedCategory(null);
    setSearchQuery("");
  };

  // Filter Logic
  const filteredProducts = useMemo(() => {
    let results = fertilizers;
    
    if (activeCategory !== "All") {
      results = results.filter(f => f.category === activeCategory);
      if (activeSubCategory !== "All") {
        results = results.filter(f => f.subCategory === activeSubCategory);
      }
    }

    if (searchQuery.trim() !== "") {
      const query = searchQuery.toLowerCase();
      results = results.filter(f => f.name.toLowerCase().includes(query));
    }
    
    return results;
  }, [fertilizers, activeCategory, activeSubCategory, searchQuery]);

  return (
    <div className="min-h-[85vh] flex flex-col w-full px-4 sm:px-6 lg:px-12 py-6 sm:py-10 lg:py-12 relative z-0">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-6 sm:mb-8 border-b border-green-200 dark:border-green-800 pb-5 sm:pb-6 gap-3">
        <div className="w-full sm:w-auto">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-green-950 dark:text-green-50 mb-2 sm:mb-4 tracking-tight">
            Products Catalog
          </h1>
          <p className="text-sm sm:text-base lg:text-lg text-green-800 dark:text-green-300 font-medium max-w-2xl">
            Explore our comprehensive inventory of premium agricultural products.
          </p>
        </div>
        <Link 
          href="/"
          className="text-green-600 hover:text-green-500 font-bold underline underline-offset-4 whitespace-nowrap text-sm sm:text-base"
        >
          &larr; Back to Home
        </Link>
      </div>

      {/* Mobile & Tablet Portrait Quick Search + Filter Toggle (< lg) */}
      <div className="flex lg:hidden items-center gap-3 mb-5">
        <div className="relative flex-1">
          <input 
            type="text" 
            placeholder="Search products..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-green-300 dark:border-green-700 bg-white/60 dark:bg-green-950/40 text-green-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-green-500 text-sm"
          />
          <svg className="absolute left-3.5 top-3 h-4 w-4 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
        </div>
        <button
          type="button"
          onClick={() => setMobileFiltersOpen((prev) => !prev)}
          className="px-4 py-2.5 rounded-xl glass-modern font-bold text-sm text-green-900 dark:text-green-100 border border-green-300 dark:border-green-700 flex items-center gap-2 shrink-0"
        >
          <span>🎛️ Categories</span>
          {activeCategory !== "All" && (
            <span className="w-2 h-2 rounded-full bg-green-500"></span>
          )}
        </button>
      </div>

      {/* Main Layout: Sidebar + Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 lg:gap-10 xl:gap-12 relative">
        
        {/* Sidebar Filters (Toggleable on < lg, Sticky always-open on >= lg) */}
        <aside className={`${mobileFiltersOpen ? 'flex' : 'hidden'} lg:flex lg:col-span-1 flex-col gap-6 lg:gap-8 lg:sticky lg:top-28 lg:max-h-[calc(100vh-8.5rem)] overflow-y-auto scrollbar-thin scrollbar-thumb-green-200 dark:scrollbar-thumb-green-800 scrollbar-track-transparent glass-modern p-5 sm:p-6 rounded-3xl w-full`}>
          
          <div className="flex justify-between items-center">
            <h2 className="text-lg sm:text-xl font-bold text-green-900 dark:text-green-100">Filters</h2>
            <button 
              onClick={handleClearFilters}
              className="text-xs font-bold text-green-600 hover:text-green-800 dark:text-green-400 dark:hover:text-green-300 underline"
            >
              Clear All
            </button>
          </div>

          {/* Search Bar (visible on desktop/tablet landscape sidebar) */}
          <div className="relative w-full hidden lg:block">
            <input 
              type="text" 
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-green-300 dark:border-green-700 bg-transparent text-green-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-green-500"
            />
            <svg className="absolute left-3.5 top-3 h-4 w-4 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
          </div>

          {/* Category Accordion */}
          <div className="flex flex-col gap-2">
            <h3 className="text-sm font-bold tracking-widest text-green-800/60 dark:text-green-400/60 uppercase mb-2">Categories</h3>
            
            <button
              onClick={() => { setActiveCategory("All"); setExpandedCategory(null); }}
              className={`text-left px-4 py-2 rounded-lg font-semibold transition-colors ${
                activeCategory === "All" 
                  ? "bg-green-100 dark:bg-green-900 text-green-900 dark:text-white" 
                  : "text-green-800 dark:text-green-200 hover:bg-green-50 dark:hover:bg-green-900/50"
              }`}
            >
              All Products
            </button>

            {mainCategories.map(cat => {
              const isExpanded = expandedCategory === cat;
              const isSelected = activeCategory === cat;
              const subCats = getSubCategories(cat);

              return (
                <div key={cat} className="flex flex-col">
                  <button
                    onClick={() => handleCategoryClick(cat)}
                    className={`flex justify-between items-center text-left px-4 py-2 rounded-lg font-semibold transition-colors ${
                      isSelected && activeCategory !== "All"
                        ? "bg-green-100 dark:bg-green-900 text-green-900 dark:text-white" 
                        : "text-green-800 dark:text-green-200 hover:bg-green-50 dark:hover:bg-green-900/50"
                    }`}
                  >
                    <span className="truncate pr-2">{cat}</span>
                    {subCats.length > 0 && (
                      <svg className={`w-4 h-4 flex-shrink-0 transition-transform ${isExpanded ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                    )}
                  </button>
                  
                  {/* Subcategories */}
                  {isExpanded && subCats.length > 0 && (
                    <div className="flex flex-col gap-1 pl-6 pr-2 mt-1 border-l-2 border-green-200 dark:border-green-800 ml-4">
                      <button
                        onClick={() => handleSubCategoryClick(cat, "All")}
                        className={`text-left px-3 py-1.5 rounded-md text-sm transition-colors ${
                          activeSubCategory === "All" 
                            ? "font-bold text-green-900 dark:text-white" 
                            : "text-green-700 dark:text-green-400 hover:bg-green-50 dark:hover:bg-green-900/40"
                        }`}
                      >
                        All {cat}
                      </button>
                      {subCats.map(sub => (
                        <button
                          key={sub}
                          onClick={() => handleSubCategoryClick(cat, sub)}
                          className={`text-left px-3 py-1.5 rounded-md text-sm transition-colors ${
                            activeSubCategory === sub 
                              ? "font-bold text-green-900 dark:text-white" 
                              : "text-green-700 dark:text-green-400 hover:bg-green-50 dark:hover:bg-green-900/40"
                          }`}
                        >
                          {sub}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>


        </aside>

        {/* Product Grid Area */}
        <main className="lg:col-span-3 flex flex-col gap-6 w-full">
          
          <div className="flex justify-between items-center text-green-800 dark:text-green-300 font-medium glass-modern px-6 py-3 rounded-2xl w-full">
            <p>Showing <span className="font-bold text-green-950 dark:text-white">{filteredProducts.length}</span> products</p>
            {activeCategory !== "All" && (
              <p className="text-sm hidden sm:block truncate ml-4">
                Filtered by: <span className="font-bold">{activeCategory}</span> 
                {activeSubCategory !== "All" && ` > ${activeSubCategory}`}
              </p>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-5 lg:gap-6 w-full">
            {filteredProducts.map((fert) => (
              <FertilizerCard 
                key={fert.id} 
                fertilizer={fert} 
                isAdmin={false}
                onDelete={() => {}}
              />
            ))}
            
            {filteredProducts.length === 0 && (
              <div className="col-span-full py-24 flex flex-col items-center justify-center glass-modern rounded-3xl border border-green-200">
                <span className="text-6xl mb-6 text-green-500">🔍</span>
                <p className="text-2xl font-bold text-green-900 dark:text-green-100">No matches found</p>
                <p className="text-green-700 dark:text-green-300 mt-2">Try adjusting your filters or search query.</p>
                <button 
                  onClick={handleClearFilters}
                  className="mt-6 px-6 py-2 bg-green-600 text-white font-bold rounded-full hover:bg-green-700 transition-colors"
                >
                  Clear Filters
                </button>
              </div>
            )}
          </div>
        </main>
        
      </div>
    </div>
  );
}
