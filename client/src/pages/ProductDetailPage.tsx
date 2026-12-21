import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ShoppingBag, Heart, ShieldCheck, Truck, RefreshCcw, Sliders, ArrowLeft, Check } from 'lucide-react';
import { useProducts } from '../context/ProductContext';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { WatchViewer } from '../components/3d/WatchViewer';

export const ProductDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const { getProductBySlug } = useProducts();
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();

  const watch = getProductBySlug(slug || '');
  const [quantity, setQuantity] = useState(1);
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  if (!watch) {
    return (
      <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center space-y-6 pt-24 px-6 text-center">
        <h1 className="text-3xl font-extralight uppercase tracking-widest">Timepiece Not Found</h1>
        <p className="text-gray-400 text-xs max-w-md">
          The watch model you are looking for is unavailable or may have been updated in our catalog.
        </p>
        <Link
          to="/shop"
          className="px-8 py-3 bg-amber-500 text-black text-xs uppercase font-semibold tracking-widest rounded-full"
        >
          Return to Collection
        </Link>
      </div>
    );
  }

  const isWishlisted = isInWishlist(watch.id);

  const caseMaterial = (watch.materials.find((m) =>
    ['Stainless Steel', 'Titanium', 'Rose Gold', 'Black DLC'].includes(m)
  ) as any) || 'Stainless Steel';

  const dialColor = (watch.colors.find((c) =>
    ['Sunburst Silver', 'Midnight Blue', 'Emerald Green', 'Onyx Black'].includes(c)
  ) as any) || 'Onyx Black';

  const handleBuyNow = () => {
    addToCart(watch, quantity);
    navigate('/checkout');
  };

  return (
    <div className="min-h-screen bg-black text-white pt-24 pb-20 px-6 sm:px-8">
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Back Link */}
        <Link
          to="/shop"
          className="inline-flex items-center space-x-2 text-xs uppercase tracking-widest text-gray-400 hover:text-white transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Collection</span>
        </Link>

        {/* Product Showcase Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: 3D Interactive Stage + Photo Gallery */}
          <div className="lg:col-span-7 space-y-6">
            <div className="bg-zinc-900/60 rounded-3xl border border-white/10 p-6 h-[480px] sm:h-[580px] relative overflow-hidden backdrop-blur-xl flex items-center justify-center shadow-2xl">
              {import.meta.env.MODE==='showcase' ? <img className="w-full h-full object-contain" src={watch.images[activeImageIndex]||watch.images[0]} alt={watch.name}/> : <WatchViewer
                caseMaterial={caseMaterial}
                dialColor={dialColor}
                interactive={true}
                autoRotate={true}
                cameraDistance={7.5}
                className="w-full h-full"
              />}
            </div>

            {/* Photo Gallery Thumbnails */}
            {watch.images.length > 1 && (
              <div className="flex items-center space-x-4">
                {watch.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImageIndex(idx)}
                    className={`w-20 h-20 rounded-2xl bg-zinc-900 border p-2 overflow-hidden transition-all ${
                      activeImageIndex === idx ? 'border-amber-400 scale-105' : 'border-white/10 opacity-60 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt={`${watch.name} view ${idx}`} className="w-full h-full object-contain" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right Column: Watch Details, Specs & Purchasing Controls */}
          <div className="lg:col-span-5 space-y-8 bg-zinc-900/40 p-8 rounded-3xl border border-white/10 backdrop-blur-md">
            <div>
              <div className="text-xs uppercase tracking-[0.25em] text-amber-400 font-mono mb-2">
                {watch.category} Series • In Stock ({watch.stock} units)
              </div>
              <h1 className="text-3xl sm:text-4xl font-extralight uppercase tracking-wider font-serif">
                {watch.name}
              </h1>
              <div className="text-3xl font-medium text-amber-300 mt-3">
                ${watch.price.toLocaleString()}
              </div>
            </div>

            <p className="text-xs text-gray-300 font-light leading-relaxed">
              {watch.description}
            </p>

            {/* Key Features Bullet List */}
            <div className="space-y-2 pt-4 border-t border-white/10">
              <h4 className="text-xs uppercase tracking-widest text-gray-400 font-mono mb-3">
                Key Architecture
              </h4>
              {watch.features.map((feat, i) => (
                <div key={i} className="flex items-center space-x-2 text-xs text-gray-300 font-light">
                  <Check className="w-3.5 h-3.5 text-amber-400 flex-shrink-0" />
                  <span>{feat}</span>
                </div>
              ))}
            </div>

            {/* Quantity Selector & Action Buttons */}
            <div className="space-y-4 pt-6 border-t border-white/10">
              <div className="flex items-center space-x-4">
                <span className="text-xs uppercase tracking-widest text-gray-400 font-mono">Quantity:</span>
                <div className="flex items-center space-x-3 bg-black/60 border border-white/15 rounded-full px-4 py-1.5 text-xs">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="text-gray-400 hover:text-white"
                  >
                    -
                  </button>
                  <span className="font-mono font-medium px-2">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="text-gray-400 hover:text-white"
                  >
                    +
                  </button>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <button
                  onClick={() => addToCart(watch, quantity)}
                  className="flex-1 bg-amber-500 hover:bg-amber-400 text-black py-4 rounded-full text-xs font-semibold uppercase tracking-widest flex items-center justify-center space-x-2 transition-all transform hover:scale-[1.02]"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Add to Cart</span>
                </button>

                <button
                  onClick={handleBuyNow}
                  className="flex-1 bg-white/10 hover:bg-white/20 text-white border border-white/20 py-4 rounded-full text-xs font-semibold uppercase tracking-widest transition-all"
                >
                  Buy Now
                </button>

                <button
                  onClick={() => toggleWishlist(watch)}
                  className={`p-4 rounded-full border transition-all ${
                    isWishlisted ? 'bg-rose-500/20 border-rose-500 text-rose-400' : 'bg-white/5 border-white/15 text-gray-400 hover:text-white'
                  }`}
                >
                  <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-rose-500' : ''}`} />
                </button>
              </div>

              <Link
                to="/customizer"
                className="w-full bg-zinc-800/80 hover:bg-zinc-800 text-gray-300 hover:text-amber-300 border border-white/10 py-3 rounded-full text-xs uppercase tracking-widest flex items-center justify-center space-x-2 transition-colors mt-2"
              >
                <Sliders className="w-4 h-4 text-amber-400" />
                <span>Customize in 3D Atelier</span>
              </Link>
            </div>

            {/* Service Guarantees */}
            <div className="grid grid-cols-3 gap-2 pt-6 border-t border-white/10 text-center text-[10px] text-gray-400 uppercase tracking-wider font-mono">
              <div className="space-y-1">
                <Truck className="w-4 h-4 mx-auto text-amber-400" />
                <span>Insured Express</span>
              </div>
              <div className="space-y-1">
                <ShieldCheck className="w-4 h-4 mx-auto text-amber-400" />
                <span>5-Year Warranty</span>
              </div>
              <div className="space-y-1">
                <RefreshCcw className="w-4 h-4 mx-auto text-amber-400" />
                <span>30-Day Returns</span>
              </div>
            </div>
          </div>
        </div>

        {/* Full Technical Specifications Table */}
        <div className="bg-zinc-900/40 rounded-3xl border border-white/10 p-8 sm:p-12 space-y-6 backdrop-blur-md">
          <h3 className="text-2xl font-light uppercase tracking-wider font-serif">
            TECHNICAL SPECIFICATIONS
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">
            <div className="p-4 bg-white/5 rounded-xl flex justify-between items-center border border-white/5">
              <span className="text-gray-400 font-mono">Movement Caliber</span>
              <span className="text-white font-medium">{watch.specifications.movement}</span>
            </div>
            <div className="p-4 bg-white/5 rounded-xl flex justify-between items-center border border-white/5">
              <span className="text-gray-400 font-mono">Case Diameter</span>
              <span className="text-white font-medium">{watch.specifications.caseDiameter}</span>
            </div>
            <div className="p-4 bg-white/5 rounded-xl flex justify-between items-center border border-white/5">
              <span className="text-gray-400 font-mono">Case Thickness</span>
              <span className="text-white font-medium">{watch.specifications.caseThickness}</span>
            </div>
            <div className="p-4 bg-white/5 rounded-xl flex justify-between items-center border border-white/5">
              <span className="text-gray-400 font-mono">Water Resistance</span>
              <span className="text-white font-medium">{watch.specifications.waterResistance}</span>
            </div>
            <div className="p-4 bg-white/5 rounded-xl flex justify-between items-center border border-white/5">
              <span className="text-gray-400 font-mono">Power Reserve</span>
              <span className="text-white font-medium">{watch.specifications.powerReserve}</span>
            </div>
            <div className="p-4 bg-white/5 rounded-xl flex justify-between items-center border border-white/5">
              <span className="text-gray-400 font-mono">Crystal Optics</span>
              <span className="text-white font-medium">{watch.specifications.crystal}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
