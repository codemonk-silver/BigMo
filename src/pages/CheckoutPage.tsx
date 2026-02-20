import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle } from 'lucide-react';
import { useStore } from '../store/useStore';

export const CheckoutPage: React.FC = () => {
  const [isSuccess, setIsSuccess] = useState<boolean>(false);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    address: '',
    phone: '',
    email: '',
    delivery: 'standard'
  });
  
  const clearCart = useStore((state) => state.clearCart);
  const navigate = useNavigate();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>): void => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent): void => {
    e.preventDefault();
    setIsSuccess(true);
    clearCart();
  };

  if (isSuccess) {
    return (
      <div className="bg-black min-h-screen text-white flex flex-col items-center justify-center px-4 text-center">
        <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mb-6">
          <CheckCircle size={40} className="text-green-500" />
        </div>
        <h2 className="text-3xl font-serif mb-4">Order Placed Successfully!</h2>
        <p className="text-gray-400 mb-8 max-w-md">
          Thank you for your purchase. This is a demo site, so no real transaction occurred. 
          Your cart has been cleared.
        </p>
        <button 
          onClick={() => navigate('/')}
          className="bg-yellow-600 text-black px-8 py-3 font-bold uppercase tracking-widest hover:bg-white transition-colors"
        >
          Return Home
        </button>
      </div>
    );
  }

  return (
    <div className="bg-black min-h-screen text-white py-12 px-4">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-3xl font-serif mb-8 text-center">Checkout</h2>
        
        <form onSubmit={handleSubmit} className="space-y-6 bg-gray-900 p-8 border border-gray-800">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2">First Name *</label>
              <input 
                required 
                name="firstName"
                type="text" 
                value={formData.firstName}
                onChange={handleChange}
                className="w-full bg-black border border-gray-700 p-3 focus:border-yellow-500 outline-none transition-colors" 
              />
            </div>
            <div>
              <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2">Last Name *</label>
              <input 
                required 
                name="lastName"
                type="text" 
                value={formData.lastName}
                onChange={handleChange}
                className="w-full bg-black border border-gray-700 p-3 focus:border-yellow-500 outline-none transition-colors" 
              />
            </div>
          </div>

          <div>
            <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2">Address *</label>
            <input 
              required 
              name="address"
              type="text" 
              value={formData.address}
              onChange={handleChange}
              className="w-full bg-black border border-gray-700 p-3 focus:border-yellow-500 outline-none transition-colors" 
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2">Phone *</label>
              <input 
                required 
                name="phone"
                type="tel" 
                value={formData.phone}
                onChange={handleChange}
                className="w-full bg-black border border-gray-700 p-3 focus:border-yellow-500 outline-none transition-colors" 
              />
            </div>
            <div>
              <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2">Email *</label>
              <input 
                required 
                name="email"
                type="email" 
                value={formData.email}
                onChange={handleChange}
                className="w-full bg-black border border-gray-700 p-3 focus:border-yellow-500 outline-none transition-colors" 
              />
            </div>
          </div>

          <div>
            <label className="block text-xs uppercase tracking-widest text-gray-500 mb-4">Delivery Method</label>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <label className={`flex items-center p-4 border cursor-pointer transition-colors ${
                formData.delivery === 'standard' ? 'border-yellow-500 bg-yellow-500/10' : 'border-gray-700 hover:border-yellow-500'
              }`}>
                <input 
                  type="radio" 
                  name="delivery" 
                  value="standard"
                  checked={formData.delivery === 'standard'}
                  onChange={handleChange}
                  className="mr-3 accent-yellow-500" 
                />
                <div>
                  <div className="font-bold">Standard Shipping</div>
                  <div className="text-sm text-gray-400">$10.00 (5-7 days)</div>
                </div>
              </label>
              <label className={`flex items-center p-4 border cursor-pointer transition-colors ${
                formData.delivery === 'express' ? 'border-yellow-500 bg-yellow-500/10' : 'border-gray-700 hover:border-yellow-500'
              }`}>
                <input 
                  type="radio" 
                  name="delivery" 
                  value="express"
                  checked={formData.delivery === 'express'}
                  onChange={handleChange}
                  className="mr-3 accent-yellow-500" 
                />
                <div>
                  <div className="font-bold">Express Shipping</div>
                  <div className="text-sm text-gray-400">$25.00 (2-3 days)</div>
                </div>
              </label>
            </div>
          </div>

          <button 
            type="submit" 
            className="w-full bg-yellow-600 text-black font-bold uppercase tracking-widest py-4 hover:bg-white transition-colors mt-8"
          >
            Place Order (Demo)
          </button>
        </form>
      </div>
    </div>
  );
};