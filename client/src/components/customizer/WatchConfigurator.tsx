import React, { useState, useRef } from 'react';
import { ShoppingBag, Sparkles, Check, RefreshCw, Watch, Camera, Smartphone, Volume2, X, Download } from 'lucide-react';
import { WatchViewer } from '../3d/WatchViewer';
import { useCart } from '../../context/CartContext';
import { CustomizationOptions, WatchProduct } from '../../types';
import { INITIAL_PRODUCTS } from '../../data/initialProducts';

/**
 * Web Audio API Synthesizer for Mechanical Watch Click Sound Feedback
 * Provides zero-latency tactile audio feedback without external asset dependencies.
 */
const playClickSound = (frequency = 1200, duration = 0.04) => {
  try {
    const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(frequency, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(300, ctx.currentTime + duration);

    gain.gain.setValueAtTime(0.15, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start();
    osc.stop(ctx.currentTime + duration);
  } catch (e) {
    // Audio Context fail silent fallback
  }
};

export const WatchConfigurator: React.FC = () => {
  const { addToCart } = useCart();
  const [selectedWatch, setSelectedWatch] = useState<WatchProduct>(INITIAL_PRODUCTS[0]);
  const [canvasElement, setCanvasElement] = useState<HTMLCanvasElement | null>(null);
  const [isARModalOpen, setIsARModalOpen] = useState(false);
  const stage = useRef<HTMLDivElement>(null);
  const [exporting, setExporting] = useState(false);
  const [snapshotError, setSnapshotError] = useState('');

  const [options, setOptions] = useState<CustomizationOptions>({
    caseMaterial: 'Stainless Steel',
    strap: 'Metal Bracelet',
    dialColor: 'Onyx Black',
  });

  // Material Surcharge Calculations
  const calculatePrice = () => {
    let base = selectedWatch.price;
    if (options.caseMaterial === 'Titanium') base += 200;
    if (options.caseMaterial === 'Rose Gold') base += 400;
    if (options.caseMaterial === 'Black DLC') base += 150;
    if (options.strap === 'Metal Bracelet') base += 150;
    return base;
  };

  const totalPrice = calculatePrice();

  const handleOptionChange = <K extends keyof CustomizationOptions>(key: K, value: CustomizationOptions[K]) => {
    playClickSound(1400, 0.035);
    setOptions((prev) => ({ ...prev, [key]: value }));
  };

  const handleWatchSelect = (watch: WatchProduct) => {
    playClickSound(900, 0.05);
    setSelectedWatch(watch);
  };

  const handleAddToCart = () => {
    playClickSound(1800, 0.06);
    const customWatchProduct: WatchProduct = {
      id: `custom_${selectedWatch.id}_${Date.now()}`,
      name: `${selectedWatch.name} Bespoke (${options.caseMaterial})`,
      slug: `${selectedWatch.slug}-custom`,
      brand: 'AURELIS Studio',
      price: totalPrice,
      description: `Bespoke custom ${selectedWatch.name} configured with ${options.caseMaterial} case, ${options.strap} strap, and ${options.dialColor} dial.`,
      category: selectedWatch.category,
      colors: [options.dialColor],
      materials: [options.caseMaterial, options.strap],
      images: selectedWatch.images,
      model3D: selectedWatch.model3D,
      specifications: selectedWatch.specifications,
      features: [...selectedWatch.features, 'Bespoke Custom Configuration'],
      stock: 1,
      featured: false,
      bestseller: false,
    };

    addToCart(customWatchProduct, 1, options, totalPrice);
  };

  const resetConfig = () => {
    playClickSound(800, 0.05);
    setOptions({
      caseMaterial: 'Stainless Steel',
      strap: 'Metal Bracelet',
      dialColor: 'Onyx Black',
    });
  };

  const captureSnapshot = async () => {
    playClickSound(2200, 0.08);
    setSnapshotError('');
    setExporting(true);
    try {
      let canvas = canvasElement;
      if (!canvas) {
        const preview = stage.current?.querySelector<SVGSVGElement>('svg[role="img"]');
        if (!preview) {
          setSnapshotError('The preview is still loading. Try again in a moment.');
          return;
        }
        // Serialize a copy so export dimensions never resize the visible preview.
        const copy = preview.cloneNode(true) as SVGSVGElement;
        const { width, height } = preview.viewBox.baseVal;
        copy.setAttribute('width', String(width * 3));
        copy.setAttribute('height', String(height * 3));
        const image = new Image();
        const svg = new XMLSerializer().serializeToString(copy);
        image.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
        await image.decode();
        canvas = document.createElement('canvas');
        canvas.width = image.naturalWidth;
        canvas.height = image.naturalHeight;
        const context = canvas.getContext('2d');
        if (!context) throw new Error('Canvas unavailable');
        context.drawImage(image, 0, 0);
      }
      const dataUrl = canvas.toDataURL('image/png');
      if (!dataUrl.startsWith('data:image/png')) throw new Error('Empty snapshot');
      const link = document.createElement('a');
      link.download = `AURELIS-${selectedWatch.slug}-custom.png`;
      link.href = dataUrl;
      link.click();
    } catch (e) {
      console.error('Snapshot export failed', e);
      setSnapshotError('Could not export the watch. Please try again.');
    } finally {
      setExporting(false);
    }
  };

  const caseMaterials = [
    { name: 'Stainless Steel', color: '#e2e8f0', price: 0 },
    { name: 'Titanium', color: '#64748b', price: 200 },
    { name: 'Rose Gold', color: '#e5c158', price: 400 },
    { name: 'Black DLC', color: '#1e293b', price: 150 },
  ];

  const straps = [
    { name: 'Metal Bracelet', label: 'Matching Bracelet', price: 150 },
    { name: 'Black Leather', label: 'Fine Italian Leather', price: 0 },
    { name: 'Brown Leather', label: 'Cognac Leather', price: 0 },
    { name: 'Rubber', label: 'Tactical Vulcanized Rubber', price: 0 },
  ];

  const dialColors = [
    { name: 'Onyx Black', hex: '#090a0f' },
    { name: 'Sunburst Silver', hex: '#cbd5e1' },
    { name: 'Midnight Blue', hex: '#0b192c' },
    { name: 'Emerald Green', hex: '#064e3b' },
  ];

  return (
    <div className="min-h-screen bg-black text-white pt-24 pb-16 px-6 sm:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 pb-6 border-b border-white/10 gap-4">
          <div>
            <div className="inline-flex items-center space-x-2 text-xs uppercase tracking-[0.25em] text-amber-400 font-mono mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              <span>AURELIS Studio • Bespoke 3D Atelier</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-extralight uppercase tracking-wider font-serif">
              WATCH CONFIGURATOR
            </h1>
          </div>

          <div className="flex items-center space-x-4 flex-wrap gap-y-2">
            <button
              onClick={captureSnapshot}
              disabled={exporting}
              className="text-xs uppercase tracking-wider text-amber-400 hover:text-amber-300 flex items-center space-x-1.5 px-3.5 py-2 rounded-full border border-amber-500/30 bg-amber-500/10 hover:bg-amber-500/20 transition-all"
              title="Download a PNG of the current watch"
            >
              <Camera className="w-3.5 h-3.5" />
              <span>{exporting ? 'EXPORTING…' : 'EXPORT SNAPSHOT'}</span>
            </button>

            <button
              onClick={() => {
                playClickSound(1600, 0.04);
                setIsARModalOpen(true);
              }}
              className="text-xs uppercase tracking-wider text-gray-300 hover:text-white flex items-center space-x-1.5 px-3.5 py-2 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 transition-all"
            >
              <Smartphone className="w-3.5 h-3.5 text-amber-400" />
              <span>VIEW IN AR</span>
            </button>

            <button
              onClick={resetConfig}
              className="text-xs uppercase tracking-wider text-gray-400 hover:text-white flex items-center space-x-1.5 px-3 py-2 rounded-full border border-white/10 hover:border-white/20 transition-colors"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Reset Options</span>
            </button>

            <div className="text-right pl-2">
              <span className="text-xs text-gray-400 block uppercase tracking-wider">Estimated Total</span>
              <span className="text-2xl sm:text-3xl font-medium text-amber-300">
                ${totalPrice.toLocaleString()}
              </span>
            </div>
          </div>
        </div>

        {/* Model Switcher Bar */}
        <div className="mb-8 bg-zinc-900/60 p-4 rounded-2xl border border-white/10 backdrop-blur-md overflow-x-auto flex items-center space-x-3 scrollbar-none">
          <span className="text-xs text-gray-400 font-mono uppercase tracking-wider flex items-center space-x-1 pr-3 border-r border-white/10 flex-shrink-0">
            <Watch className="w-4 h-4 text-amber-400" />
            <span>Select Model:</span>
          </span>
          {INITIAL_PRODUCTS.map((watch) => (
            <button
              key={watch.id}
              onClick={() => handleWatchSelect(watch)}
              className={`px-4 py-2 rounded-xl text-xs font-medium uppercase tracking-wider whitespace-nowrap transition-all flex items-center space-x-2 ${
                selectedWatch.id === watch.id
                  ? 'bg-amber-500 text-black shadow-lg shadow-amber-500/20'
                  : 'bg-white/5 text-gray-400 hover:text-white hover:bg-white/10'
              }`}
            >
              <span>{watch.name}</span>
            </button>
          ))}
        </div>

        {/* Main Grid: Left 3D Canvas, Right Control Options */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* 3D Interactive Canvas Stage */}
          <div ref={stage} className="lg:col-span-7 bg-zinc-900/60 rounded-3xl border border-white/10 p-6 h-[480px] sm:h-[580px] relative overflow-hidden backdrop-blur-xl flex items-center justify-center">
            {snapshotError && <p role="alert" className="absolute top-3 z-10 text-sm text-amber-300">{snapshotError}</p>}
            <WatchViewer
              caseMaterial={options.caseMaterial}
              strapType={options.strap}
              dialColor={options.dialColor}
              interactive={true}
              autoRotate={false}
              cameraDistance={7.5}
              className="w-full h-full"
              onCreatedCanvas={(canvas) => setCanvasElement(canvas)}
            />
          </div>

          {/* Right Control Panels */}
          <div className="lg:col-span-5 space-y-8 bg-zinc-900/40 p-8 rounded-3xl border border-white/10 backdrop-blur-md">
            {/* Selected Model Details Banner */}
            <div className="bg-zinc-950/80 p-4 rounded-2xl border border-white/10">
              <span className="text-[10px] text-amber-400 font-mono uppercase tracking-widest block">
                Base Model • {selectedWatch.category}
              </span>
              <h3 className="text-base font-semibold text-white uppercase tracking-wider mt-0.5">
                {selectedWatch.name}
              </h3>
              <p className="text-xs text-gray-400 font-light mt-1 line-clamp-2">
                {selectedWatch.description}
              </p>
            </div>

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
                      onClick={() => handleOptionChange('caseMaterial', mat.name as any)}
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
                      onClick={() => handleOptionChange('strap', s.name as any)}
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
                      onClick={() => handleOptionChange('dialColor', d.name as any)}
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

      {/* AR Modal */}
      {isARModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-zinc-900 border border-white/10 rounded-3xl p-6 max-w-lg w-full text-center relative shadow-2xl">
            <button
              onClick={() => setIsARModalOpen(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-white p-2 rounded-full bg-white/5"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="w-12 h-12 rounded-full bg-amber-500/10 border border-amber-500/20 flex items-center justify-center mx-auto mb-4 text-amber-400">
              <Smartphone className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-serif uppercase tracking-wider text-white mb-2">
              Augmented Reality Preview
            </h3>
            <p className="text-xs text-gray-400 mb-6 font-light">
              Experience the {selectedWatch.name} on your wrist. Scan the QR code or tap launch on supported WebXR mobile browsers.
            </p>
            <div className="bg-zinc-950 p-6 rounded-2xl border border-white/10 flex flex-col items-center justify-center mb-6">
              <div className="w-36 h-36 bg-white p-2 rounded-xl mb-3 flex items-center justify-center text-black text-[10px] font-mono text-center">
                [ AR QR CODE SIMULATION ]
              </div>
              <span className="text-[10px] text-amber-400 font-mono uppercase tracking-widest">
                iOS Quick Look & Android SceneViewer Ready
              </span>
            </div>
            <button
              onClick={() => setIsARModalOpen(false)}
              className="w-full bg-white/10 hover:bg-white/20 text-white py-3 rounded-full text-xs font-semibold uppercase tracking-wider transition-colors"
            >
              Close AR Preview
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

