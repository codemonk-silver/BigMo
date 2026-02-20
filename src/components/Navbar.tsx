import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, Menu, X } from 'lucide-react';
import { useStore } from '../store/useStore';
import type { StoreState } from '../types';

export const Navbar: React.FC = () => {
  const totalItems = useStore((state: StoreState) => state.totalItems());
  const [isOpen, setIsOpen] = useState<boolean>(false);

  return (
    <nav className="bg-black text-white sticky top-0 z-50 border-b border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-full flex items-center justify-center">
              <span className="text-black font-bold text-lg">L</span>
            </div>
            <span className="text-2xl font-serif font-bold tracking-wider">
              LUXE<span className="text-yellow-500">HAIR</span>
            </span>
          </Link>
          
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className="hover:text-yellow-500 transition-colors uppercase text-sm tracking-widest">Home</Link>
            <Link to="/shop" className="hover:text-yellow-500 transition-colors uppercase text-sm tracking-widest">Shop</Link>
            <Link to="/cart" className="relative hover:text-yellow-500 transition-colors">
              <ShoppingBag size={24} />
              {totalItems > 0 && (
                <span className="absolute -top-2 -right-2 bg-yellow-500 text-black text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </Link>
          </div>

          <div className="md:hidden flex items-center">
             <Link to="/cart" className="mr-4 relative">
              <ShoppingBag size={24} />
              {totalItems > 0 && (
                <span className="absolute -top-2 -right-2 bg-yellow-500 text-black text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </Link>
            <button onClick={() => setIsOpen(!isOpen)}>
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-gray-900 border-b border-gray-800">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <Link to="/" onClick={() => setIsOpen(false)} className="block px-3 py-2 text-base font-medium hover:text-yellow-500">Home</Link>
            <Link to="/shop" onClick={() => setIsOpen(false)} className="block px-3 py-2 text-base font-medium hover:text-yellow-500">Shop</Link>
            <Link to="/admin" onClick={() => setIsOpen(false)} className="block px-3 py-2 text-base font-medium hover:text-yellow-500">Admin</Link>
          </div>
        </div>
      )}
    </nav>
  );
};