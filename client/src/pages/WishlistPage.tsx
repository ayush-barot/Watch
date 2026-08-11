import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, ArrowRight } from 'lucide-react';
import { useWishlist } from '../context/WishlistContext';
import { ProductCard } from '../components/common/ProductCard';

export const WishlistPage: React.FC = () => {
  const { wishlist } = useWishlist();

  return (
    <div className="min-h-screen bg-black text-white pt-24 pb-20 px-6 sm:px-8">
      <div className="max-w-7xl mx-auto space-y-10">
        <div className="border-b border-white/10 pb-8">
          <div className="inline-flex items-center space-x-2 text-xs uppercase tracking-[0.25em] text-amber-400 font-mono mb-2">
            <Heart className="w-3.5 h-3.5 fill-amber-400" />
            <span>SAVED HOROLOGY</span>
          </div>
          <h1 className="text-4xl sm:text-6xl font-extralight uppercase font-serif">
            YOUR WISHLIST ({wishlist.length})
          </h1>
        </div>

        {wishlist.length === 0 ? (
          <div className="py-24 text-center space-y-4 text-gray-500 bg-zinc-900/30 rounded-3xl border border-white/10">
            <Heart className="w-12 h-12 mx-auto stroke-[1]" />
            <p className="text-lg font-light uppercase tracking-wider text-white">
              Your wishlist is currently empty.
            </p>
            <p className="text-xs">Explore our collection and click the heart icon on any timepiece to save it.</p>
            <Link
              to="/shop"
              className="inline-flex items-center space-x-2 px-8 py-3 bg-amber-500 text-black text-xs font-semibold uppercase tracking-widest rounded-full mt-4"
            >
              <span>Explore Collection</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {wishlist.map((watch) => (
              <ProductCard key={watch.id} watch={watch} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
