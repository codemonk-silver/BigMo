import React from 'react';
import { Link } from 'react-router-dom';
import { Star } from 'lucide-react';
import type { Product } from '../types';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => (
  <div className="bg-black border border-gray-800 group hover:border-yellow-600/50 transition-all duration-300">
    <div className="relative h-80 overflow-hidden">
      <img 
        src={product.image} 
        alt={product.name} 
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" 
      />
      <div className="absolute top-4 right-4 bg-white text-black text-xs font-bold px-2 py-1">
        ${product.basePrice}+
      </div>
    </div>
    <div className="p-6">
      <div className="flex justify-between items-start mb-2">
        <h4 className="text-xl font-serif text-white group-hover:text-yellow-500 transition-colors">{product.name}</h4>
        <div className="flex items-center text-yellow-500 text-xs">
          <Star size={12} fill="currentColor" />
          <span className="ml-1">{product.rating}</span>
        </div>
      </div>
      <p className="text-gray-500 text-sm mb-4">{product.category} Collection</p>
      <Link 
        to={`/product/${product.id}`} 
        className="block w-full text-center border border-gray-700 text-gray-300 py-3 hover:bg-yellow-600 hover:text-black hover:border-yellow-600 transition-all uppercase text-xs tracking-widest font-bold"
      >
        Select Options
      </Link>
    </div>
  </div>
);