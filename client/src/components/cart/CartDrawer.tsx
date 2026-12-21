import React from 'react';
import { X, Trash2, Plus, Minus, ArrowRight, ShoppingBag } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';

export const CartDrawer: React.FC = () => {
  const {
    cart,
    isCartOpen,
    closeCart,
    removeFromCart,
    updateQuantity,
    subtotal,
    shipping,
    total
  } = useCart();

  if (!isCartOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        onClick={closeCart}
        className="absolute inset-0 bg-black/80 backdrop-blur-md transition-opacity animate-fadeIn"
      />

      {/* Slide-Over Panel */}
      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-zinc-950 border-l border-white/10 text-white flex flex-col shadow-2xl">
          {/* Drawer Header */}
          <div className="p-6 border-b border-white/10 flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <ShoppingBag className="w-5 h-5 text-amber-400" />
              <h2 className="text-lg font-light uppercase tracking-widest font-serif">
                YOUR TIMEPIECES ({cart.reduce((a, b) => a + b.quantity, 0)})
              </h2>
            </div>
            <button
              onClick={closeCart}
              className="text-gray-400 hover:text-white p-1 rounded-full hover:bg-white/10 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Cart Item List */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            {cart.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center space-y-4 text-gray-500 py-12">
                <ShoppingBag className="w-12 h-12 stroke-[1]" />
                <p className="text-sm font-light uppercase tracking-widest">
                  Your cart is currently empty
                </p>
                <button
                  onClick={closeCart}
                  className="mt-4 px-6 py-2.5 bg-white/10 hover:bg-white/20 text-white text-xs uppercase tracking-widest rounded-full transition-colors border border-white/15"
                >
                  Explore Collection
                </button>
              </div>
            ) : (
              cart.map((item, idx) => (
                <div
                  key={idx}
                  className="flex space-x-4 p-4 rounded-xl bg-zinc-900/80 border border-white/10 relative group"
                >
                  {/* Item Image */}
                  <div className="w-20 h-20 rounded-lg bg-zinc-800 p-2 flex items-center justify-center flex-shrink-0">
                    <img
                      src={item.product.images[0]}
                      alt={item.product.name}
                      className="w-full h-full object-contain"
                    />
                  </div>

                  {/* Details */}
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <h4 className="text-sm font-medium uppercase tracking-wider text-white">
                        {item.product.name}
                      </h4>
                      {item.customization ? (
                        <p className="text-[10px] text-amber-400/90 font-mono mt-0.5">
                          Custom: {item.customization.caseMaterial} • {item.customization.dialColor}
                        </p>
                      ) : (
                        <p className="text-[10px] text-gray-400 font-mono mt-0.5">
                          {item.product.category} Series
                        </p>
                      )}
                      <div className="text-xs font-semibold text-gray-200 mt-1">
                        ${item.unitPrice.toLocaleString()}
                      </div>
                    </div>

                    {/* Quantity Selector */}
                    <div className="flex items-center justify-between pt-2">
                      <div className="flex items-center space-x-2 bg-black/50 border border-white/10 rounded-full px-2 py-1">
                        <button
                          onClick={() => updateQuantity(idx, item.quantity - 1)}
                          className="text-gray-400 hover:text-white p-0.5"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="text-xs font-mono font-medium px-2">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(idx, item.quantity + 1)}
                          className="text-gray-400 hover:text-white p-0.5"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <button
                        onClick={() => removeFromCart(idx)}
                        className="text-gray-500 hover:text-rose-400 transition-colors p-1"
                        title="Remove"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Drawer Footer & Checkout CTA */}
          {cart.length > 0 && (
            <div className="p-6 border-t border-white/10 bg-zinc-900/90 space-y-4">
              <div className="space-y-2 text-xs">
                <div className="flex justify-between text-gray-400 font-light">
                  <span>Subtotal</span>
                  <span className="text-white font-medium">${subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-gray-400 font-light">
                  <span>Insured Express Shipping</span>
                  <span className="text-white font-medium">
                    {shipping === 0 ? 'COMPLIMENTARY' : `$${shipping}`}
                  </span>
                </div>
                <div className="flex justify-between text-sm font-semibold text-white pt-2 border-t border-white/10">
                  <span>Total</span>
                  <span className="text-amber-300">${total.toLocaleString()}</span>
                </div>
              </div>

              <Link
                to="/checkout"
                onClick={closeCart}
                className="w-full bg-amber-500 hover:bg-amber-400 text-black py-4 rounded-full text-xs font-semibold uppercase tracking-widest flex items-center justify-center space-x-2 transition-all transform hover:scale-[1.02]"
              >
                <span>{import.meta.env.MODE === 'showcase' ? 'Review demo order' : 'Proceed to Checkout'}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
