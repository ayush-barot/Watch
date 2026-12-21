import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Globe, Share2, Compass } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-zinc-950 text-gray-400 border-t border-white/10 pt-20 pb-12">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-6">
            <Link to="/" className="inline-block text-3xl font-extralight tracking-[0.25em] text-white uppercase font-serif">
              AURELIS
            </Link>
            <p className="text-sm font-light text-gray-400 leading-relaxed max-w-sm">
              Precision horology redefined. Crafted with surgical-grade materials, sapphire optics, and proprietary mechanical movements.
            </p>
            <div className="pt-2 flex items-center space-x-3">
              <a href="https://instagram.com" target="_blank" rel="noreferrer" className="px-3 py-1.5 rounded-full border border-white/10 text-[10px] text-gray-400 hover:text-white hover:border-amber-400 transition-colors uppercase tracking-widest font-mono">
                Instagram
              </a>
              <a href="https://facebook.com" target="_blank" rel="noreferrer" className="px-3 py-1.5 rounded-full border border-white/10 text-[10px] text-gray-400 hover:text-white hover:border-amber-400 transition-colors uppercase tracking-widest font-mono">
                Facebook
              </a>
              <a href="https://x.com" target="_blank" rel="noreferrer" className="px-3 py-1.5 rounded-full border border-white/10 text-[10px] text-gray-400 hover:text-white hover:border-amber-400 transition-colors uppercase tracking-widest font-mono">
                X
              </a>
            </div>
          </div>

          {/* Nav Column 1 */}
          <div>
            <h4 className="text-xs uppercase tracking-[0.2em] font-semibold text-white mb-6">
              Navigation
            </h4>
            <ul className="space-y-3 text-xs tracking-wider font-light">
              <li><Link to="/shop" className="hover:text-white transition-colors">Collection</Link></li>
              <li><Link to="/story" className="hover:text-white transition-colors">About / Our Story</Link></li>
              <li><Link to="/story#craftsmanship" className="hover:text-white transition-colors">Craftsmanship</Link></li>
              <li><Link to="/customizer" className="hover:text-amber-400 transition-colors">3D Customizer Studio</Link></li>
            </ul>
          </div>

          {/* Nav Column 2 */}
          <div>
            <h4 className="text-xs uppercase tracking-[0.2em] font-semibold text-white mb-6">
              Services & Legal
            </h4>
            <ul className="space-y-3 text-xs tracking-wider font-light">
              <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Shipping</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Returns</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Terms & Conditions</a></li>
            </ul>
          </div>

          {import.meta.env.MODE === 'showcase' ? (
            <div><h4 className="text-xs uppercase tracking-widest text-amber-300 mb-4">Portfolio demo</h4>
              <p className="text-sm text-gray-400">Designed for exploration. No orders or payments are processed.</p>
              <a className="inline-block mt-4 text-sm hover:text-amber-300" href="https://aayush-barot-portfolio.netlify.app/">More work by Aayush Barot ↗</a>
            </div>
          ) : (
          <div>
            <h4 className="text-xs uppercase tracking-[0.2em] font-semibold text-white mb-6">
              The Private Journal
            </h4>
            <p className="text-xs text-gray-400 mb-4 font-light leading-relaxed">
              Subscribe to receive exclusive access to limited production runs and horological releases.
            </p>
            <form onSubmit={(e) => e.preventDefault()} className="relative">
              <input
                type="email"
                placeholder="Enter email address"
                className="w-full bg-white/5 border border-white/15 rounded-lg py-2.5 px-4 pr-10 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-amber-400 transition-colors"
              />
              <button
                type="submit"
                className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 hover:text-amber-400 transition-colors"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          </div>)}
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between text-xs font-light text-gray-500 gap-4">
          <p>© 2026 AURELIS</p>
          <p className="tracking-widest uppercase text-[10px] text-gray-400">
            SWISS ARCHITECTURE • AUTOMATIC MOVEMENTS
          </p>
        </div>
      </div>
    </footer>
  );
};
