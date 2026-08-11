import React, { useState } from 'react';
import { Package, ShoppingBag, LayoutDashboard, Database } from 'lucide-react';
import { ProductManager } from '../components/admin/ProductManager';
import { OrderManager } from '../components/admin/OrderManager';

export const AdminPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'products' | 'orders'>('products');

  return (
    <div className="min-h-screen bg-black text-white pt-24 pb-20 px-6 sm:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-white/10 pb-6 gap-4">
          <div>
            <div className="inline-flex items-center space-x-2 text-xs uppercase tracking-[0.25em] text-amber-400 font-mono mb-2">
              <LayoutDashboard className="w-3.5 h-3.5" />
              <span>AURELIS ADMINISTRATION HUB</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-extralight uppercase font-serif">
              MANAGEMENT STUDIO
            </h1>
          </div>

          {/* Tab Switcher */}
          <div className="flex items-center space-x-2 bg-zinc-900 p-1.5 rounded-full border border-white/10">
            <button
              onClick={() => setActiveTab('products')}
              className={`px-5 py-2 rounded-full text-xs font-semibold uppercase tracking-wider transition-all flex items-center space-x-2 ${
                activeTab === 'products'
                  ? 'bg-amber-500 text-black shadow-lg shadow-amber-500/20'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              <Database className="w-3.5 h-3.5" />
              <span>Watch Catalog</span>
            </button>

            <button
              onClick={() => setActiveTab('orders')}
              className={`px-5 py-2 rounded-full text-xs font-semibold uppercase tracking-wider transition-all flex items-center space-x-2 ${
                activeTab === 'orders'
                  ? 'bg-amber-500 text-black shadow-lg shadow-amber-500/20'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>Customer Orders</span>
            </button>
          </div>
        </div>

        {/* Tab Content */}
        {activeTab === 'products' ? <ProductManager /> : <OrderManager />}
      </div>
    </div>
  );
};
