import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingBag, Trash2, Plus, Minus } from 'lucide-react';
import { useStore } from '../store/useStore';
import type { CartItem } from '../types';

export const CartPage: React.FC = () => {
  const { cart, removeFromCart, updateQuantity, totalPrice } = useStore();
  const navigate = useNavigate();

  if (cart.length === 0) {
    return (
      <div className="bg-black min-h-screen text-white flex flex-col items-center justify-center px-4">
        <ShoppingBag size={64} className="text-gray-700 mb-6" />
        <h2 className="text-2xl font-serif mb-4">Your Cart is Empty</h2>
        <p className="text-gray-500 mb-8">Looks like you haven't added any bundles yet.</p>
        <Link to="/shop" className="bg-yellow-600 text-black px-8 py-3 font-bold uppercase tracking-widest hover:bg-white transition-colors">
          Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-black min-h-screen text-white py-12 px-4">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl font-serif mb-12 text-center">Shopping Bag</h2>
        
        <div className="space-y-8">
          {cart.map((item: CartItem, idx: number) => (
            <div key={`${item.product.id}-${idx}`} className="flex flex-col md:flex-row gap-6 border-b border-gray-800 pb-8">
              <div className="w-full md:w-32 h-40 bg-gray-900 overflow-hidden">
                <img src={item.product.image} alt="" className="w-full h-full object-cover" />
              </div>
              
              <div className="flex-1">
                <div className="flex justify-between mb-2">
                  <h3 className="text-xl font-serif">{item.product.name}</h3>
                  <p className="text-xl font-light">${(item.price * item.quantity).toFixed(2)}</p>
                </div>
                <p className="text-gray-500 text-sm mb-4">{item.selectedLength} / {item.selectedTexture}</p>
                
                <div className="flex items-center gap-4">
                  <div className="flex items-center border border-gray-700">
                    <button 
                      onClick={() => updateQuantity(item.product.id, item.selectedLength, item.selectedTexture, -1)} 
                      className="p-2 hover:bg-gray-900 transition-colors"
                    >
                      <Minus size={14} />
                    </button>
                    <span className="px-3 text-sm min-w-[2rem] text-center">{item.quantity}</span>
                    <button 
                      onClick={() => updateQuantity(item.product.id, item.selectedLength, item.selectedTexture, 1)} 
                      className="p-2 hover:bg-gray-900 transition-colors"
                    >
                      <Plus size={14} />
                    </button>
                  </div>
                  <button 
                    onClick={() => removeFromCart(item.product.id, item.selectedLength, item.selectedTexture)}
                    className="text-gray-500 hover:text-red-500 transition-colors flex items-center gap-2 text-sm uppercase tracking-widest"
                  >
                    <Trash2 size={16} /> Remove
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col md:flex-row justify-between items-end gap-8">
          <div className="text-gray-400 text-sm">
            <p>Shipping & taxes calculated at checkout.</p>
            <p className="mt-2">Free shipping on orders over $200.</p>
          </div>
          <div className="text-right w-full md:w-auto">
            <div className="flex justify-between items-center mb-6 text-2xl font-serif">
              <span className="mr-8">Subtotal</span>
              <span>${totalPrice().toFixed(2)}</span>
            </div>
            <button 
              onClick={() => navigate('/checkout')}
              className="w-full md:w-auto bg-yellow-600 text-black px-12 py-4 font-bold uppercase tracking-widest hover:bg-white transition-colors"
            >
              Checkout
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};