import { collection } from '../data/collection';
import React, { createContext, useContext, useState, useEffect } from 'react';
import { WatchProduct } from '../types';
import { INITIAL_PRODUCTS } from '../data/initialProducts';

interface ProductContextType {
  products: WatchProduct[];
  loading: boolean;
  error: string | null;
  getProductBySlug: (slug: string) => WatchProduct | undefined;
  addProduct: (product: Omit<WatchProduct, 'id'>) => Promise<void>;
  updateProduct: (id: string, updated: Partial<WatchProduct>) => Promise<void>;
  deleteProduct: (id: string) => Promise<void>;
}

const ProductContext = createContext<ProductContextType | undefined>(undefined);

export const ProductProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [products, setProducts] = useState<WatchProduct[]>(() => import.meta.env.MODE === "showcase" ? collection(INITIAL_PRODUCTS) : INITIAL_PRODUCTS);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchProducts = async () => {
    if (import.meta.env.MODE === 'showcase') {
      setLoading(false);
      return;
    }
    try {
      setLoading(true);
      const res = await fetch('http://localhost:5000/api/products');
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data) && data.length > 0) {
          const mapped = data.map((item: any) => ({
            ...item,
            id: item._id || item.id || item.slug
          }));
          setProducts(mapped);
        }
      }
    } catch (err) {
      console.log('[AURELIS Client] Operating with localized initial watch catalog state.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const getProductBySlug = (slug: string) => {
    return products.find((p) => p.slug === slug || p.id === slug);
  };

  const addProduct = async (newProductData: Omit<WatchProduct, 'id'>) => {
    const newId = 'w_' + Date.now();
    const newProd: WatchProduct = {
      ...newProductData,
      id: newId,
      slug: newProductData.slug || newProductData.name.toLowerCase().replace(/[^a-z0-9]/g, '-')
    };

    setProducts((prev) => [newProd, ...prev]);

    try {
      await fetch('http://localhost:5000/api/products', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newProd)
      });
    } catch (e) {
      console.log('[AURELIS Admin] Product added locally.');
    }
  };

  const updateProduct = async (id: string, updatedData: Partial<WatchProduct>) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === id || p._id === id ? { ...p, ...updatedData } : p))
    );

    try {
      await fetch(`http://localhost:5000/api/products/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updatedData)
      });
    } catch (e) {
      console.log('[AURELIS Admin] Product updated locally.');
    }
  };

  const deleteProduct = async (id: string) => {
    setProducts((prev) => prev.filter((p) => p.id !== id && p._id !== id));

    try {
      await fetch(`http://localhost:5000/api/products/${id}`, {
        method: 'DELETE'
      });
    } catch (e) {
      console.log('[AURELIS Admin] Product removed locally.');
    }
  };

  return (
    <ProductContext.Provider
      value={{
        products,
        loading,
        error,
        getProductBySlug,
        addProduct,
        updateProduct,
        deleteProduct
      }}
    >
      {children}
    </ProductContext.Provider>
  );
};

export const useProducts = () => {
  const context = useContext(ProductContext);
  if (!context) {
    throw new Error('useProducts must be used within a ProductProvider');
  }
  return context;
};
