import React from 'react';
import { X, ShoppingBag, Eye } from 'lucide-react';
import { Link } from 'react-router-dom';
import { WatchProduct } from '../../types';
import { WatchViewer } from '../3d/WatchViewer';
import { useCart } from '../../context/CartContext';

interface QuickViewModalProps {
  watch: WatchProduct | null;
  onClose: () => void;
}

export const QuickViewModal: React.FC<QuickViewModalProps> = ({ watch, onClose }) => {
  const { addToCart } = useCart();

  if (!watch) return null;

  const caseMaterial = (watch.materials.find((m) =>
    ['Stainless Steel', 'Titanium', 'Rose Gold', 'Black DLC'].includes(m)
  ) as any) || 'Stainless Steel';

  const dialColor = (watch.colors.find((c) =>
    ['Sunburst Silver', 'Midnight Blue', 'Emerald Green', 'Onyx Black'].includes(c)
  ) as any) || 'Onyx Black';

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xl flex items-center justify-center p-4 sm:p-6 animate-fadeIn">
      <div className="bg-zinc-900 border border-white/15 rounded-3xl w-full max-w-4xl overflow-hidden relative shadow-2xl flex flex-col lg:flex-row">
        {/* Close Modal Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-black/50 border border-white/10 text-gray-400 hover:text-white flex items-center justify-center transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Left Side 3D Interactive Canvas */}
        <div className="lg:w-1/2 h-[350px] lg:h-[480px] bg-gradient-to-b from-zinc-800/50 to-black relative">
          <WatchViewer
            caseMaterial={caseMaterial}
            dialColor={dialColor}
            interactive={true}
            autoRotate={true}
            cameraDistance={7.5}
            className="w-full h-full"
          />
        </div>

        {/* Right Side Product Details */}
        <div className="lg:w-1/2 p-8 flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div className="text-xs uppercase tracking-[0.25em] text-amber-400 font-mono">
              {watch.category} • Horology Studio
            </div>
            <h2 className="text-2xl sm:text-3xl font-light uppercase tracking-wider text-white">
              {watch.name}
            </h2>
            <div className="text-2xl font-medium text-amber-300">
              ${watch.price.toLocaleString()}
            </div>
            <p className="text-xs text-gray-300 font-light leading-relaxed">
              {watch.description}
            </p>

            {/* Specifications Summary */}
            <div className="grid grid-cols-2 gap-3 pt-4 border-t border-white/10 text-xs">
              <div>
                <span className="text-gray-500 block">MOVEMENT</span>
                <span className="text-gray-200 font-medium">{watch.specifications.movement}</span>
              </div>
              <div>
                <span className="text-gray-500 block">CASE DIAMETER</span>
                <span className="text-gray-200 font-medium">{watch.specifications.caseDiameter}</span>
              </div>
              <div>
                <span className="text-gray-500 block">WATER RESISTANCE</span>
                <span className="text-gray-200 font-medium">{watch.specifications.waterResistance}</span>
              </div>
              <div>
                <span className="text-gray-500 block">CRYSTAL</span>
                <span className="text-gray-200 font-medium">{watch.specifications.crystal}</span>
              </div>
            </div>
          </div>

          <div className="pt-6 border-t border-white/10 flex items-center space-x-4">
            <button
              onClick={() => {
                addToCart(watch, 1);
                onClose();
              }}
              className="flex-1 bg-amber-500 hover:bg-amber-400 text-black py-3.5 px-6 rounded-full text-xs font-semibold uppercase tracking-widest flex items-center justify-center space-x-2 transition-all"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Add to Cart</span>
            </button>

            <Link
              to={`/product/${watch.slug}`}
              onClick={onClose}
              className="bg-white/10 hover:bg-white/20 text-white py-3.5 px-6 rounded-full text-xs font-semibold uppercase tracking-widest flex items-center justify-center space-x-1.5 transition-all border border-white/15"
            >
              <Eye className="w-4 h-4" />
              <span>Full View</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
