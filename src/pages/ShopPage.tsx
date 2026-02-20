import React, { useState } from 'react';
import { ProductCard } from '../components/ProductCard';
import { PRODUCTS } from '../data/products';
import type { Category } from '../types';

export const ShopPage: React.FC = () => {
  const [filter, setFilter] = useState<Category | 'All'>('All');
  
  const filteredProducts = filter === 'All' 
    ? PRODUCTS 
    : PRODUCTS.filter(p => p.category === filter);

  const categories: (Category | 'All')[] = ['All', 'Brazilian', 'Peruvian', 'Wig', 'Bundle'];

  return (
    <div className="bg-black min-h-screen text-white py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-serif mb-8 text-center">The Collection</h2>
        
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-6 py-2 text-sm uppercase tracking-widest transition-all ${
                filter === cat 
                  ? 'bg-yellow-600 text-black font-bold' 
                  : 'bg-gray-900 text-gray-400 hover:bg-gray-800'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
};