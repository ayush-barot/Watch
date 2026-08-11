import React, { useState } from 'react';
import { ShoppingBag, Sparkles, Check, RefreshCw } from 'lucide-react';
import { WatchViewer } from '../3d/WatchViewer';
import { useCart } from '../../context/CartContext';
import { CustomizationOptions, WatchProduct } from '../../types';

export const WatchConfigurator: React.FC = () => {
  const { addToCart } = useCart();

  const [options, setOptions] = useState<CustomizationOptions>({
    caseMaterial: 'Stainless Steel',
    strap: 'Metal Bracelet',
    dialColor: 'Onyx Black'
  });

  // Material Surcharge Calculations
  const calculatePrice = () => {
    let base = 1899;
    if (options.caseMaterial === 'Titanium') base += 200;
    if (options.caseMaterial === 'Rose Gold') base += 400;
    if (options.caseMaterial === 'Black DLC') base += 150;
    if (options.strap === 'Metal Bracelet') base += 150;
    return base;
  };

  const totalPrice = calculatePrice();

  const handleAddToCart = () => {
    const customWatchProduct: WatchProduct = {
      id: `custom_${Date.now()}`,
      name: `AURELIS Custom Bespoke (${options.caseMaterial})`,
      slug: `custom-${options.caseMaterial.toLowerCase().replace(' ', '-')}`,
      brand: 'AURELIS Studio',
      price: totalPrice,
      description: `Bespoke custom watch configured with ${options.caseMaterial} case, ${options.strap} strap, and ${options.dialColor} dial.`,
      category: 'Executive',
      colors: [options.dialColor],
      materials: [options.caseMaterial, options.strap],
      images: ['https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1200&q=80'],
      model3D: '/models/watches/aurelis-x1.glb',
      specifications: {
        caseDiameter: '41mm',
        caseThickness: '10.5mm',
        waterResistance: '100m / 10 ATM',
        movement: 'In-House Caliber A-9000 Automatic',
        powerReserve: '72 Hours',
        crystal: 'Anti-Reflective Sapphire',
        strapWidth: '20mm'
      },
      features: ['Bespoke Custom Configuration', 'Hand-Assembled in Switzerland', '5-Year Warranty'],
      stock: 1,
      featured: false,
      bestseller: false
    };

    addToCart(customWatchProduct, 1, options, totalPrice);
  };

  const resetConfig = () => {
    setOptions({
      caseMaterial: 'Stainless Steel',
      strap: 'Metal Bracelet',
      dialColor: 'Onyx Black'
    });
  };

  const caseMaterials = [
    { name: 'Stainless Steel', color: '#e2e8f0', price: 0 },
    { name: 'Titanium', color: '#64748b', price: 200 },
    { name: 'Rose Gold', color: '#e5c158', price: 400 },
    { name: 'Black DLC', color: '#1e293b', price: 150 }
  ];

  const straps = [
    { name: 'Metal Bracelet', label: 'Matching Bracelet', price: 150 },
    { name: 'Black Leather', label: 'Fine Italian Leather', price: 0 },
    { name: 'Brown Leather', label: 'Cognac Leather', price: 0 },
    { name: 'Rubber', label: 'Tactical Vulcanized Rubber', price: 0 }
  ];

  const dialColors = [
    { name: 'Onyx Black', hex: '#090a0f' },
    { name: 'Sunburst Silver', hex: '#cbd5e1' },
    { name: 'Midnight Blue', hex: '#0b192c' },
    { name: 'Emerald Green', hex: '#064e3b' }
  ];

  return (
    <div className="min-h-screen bg-black text-white pt-24 pb-16 px-6 sm:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 pb-6 border-b border-white/10 gap-4">
          <div>
            <div className="inline-flex items-center space-x-2 text-xs uppercase tracking-[0.25em] text-amber-400 font-mono mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              <span>AURELIS Studio • 3D Atelier</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-extralight uppercase tracking-wider font-serif">
              WATCH CONFIGURATOR
            </h1>
          </div>

          <div className="flex items-center space-x-4">
            <button
              onClick={resetConfig}
              className="text-xs uppercase tracking-wider text-gray-400 hover:text-white flex items-center space-x-1.5 px-3 py-2 rounded-full border border-white/10 hover:border-white/20 transition-colors"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Reset Configuration</span>
            </button>

            <div className="text-right">
              <span className="text-xs text-gray-400 block uppercase tracking-wider">Estimated Total</span>
              <span className="text-2xl sm:text-3xl font-medium text-amber-300">
                ${totalPrice.toLocaleString()}
              </span>
            </div>
          </div>
        </div>

        {/* Main Grid: Left 3D Canvas, Right Control Options */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* 3D Interactive Canvas Stage */}
          <div className="lg:col-span-7 bg-zinc-900/60 rounded-3xl border border-white/10 p-6 h-[480px] sm:h-[580px] relative overflow-hidden backdrop-blur-xl flex items-center justify-center">
            <WatchViewer
              caseMaterial={options.caseMaterial}
              strapType={options.strap}
              dialColor={options.dialColor}
              interactive={true}
              autoRotate={false}
              cameraDistance={7.5}
              className="w-full h-full"
            />
          </div>

          {/* Right Control Panels */}
          <div className="lg:col-span-5 space-y-8 bg-zinc-900/40 p-8 rounded-3xl border border-white/10 backdrop-blur-md">
            {/* 1. Case Material Selector */}
            <div className="space-y-4">
              <h3 className="text-xs uppercase tracking-[0.2em] font-semibold text-gray-300 flex items-center justify-between">
                <span>1. Case Material</span>
                <span className="text-amber-400 font-mono">{options.caseMaterial}</span>
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {caseMaterials.map((mat) => {
                  const isSelected = options.caseMaterial === mat.name;
                  return (
                    <button
                      key={mat.name}
                      onClick={() => setOptions({ ...options, caseMaterial: mat.name as any })}
                      className={`p-3.5 rounded-xl border text-left transition-all relative flex items-center space-x-3 ${
                        isSelected
                          ? 'bg-amber-500/10 border-amber-400 text-white shadow-lg shadow-amber-500/10'
                          : 'bg-white/5 border-white/10 text-gray-400 hover:text-white hover:bg-white/10'
                      }`}
                    >
                      <span
                        className="w-4 h-4 rounded-full border border-white/30 flex-shrink-0"
                        style={{ backgroundColor: mat.color }}
                      />
                      <div className="flex-1">
                        <div className="text-xs font-medium uppercase tracking-wider">{mat.name}</div>
                        {mat.price > 0 && (
                          <div className="text-[10px] text-amber-400 font-mono">+${mat.price}</div>
                        )}
                      </div>
                      {isSelected && <Check className="w-4 h-4 text-amber-400" />}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 2. Strap Options */}
            <div className="space-y-4 pt-4 border-t border-white/10">
              <h3 className="text-xs uppercase tracking-[0.2em] font-semibold text-gray-300 flex items-center justify-between">
                <span>2. Strap & Bracelet</span>
                <span className="text-amber-400 font-mono">{options.strap}</span>
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {straps.map((s) => {
                  const isSelected = options.strap === s.name;
                  return (
                    <button
                      key={s.name}
                      onClick={() => setOptions({ ...options, strap: s.name as any })}
                      className={`p-3.5 rounded-xl border text-left transition-all flex items-center justify-between ${
                        isSelected
                          ? 'bg-amber-500/10 border-amber-400 text-white'
                          : 'bg-white/5 border-white/10 text-gray-400 hover:text-white hover:bg-white/10'
                      }`}
                    >
                      <div>
                        <div className="text-xs font-medium uppercase tracking-wider">{s.name}</div>
                        {s.price > 0 && (
                          <div className="text-[10px] text-amber-400 font-mono">+${s.price}</div>
                        )}
                      </div>
                      {isSelected && <Check className="w-4 h-4 text-amber-400" />}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 3. Dial Colors */}
            <div className="space-y-4 pt-4 border-t border-white/10">
              <h3 className="text-xs uppercase tracking-[0.2em] font-semibold text-gray-300 flex items-center justify-between">
                <span>3. Dial Finish</span>
                <span className="text-amber-400 font-mono">{options.dialColor}</span>
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {dialColors.map((d) => {
                  const isSelected = options.dialColor === d.name;
                  return (
                    <button
                      key={d.name}
                      onClick={() => setOptions({ ...options, dialColor: d.name as any })}
                      className={`p-3.5 rounded-xl border text-left transition-all flex items-center space-x-3 ${
                        isSelected
                          ? 'bg-amber-500/10 border-amber-400 text-white'
                          : 'bg-white/5 border-white/10 text-gray-400 hover:text-white hover:bg-white/10'
                      }`}
                    >
                      <span
                        className="w-4 h-4 rounded-full border border-white/40 shadow-inner flex-shrink-0"
                        style={{ backgroundColor: d.hex }}
                      />
                      <div className="text-xs font-medium uppercase tracking-wider flex-1">{d.name}</div>
                      {isSelected && <Check className="w-4 h-4 text-amber-400" />}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Add Custom Build to Cart Button */}
            <div className="pt-6 border-t border-white/10">
              <button
                onClick={handleAddToCart}
                className="w-full bg-amber-500 hover:bg-amber-400 text-black py-4 rounded-full text-xs font-semibold uppercase tracking-widest flex items-center justify-center space-x-2 transition-all transform hover:scale-[1.02] shadow-xl shadow-amber-500/20"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>ADD BESPOKE BUILD TO CART • ${totalPrice.toLocaleString()}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
