import { useLocation } from 'react-router-dom';
import React, { useState, useMemo } from 'react';
import { Search, SlidersHorizontal, ArrowUpDown, X } from 'lucide-react';
import { useProducts } from '../context/ProductContext';
import { ProductCard } from '../components/common/ProductCard';
import { QuickViewModal } from '../components/common/QuickViewModal';
import { WatchProduct } from '../types';

export const ShopPage: React.FC = () => {
  const { products } = useProducts();

  const {search,hash}=useLocation();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>(new URLSearchParams(search).get('category') || 'All');
  const [selectedMaterial, setSelectedMaterial] = useState<string>('All');
  const [maxPrice, setMaxPrice] = useState<number>(6000);
  const [sortBy, setSortBy] = useState<'featured' | 'price-low' | 'price-high' | 'bestseller'>('featured');
  const [selectedWatch, setSelectedWatch] = useState<WatchProduct | null>(null);

  const categories = ['All', 'Executive', 'Chronograph', 'Tourbillon', 'Heritage', 'Sport'];
  const materials = ['All', 'Stainless Steel', 'Titanium', 'Rose Gold', 'Ceramic'];

  // Filter & Sort Logic
  const filteredProducts = useMemo(() => {
    return products
      .filter((product) => {
        const matchesSearch =
          product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          [product.description,product.specifications.movement,...product.materials].join(' ').toLowerCase().includes(searchQuery.toLowerCase()) ||
          product.category.toLowerCase().includes(searchQuery.toLowerCase());

        const matchesCategory =
          selectedCategory === 'All' || product.category === selectedCategory;

        const matchesMaterial =
          selectedMaterial === 'All' ||
          product.materials.some((m) => m.toLowerCase().includes(selectedMaterial.toLowerCase()));

        const matchesPrice = product.price <= maxPrice;

        return matchesSearch && matchesCategory && matchesMaterial && matchesPrice;
      })
      .sort((a, b) => {
        if (sortBy === 'price-low') return a.price - b.price;
        if (sortBy === 'price-high') return b.price - a.price;
        if (sortBy === 'bestseller') return (b.bestseller ? 1 : 0) - (a.bestseller ? 1 : 0);
        return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
      });
  }, [products, searchQuery, selectedCategory, selectedMaterial, maxPrice, sortBy]);

  return (
    <div className="min-h-screen bg-black text-white pt-24 pb-20 px-6 sm:px-8">
      <div className="max-w-7xl mx-auto space-y-10">
        {/* Header */}
        <div className="border-b border-white/10 pb-8">
          <span className="text-xs uppercase tracking-[0.25em] text-amber-400 font-mono block mb-2">
            AURELIS CATALOG
          </span>
          <h1 className="text-4xl sm:text-6xl font-extralight uppercase font-serif">
            HOROLOGY COLLECTION
          </h1>
          <p className="text-sm text-gray-400 font-light mt-2 max-w-xl">
            Explore the collection by movement, case material and price.
          </p>
        </div>

        {/* Filter Controls Bar */}
        <div className="bg-zinc-900/60 p-6 rounded-3xl border border-white/10 backdrop-blur-xl space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {/* Search Field */}
            <div className="relative md:col-span-2">
              <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text" id="search" autoFocus={hash==="#search"}
                placeholder="Search watches by name, movement, material..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-white/5 border border-white/15 rounded-full py-2.5 pl-10 pr-4 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-amber-400 transition-colors"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Material Dropdown */}
            <div>
              <select
                value={selectedMaterial}
                onChange={(e) => setSelectedMaterial(e.target.value)}
                className="w-full bg-zinc-800 border border-white/15 rounded-full py-2.5 px-4 text-xs text-white focus:outline-none focus:border-amber-400"
              >
                {materials.map((m) => (
                  <option key={m} value={m}>
                    Material: {m}
                  </option>
                ))}
              </select>
            </div>

            {/* Sort Dropdown */}
            <div>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="w-full bg-zinc-800 border border-white/15 rounded-full py-2.5 px-4 text-xs text-white focus:outline-none focus:border-amber-400 font-mono"
              >
                <option value="featured">Sort: Featured First</option>
                <option value="bestseller">Sort: Bestsellers</option>
                <option value="price-low">Sort: Price (Low → High)</option>
                <option value="price-high">Sort: Price (High → Low)</option>
              </select>
            </div>
          </div>

          {/* Category Pills & Price Slider */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pt-4 border-t border-white/10">
            {/* Category Tabs */}
            <div className="flex items-center space-x-2 overflow-x-auto pb-2 lg:pb-0 scrollbar-none">
              {categories.map((cat) => {
                const isActive = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-4 py-2 rounded-full text-xs uppercase tracking-widest transition-all whitespace-nowrap ${
                      isActive
                        ? 'bg-amber-500 text-black font-semibold shadow-lg shadow-amber-500/20'
                        : 'bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white border border-white/10'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            {/* Price Range Slider */}
            <div className="flex items-center space-x-4 min-w-[240px]">
              <span className="text-xs text-gray-400 font-mono">Max Price: ${maxPrice.toLocaleString()}</span>
              <input
                type="range"
                min={1500}
                max={6000}
                step={100}
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="flex-1 accent-amber-500 cursor-pointer"
              />
            </div>
          </div>
        </div>

        {/* Results Info Bar */}
        <div className="flex items-center justify-between text-xs text-gray-400 font-mono">
          <span>Showing {filteredProducts.length} Timepiece Models</span>
          {(searchQuery || selectedCategory !== 'All' || selectedMaterial !== 'All') && (
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('All');
                setSelectedMaterial('All');
                setMaxPrice(6000);
              }}
              className="text-amber-400 hover:underline uppercase tracking-wider"
            >
              Reset Filters
            </button>
          )}
        </div>

        {/* Watches Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="py-24 text-center space-y-4 text-gray-500 bg-zinc-900/30 rounded-3xl border border-white/10">
            <p className="text-lg font-light uppercase tracking-wider text-white">
              No timepieces found matching your criteria.
            </p>
            <p className="text-xs">Try clearing your search term or adjusting filter parameters.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map((watch) => (
              <ProductCard
                key={watch.id}
                watch={watch}
                onQuickView={(w) => setSelectedWatch(w)}
              />
            ))}
          </div>
        )}
      </div>

      {/* Quick View Modal */}
      {selectedWatch && (
        <QuickViewModal watch={selectedWatch} onClose={() => setSelectedWatch(null)} />
      )}
    </div>
  );
};
