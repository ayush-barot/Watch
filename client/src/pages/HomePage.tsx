import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, Shield, Compass, Award, Sliders } from 'lucide-react';
import { HeroWatchScene } from '../components/3d/HeroWatchScene';
import { ScrollStoryScene } from '../components/3d/ScrollStoryScene';
import { ProductCard } from '../components/common/ProductCard';
import { QuickViewModal } from '../components/common/QuickViewModal';
import { useProducts } from '../context/ProductContext';
import { WatchProduct } from '../types';

export const HomePage: React.FC = () => {
  const { products } = useProducts();
  const [selectedWatch, setSelectedWatch] = useState<WatchProduct | null>(null);

  const featuredWatches = products.filter((p) => p.featured || p.bestseller).slice(0, 3);

  return (
    <div className="bg-black text-white selection:bg-amber-500 selection:text-black">
      {/* --- HERO SECTION --- */}
      <section className="relative w-full h-screen flex flex-col items-center justify-between pt-24 pb-12 px-6 overflow-hidden">
        {/* Background Radial Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-amber-500/10 rounded-full blur-[140px] pointer-events-none" />

        {/* Hero 3D Watch Stage */}
        <div className="absolute inset-0 z-0">
          <HeroWatchScene />
        </div>

        {/* Top Headline Content */}
        <div className="relative z-10 text-center max-w-4xl space-y-4 mt-8 pointer-events-none">
          <div className="inline-flex items-center space-x-2 text-xs uppercase tracking-[0.3em] text-amber-400 font-mono bg-black/40 backdrop-blur-md px-4 py-1.5 rounded-full border border-amber-500/30">
            <Sparkles className="w-3.5 h-3.5" />
            <span>SWISS AUTOMATIC MOVEMENTS</span>
          </div>

          <h1 className="text-4xl sm:text-6xl md:text-7xl font-extralight tracking-tight font-serif uppercase text-white drop-shadow-2xl">
            TIME, REIMAGINED.
          </h1>

          <p className="text-sm sm:text-lg text-gray-300 font-light max-w-xl mx-auto tracking-wide leading-relaxed">
            Precision engineered for those who define their own time.
          </p>
        </div>

        {/* Bottom Call to Action Buttons */}
        <div className="relative z-10 flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-6 mb-4">
          <Link
            to="/shop"
            className="w-full sm:w-auto bg-amber-500 hover:bg-amber-400 text-black px-8 py-4 rounded-full text-xs font-semibold uppercase tracking-[0.2em] flex items-center justify-center space-x-3 transition-all transform hover:scale-105 shadow-xl shadow-amber-500/20"
          >
            <span>EXPLORE COLLECTION</span>
            <ArrowRight className="w-4 h-4" />
          </Link>

          <Link
            to="/story"
            className="w-full sm:w-auto bg-white/10 hover:bg-white/20 text-white border border-white/20 backdrop-blur-md px-8 py-4 rounded-full text-xs font-semibold uppercase tracking-[0.2em] flex items-center justify-center space-x-2 transition-all transform hover:scale-105"
          >
            <span>DISCOVER AURELIS</span>
          </Link>
        </div>
      </section>

      {/* --- GSAP 3D SCROLL STORYTELLING SECTION --- */}
      <ScrollStoryScene />

      {/* --- FEATURED TIMEPIECES SHOWCASE --- */}
      <section className="py-24 px-6 sm:px-8 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 pb-6 border-b border-white/10 gap-4">
          <div>
            <span className="text-xs uppercase tracking-[0.25em] text-amber-400 font-mono block mb-2">
              CURATED TIMEPIECES
            </span>
            <h2 className="text-3xl sm:text-5xl font-extralight uppercase font-serif">
              FEATURED COLLECTION
            </h2>
          </div>

          <Link
            to="/shop"
            className="text-xs uppercase tracking-[0.2em] text-gray-300 hover:text-amber-400 flex items-center space-x-2 transition-colors font-medium"
          >
            <span>View All Models</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {featuredWatches.map((watch) => (
            <ProductCard
              key={watch.id}
              watch={watch}
              onQuickView={(w) => setSelectedWatch(w)}
            />
          ))}
        </div>
      </section>

      {/* --- 3D CUSTOMIZER TEASER BANNER --- */}
      <section className="py-20 px-6 sm:px-8 max-w-7xl mx-auto">
        <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-zinc-950 via-zinc-900 to-zinc-950 border border-white/15 p-8 sm:p-16 flex flex-col lg:flex-row items-center justify-between gap-10 shadow-2xl">
          <div className="space-y-6 max-w-2xl">
            <div className="inline-flex items-center space-x-2 text-xs uppercase tracking-[0.2em] text-amber-400 font-mono bg-amber-500/10 px-3 py-1 rounded-full border border-amber-500/20">
              <Sparkles className="w-3.5 h-3.5" />
              <span>BESPOKE HOROLOGY</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-extralight uppercase tracking-wider font-serif leading-tight">
              CREATE YOUR CUSTOM 3D TIMEPIECE
            </h2>
            <p className="text-sm text-gray-400 font-light leading-relaxed">
              Select case materials, titanium alloys, custom dial colors, and fine leather straps in our live 3D Atelier studio.
            </p>
            <Link
              to="/customizer"
              className="inline-flex items-center space-x-3 bg-amber-500 hover:bg-amber-400 text-black px-8 py-4 rounded-full text-xs font-semibold uppercase tracking-widest transition-all transform hover:scale-105"
            >
              <span>LAUNCH 3D CONFIGURATOR</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="w-full lg:w-1/3 aspect-square max-w-xs bg-zinc-900 rounded-2xl border border-white/10 p-6 flex items-center justify-center relative shadow-inner">
            <img
              src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1200&q=80"
              alt="Custom Watch Render"
              className="w-full h-full object-contain filter drop-shadow-2xl"
            />
          </div>
        </div>
      </section>

      {/* --- CRAFTSMANSHIP & PILLARS --- */}
      <section className="py-24 bg-zinc-950 border-t border-white/10 px-6 sm:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center md:text-left">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-400 flex items-center justify-center mx-auto md:mx-0">
                <Compass className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-light uppercase tracking-wider text-white">
                IN-HOUSE MOVEMENTS
              </h3>
              <p className="text-xs text-gray-400 font-light leading-relaxed">
                Oscillating at 28,800 VPH with 72-hour power reserves, fully designed and assembled in Geneva.
              </p>
            </div>

            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-400 flex items-center justify-center mx-auto md:mx-0">
                <Shield className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-light uppercase tracking-wider text-white">
                SURGICAL METALS
              </h3>
              <p className="text-xs text-gray-400 font-light leading-relaxed">
                316L stainless steel, Grade 5 aerospace titanium, and scratch-proof sapphire crystal domes.
              </p>
            </div>

            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-400 flex items-center justify-center mx-auto md:mx-0">
                <Award className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-light uppercase tracking-wider text-white">
                5-YEAR WARRANTY
              </h3>
              <p className="text-xs text-gray-400 font-light leading-relaxed">
                Every timepiece undergoes 1,000 hours of chronograph testing and comes with global coverage.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Quick View Modal */}
      {selectedWatch && (
        <QuickViewModal watch={selectedWatch} onClose={() => setSelectedWatch(null)} />
      )}
    </div>
  );
};
