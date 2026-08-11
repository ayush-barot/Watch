import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, Eye, ShoppingBag, Box } from 'lucide-react';
import { WatchProduct } from '../../types';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';

interface ProductCardProps {
  watch: WatchProduct;
  onQuickView?: (watch: WatchProduct) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ watch, onQuickView }) => {
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const isWishlisted = isInWishlist(watch.id);

  return (
    <div className="group relative bg-zinc-900/60 rounded-2xl border border-white/10 overflow-hidden backdrop-blur-md hover:border-amber-500/40 transition-all duration-500 hover:shadow-2xl hover:shadow-amber-500/5 flex flex-col justify-between">
      {/* Top Badges */}
      <div className="absolute top-4 left-4 z-10 flex flex-col gap-2">
        {watch.bestseller && (
          <span className="bg-amber-500/20 backdrop-blur-md border border-amber-500/40 text-amber-300 text-[10px] uppercase tracking-widest font-semibold px-2.5 py-1 rounded-full">
            Bestseller
          </span>
        )}
        {watch.featured && !watch.bestseller && (
          <span className="bg-white/10 backdrop-blur-md border border-white/20 text-gray-200 text-[10px] uppercase tracking-widest font-semibold px-2.5 py-1 rounded-full">
            Featured
          </span>
        )}
      </div>

      {/* Wishlist Button */}
      <button
        onClick={() => toggleWishlist(watch)}
        className={`absolute top-4 right-4 z-10 w-9 h-9 rounded-full backdrop-blur-md border flex items-center justify-center transition-all ${
          isWishlisted
            ? 'bg-rose-500/20 border-rose-500 text-rose-400'
            : 'bg-black/40 border-white/10 text-gray-400 hover:text-white hover:border-white/30'
        }`}
        aria-label="Toggle Wishlist"
      >
        <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-rose-500' : ''}`} />
      </button>

      {/* Watch Image Container */}
      <div className="relative aspect-square overflow-hidden bg-gradient-to-b from-zinc-800/40 to-zinc-950/80 p-6 flex items-center justify-center">
        <img
          src={watch.images[0] || 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1200&q=80'}
          alt={watch.name}
          className="w-full h-full object-contain filter drop-shadow-[0_15px_25px_rgba(0,0,0,0.8)] group-hover:scale-105 transition-transform duration-700"
        />

        {/* Hover Quick Action Buttons */}
        <div className="absolute inset-0 bg-black/60 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center space-x-3 p-4">
          {onQuickView && (
            <button
              onClick={() => onQuickView(watch)}
              className="bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs uppercase tracking-wider font-medium px-4 py-2.5 rounded-full flex items-center space-x-2 transition-all transform hover:scale-105"
            >
              <Box className="w-3.5 h-3.5 text-amber-400" />
              <span>3D Preview</span>
            </button>
          )}

          <Link
            to={`/product/${watch.slug}`}
            className="bg-amber-500 hover:bg-amber-400 text-black text-xs uppercase tracking-wider font-semibold px-4 py-2.5 rounded-full flex items-center space-x-1.5 transition-all transform hover:scale-105"
          >
            <Eye className="w-3.5 h-3.5" />
            <span>Details</span>
          </Link>
        </div>
      </div>

      {/* Product Details Info */}
      <div className="p-6 space-y-3 flex-1 flex flex-col justify-between">
        <div>
          <div className="text-[10px] uppercase tracking-[0.2em] text-amber-400 font-mono mb-1">
            {watch.category} • {watch.materials[0] || 'Surgical Steel'}
          </div>
          <Link to={`/product/${watch.slug}`}>
            <h3 className="text-lg font-light text-white uppercase tracking-wider group-hover:text-amber-300 transition-colors">
              {watch.name}
            </h3>
          </Link>
          <p className="text-xs text-gray-400 font-light line-clamp-2 mt-1 leading-relaxed">
            {watch.description}
          </p>
        </div>

        <div className="pt-4 border-t border-white/10 flex items-center justify-between">
          <div>
            <span className="text-xs text-gray-500 block">PRICE</span>
            <span className="text-lg font-medium text-white tracking-wide">
              ${watch.price.toLocaleString()}
            </span>
          </div>

          <button
            onClick={() => addToCart(watch, 1)}
            className="w-10 h-10 rounded-full bg-white/5 hover:bg-amber-500 hover:text-black text-white border border-white/15 flex items-center justify-center transition-all duration-300"
            title="Add to Cart"
          >
            <ShoppingBag className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
