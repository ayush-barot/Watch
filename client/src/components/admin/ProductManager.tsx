import React, { useState } from 'react';
import { Plus, Edit2, Trash2, Check, X, ShieldAlert, Sparkles } from 'lucide-react';
import { useProducts } from '../../context/ProductContext';
import { WatchProduct } from '../../types';

export const ProductManager: React.FC = () => {
  const { products, addProduct, updateProduct, deleteProduct } = useProducts();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  const emptyForm: Omit<WatchProduct, 'id'> = {
    name: '',
    slug: '',
    brand: 'AURELIS',
    price: 2500,
    description: '',
    category: 'Executive',
    colors: ['Onyx Black', 'Silver'],
    materials: ['Stainless Steel', 'Sapphire Glass'],
    images: ['https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1200&q=80'],
    model3D: '/models/watches/aurelis-x1.glb',
    specifications: {
      caseDiameter: '41mm',
      caseThickness: '10.5mm',
      waterResistance: '100m / 10 ATM',
      movement: 'Caliber A-9000 Automatic',
      powerReserve: '72 Hours',
      crystal: 'Anti-Reflective Sapphire',
      strapWidth: '20mm'
    },
    features: ['Surgical Grade Steel', 'Hand Assembled'],
    stock: 10,
    featured: false,
    bestseller: false
  };

  const [formData, setFormData] = useState(emptyForm);

  const handleOpenCreate = () => {
    setEditingId(null);
    setFormData(emptyForm);
    setIsModalOpen(true);
  };

  const handleOpenEdit = (watch: WatchProduct) => {
    setEditingId(watch.id);
    setFormData({
      name: watch.name,
      slug: watch.slug,
      brand: watch.brand,
      price: watch.price,
      description: watch.description,
      category: watch.category,
      colors: watch.colors,
      materials: watch.materials,
      images: watch.images,
      model3D: watch.model3D,
      specifications: watch.specifications,
      features: watch.features,
      stock: watch.stock,
      featured: watch.featured,
      bestseller: watch.bestseller
    });
    setIsModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (editingId) {
      await updateProduct(editingId, formData);
    } else {
      await addProduct(formData);
    }
    setIsModalOpen(false);
  };

  return (
    <div className="space-y-8">
      {/* Action Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-light uppercase tracking-wider text-white">
            WATCH CATALOG ({products.length})
          </h2>
          <p className="text-xs text-gray-400 font-light">
            Centralized inventory database. Adding or modifying entries updates the entire UI automatically.
          </p>
        </div>

        <button
          onClick={handleOpenCreate}
          className="bg-amber-500 hover:bg-amber-400 text-black px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-widest flex items-center space-x-2 transition-all"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Timepiece</span>
        </button>
      </div>

      {/* Watches Table */}
      <div className="bg-zinc-900/60 rounded-2xl border border-white/10 overflow-hidden backdrop-blur-md">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-zinc-950/80 text-gray-400 uppercase tracking-widest border-b border-white/10 font-mono">
              <tr>
                <th className="p-4">Watch</th>
                <th className="p-4">Category</th>
                <th className="p-4">Price</th>
                <th className="p-4">Stock</th>
                <th className="p-4">Badges</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-gray-300 font-light">
              {products.map((watch) => (
                <tr key={watch.id} className="hover:bg-white/5 transition-colors">
                  <td className="p-4 flex items-center space-x-3">
                    <img
                      src={watch.images[0]}
                      alt={watch.name}
                      className="w-10 h-10 rounded-lg object-contain bg-zinc-800 p-1"
                    />
                    <div>
                      <span className="font-medium text-white block uppercase tracking-wider">
                        {watch.name}
                      </span>
                      <span className="text-[10px] text-gray-500 font-mono">/{watch.slug}</span>
                    </div>
                  </td>
                  <td className="p-4 font-mono text-amber-400">{watch.category}</td>
                  <td className="p-4 font-medium text-white">${watch.price.toLocaleString()}</td>
                  <td className="p-4">
                    <span className={`px-2.5 py-1 rounded-full text-[10px] font-mono ${watch.stock > 0 ? 'bg-emerald-500/20 text-emerald-400' : 'bg-rose-500/20 text-rose-400'}`}>
                      {watch.stock} units
                    </span>
                  </td>
                  <td className="p-4 space-x-1">
                    {watch.featured && (
                      <span className="bg-amber-500/20 text-amber-300 text-[9px] px-2 py-0.5 rounded uppercase">
                        Featured
                      </span>
                    )}
                    {watch.bestseller && (
                      <span className="bg-blue-500/20 text-blue-300 text-[9px] px-2 py-0.5 rounded uppercase">
                        Bestseller
                      </span>
                    )}
                  </td>
                  <td className="p-4 text-right space-x-2">
                    <button
                      onClick={() => handleOpenEdit(watch)}
                      className="p-1.5 bg-white/10 hover:bg-white/20 text-white rounded-lg transition-colors"
                      title="Edit"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => deleteProduct(watch.id)}
                      className="p-1.5 bg-rose-500/20 hover:bg-rose-500 text-rose-300 hover:text-white rounded-lg transition-colors"
                      title="Delete"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add / Edit Watch Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xl flex items-center justify-center p-4 overflow-y-auto animate-fadeIn">
          <div className="bg-zinc-900 border border-white/15 rounded-3xl w-full max-w-2xl p-8 relative shadow-2xl space-y-6 my-8">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <h3 className="text-xl font-light text-white uppercase tracking-wider">
                {editingId ? 'Edit Timepiece Data' : 'Add New Watch Product'}
              </h3>
              <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-gray-400 block mb-1">Watch Name</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-white/5 border border-white/15 rounded-lg py-2 px-3 text-white focus:outline-none focus:border-amber-400"
                    placeholder="e.g. AURELIS Nova"
                  />
                </div>
                <div>
                  <label className="text-gray-400 block mb-1">Slug URL</label>
                  <input
                    type="text"
                    value={formData.slug}
                    onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                    className="w-full bg-white/5 border border-white/15 rounded-lg py-2 px-3 text-white focus:outline-none focus:border-amber-400"
                    placeholder="e.g. aurelis-nova"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="text-gray-400 block mb-1">Price ($)</label>
                  <input
                    type="number"
                    required
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: Number(e.target.value) })}
                    className="w-full bg-white/5 border border-white/15 rounded-lg py-2 px-3 text-white focus:outline-none focus:border-amber-400"
                  />
                </div>
                <div>
                  <label className="text-gray-400 block mb-1">Stock Quantity</label>
                  <input
                    type="number"
                    value={formData.stock}
                    onChange={(e) => setFormData({ ...formData, stock: Number(e.target.value) })}
                    className="w-full bg-white/5 border border-white/15 rounded-lg py-2 px-3 text-white focus:outline-none focus:border-amber-400"
                  />
                </div>
                <div>
                  <label className="text-gray-400 block mb-1">Category</label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value as any })}
                    className="w-full bg-zinc-800 border border-white/15 rounded-lg py-2 px-3 text-white focus:outline-none focus:border-amber-400"
                  >
                    <option value="Executive">Executive</option>
                    <option value="Chronograph">Chronograph</option>
                    <option value="Tourbillon">Tourbillon</option>
                    <option value="Heritage">Heritage</option>
                    <option value="Sport">Sport</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-gray-400 block mb-1">Description</label>
                <textarea
                  rows={3}
                  required
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full bg-white/5 border border-white/15 rounded-lg py-2 px-3 text-white focus:outline-none focus:border-amber-400"
                />
              </div>

              <div>
                <label className="text-gray-400 block mb-1">3D Model File Path</label>
                <input
                  type="text"
                  value={formData.model3D}
                  onChange={(e) => setFormData({ ...formData, model3D: e.target.value })}
                  className="w-full bg-white/5 border border-white/15 rounded-lg py-2 px-3 text-white focus:outline-none focus:border-amber-400"
                  placeholder="/models/watches/aurelis-nova.glb"
                />
              </div>

              <div className="flex items-center space-x-6 pt-2">
                <label className="flex items-center space-x-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.featured}
                    onChange={(e) => setFormData({ ...formData, featured: e.target.checked })}
                    className="rounded bg-white/10 border-white/20 text-amber-500 focus:ring-0"
                  />
                  <span className="text-gray-300">Mark as Featured</span>
                </label>

                <label className="flex items-center space-x-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.bestseller}
                    onChange={(e) => setFormData({ ...formData, bestseller: e.target.checked })}
                    className="rounded bg-white/10 border-white/20 text-amber-500 focus:ring-0"
                  />
                  <span className="text-gray-300">Mark as Bestseller</span>
                </label>
              </div>

              <div className="pt-6 border-t border-white/10 flex justify-end space-x-3">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-5 py-2.5 rounded-full border border-white/15 text-gray-300 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-full bg-amber-500 text-black font-semibold uppercase tracking-wider hover:bg-amber-400"
                >
                  {editingId ? 'Save Changes' : 'Create Product'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
