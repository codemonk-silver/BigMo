import React, { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Minus, Plus, Star } from 'lucide-react';
import { useStore } from '../store/useStore';
import { PRODUCTS } from '../data/products';
import type { CartItem } from '../types';

export const ProductDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const product = PRODUCTS.find(p => p.id === id);
  const addToCart = useStore((state) => state.addToCart);
  const navigate = useNavigate();

  const [length, setLength] = useState<string>(product?.lengths[0] || '');
  const [texture, setTexture] = useState<string>(product?.textures[0] || '');
  const [qty, setQty] = useState<number>(1);

  if (!product) {
    return (
      <div className="bg-black min-h-screen text-white flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-serif mb-4">Product Not Found</h2>
          <Link to="/shop" className="text-yellow-500 hover:underline">Return to Shop</Link>
        </div>
      </div>
    );
  }

  const lengthPriceMod: number = parseInt(length) * 2;
  const texturePriceMod: number = texture.includes('Curly') ? 10 : 0;
  const finalPrice: number = product.basePrice + lengthPriceMod + texturePriceMod;

  const handleAdd = (): void => {
    const cartItem: CartItem = {
      product,
      selectedLength: length,
      selectedTexture: texture,
      quantity: qty,
      price: finalPrice
    };
    addToCart(cartItem);
    navigate('/cart');
  };

  return (
    <div className="bg-black min-h-screen text-white py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="h-[600px] overflow-hidden">
            <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
          </div>

          <div className="flex flex-col justify-center">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-yellow-500 uppercase tracking-widest text-sm">{product.category}</span>
              <span className="text-gray-600">|</span>
              <div className="flex items-center text-yellow-500 text-sm">
                <Star size={14} fill="currentColor" />
                <span className="ml-1">{product.rating}</span>
              </div>
            </div>
            
            <h1 className="text-4xl md:text-5xl font-serif mb-4">{product.name}</h1>
            <p className="text-3xl font-light mb-8">${finalPrice.toFixed(2)}</p>
            
            <p className="text-gray-400 mb-8 leading-relaxed">
              Experience the luxury of 100% raw human hair. Our {product.name} is double drawn, 
              ensuring thick ends and minimal shedding. Perfect for coloring, styling, and everyday wear.
            </p>

            <div className="space-y-6 mb-8">
              <div>
                <label className="block text-sm uppercase tracking-widest text-gray-500 mb-2">Length</label>
                <div className="flex flex-wrap gap-2">
                  {product.lengths.map((l: string) => (
                    <button
                      key={l}
                      onClick={() => setLength(l)}
                      className={`px-4 py-2 border transition-colors ${
                        length === l 
                          ? 'border-yellow-500 text-yellow-500' 
                          : 'border-gray-700 text-gray-300 hover:border-yellow-500'
                      }`}
                    >
                      {l}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm uppercase tracking-widest text-gray-500 mb-2">Texture</label>
                <div className="flex flex-wrap gap-2">
                  {product.textures.map((t: string) => (
                    <button
                      key={t}
                      onClick={() => setTexture(t)}
                      className={`px-4 py-2 border transition-colors ${
                        texture === t 
                          ? 'border-yellow-500 text-yellow-500' 
                          : 'border-gray-700 text-gray-300 hover:border-yellow-500'
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-6">
              <div className="flex items-center border border-gray-700">
                <button 
                  onClick={() => setQty(Math.max(1, qty - 1))} 
                  className="p-4 hover:bg-gray-900 transition-colors"
                >
                  <Minus size={16} />
                </button>
                <span className="px-4 font-bold min-w-[3rem] text-center">{qty}</span>
                <button 
                  onClick={() => setQty(qty + 1)} 
                  className="p-4 hover:bg-gray-900 transition-colors"
                >
                  <Plus size={16} />
                </button>
              </div>
              <button 
                onClick={handleAdd}
                className="flex-1 bg-yellow-600 text-black font-bold uppercase tracking-widest py-4 hover:bg-white transition-colors"
              >
                Add to Cart - ${(finalPrice * qty).toFixed(2)}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};