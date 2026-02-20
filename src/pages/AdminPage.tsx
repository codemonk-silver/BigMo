import React, { useState } from 'react';
import { Edit, Trash, Plus } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import type { Product } from '../types';

export const AdminPage: React.FC = () => {
  const [products, setProducts] = useState<Product[]>(PRODUCTS);
  const [isEditing, setIsEditing] = useState<boolean>(false);
  const [currentProduct, setCurrentProduct] = useState<Partial<Product>>({});

  const handleDelete = (id: string): void => {
    if(window.confirm('Delete this product?')) {
      setProducts(products.filter((p: Product) => p.id !== id));
    }
  };

  const handleSave = (): void => {
    if (!currentProduct.name || !currentProduct.basePrice) return;

    if (currentProduct.id) {
      setProducts(products.map((p: Product) => 
        p.id === currentProduct.id ? { ...p, ...currentProduct } as Product : p
      ));
    } else {
      const newProduct: Product = {
        ...currentProduct as Product,
        id: Math.random().toString(36).substr(2, 9),
        rating: 5.0,
        textures: ['Straight', 'Body Wave'],
        lengths: ['12"', '14"', '16"', '18"', '20"']
      };
      setProducts([...products, newProduct]);
    }
    setIsEditing(false);
    setCurrentProduct({});
  };

  const openNew = (): void => {
    setCurrentProduct({});
    setIsEditing(true);
  };

  const openEdit = (product: Product): void => {
    setCurrentProduct({ ...product });
    setIsEditing(true);
  };

  return (
    <div className="bg-black min-h-screen text-white py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-12">
          <div>
            <h2 className="text-3xl font-serif">Seller Dashboard</h2>
            <p className="text-gray-400 text-sm mt-1">Manage your inventory</p>
          </div>
          <button 
            onClick={openNew}
            className="bg-yellow-600 text-black px-6 py-3 font-bold uppercase text-sm tracking-widest hover:bg-white transition-colors flex items-center gap-2"
          >
            <Plus size={18} /> Add Product
          </button>
        </div>

        {/* Edit/Add Modal */}
        {isEditing && (
          <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4">
            <div className="bg-gray-900 border border-gray-700 p-8 w-full max-w-lg max-h-[90vh] overflow-y-auto">
              <h3 className="text-xl font-serif mb-6">
                {currentProduct.id ? 'Edit Product' : 'New Product'}
              </h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2">Product Name</label>
                  <input 
                    placeholder="e.g. Brazilian Straight"
                    value={currentProduct.name || ''} 
                    onChange={e => setCurrentProduct({...currentProduct, name: e.target.value})}
                    className="w-full bg-black border border-gray-700 p-3 text-white focus:border-yellow-500 outline-none"
                  />
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2">Base Price ($)</label>
                    <input 
                      placeholder="0.00"
                      type="number"
                      value={currentProduct.basePrice || ''} 
                      onChange={e => setCurrentProduct({...currentProduct, basePrice: Number(e.target.value)})}
                      className="w-full bg-black border border-gray-700 p-3 text-white focus:border-yellow-500 outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2">Category</label>
                    <select
                      value={currentProduct.category || 'Brazilian'}
                      onChange={e => setCurrentProduct({...currentProduct, category: e.target.value as any})}
                      className="w-full bg-black border border-gray-700 p-3 text-white focus:border-yellow-500 outline-none"
                    >
                      <option value="Brazilian">Brazilian</option>
                      <option value="Peruvian">Peruvian</option>
                      <option value="Wig">Wig</option>
                      <option value="Bundle">Bundle</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2">Image URL</label>
                  <input 
                    placeholder="https://..."
                    value={currentProduct.image || ''} 
                    onChange={e => setCurrentProduct({...currentProduct, image: e.target.value})}
                    className="w-full bg-black border border-gray-700 p-3 text-white focus:border-yellow-500 outline-none"
                  />
                </div>

                <div className="flex gap-4 pt-4">
                  <button 
                    onClick={handleSave} 
                    className="flex-1 bg-yellow-600 text-black py-3 font-bold uppercase tracking-widest hover:bg-white transition-colors"
                  >
                    Save Product
                  </button>
                  <button 
                    onClick={() => setIsEditing(false)} 
                    className="flex-1 border border-gray-700 py-3 hover:bg-gray-800 transition-colors"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Product List */}
        <div className="bg-gray-900 border border-gray-800 overflow-hidden rounded-sm">
          <table className="w-full text-left">
            <thead className="bg-black text-gray-400 text-xs uppercase tracking-widest">
              <tr>
                <th className="p-4">Product</th>
                <th className="p-4">Category</th>
                <th className="p-4">Price</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-800">
              {products.map((product: Product) => (
                <tr key={product.id} className="hover:bg-gray-800/50 transition-colors">
                  <td className="p-4">
                    <div className="flex items-center gap-4">
                      <img src={product.image} alt="" className="w-12 h-12 object-cover rounded-sm" />
                      <div>
                        <div className="font-serif text-white">{product.name}</div>
                        <div className="text-xs text-gray-500">ID: {product.id}</div>
                      </div>
                    </div>
                  </td>
                  <td className="p-4">
                    <span className="text-xs uppercase tracking-wider bg-gray-800 px-2 py-1 rounded">
                      {product.category}
                    </span>
                  </td>
                  <td className="p-4 font-mono">${product.basePrice}</td>
                  <td className="p-4 text-right">
                    <button 
                      onClick={() => openEdit(product)}
                      className="text-blue-400 hover:text-blue-300 mr-4 p-2 hover:bg-blue-400/10 rounded transition-colors"
                      title="Edit"
                    >
                      <Edit size={18} />
                    </button>
                    <button 
                      onClick={() => handleDelete(product.id)}
                      className="text-red-400 hover:text-red-300 p-2 hover:bg-red-400/10 rounded transition-colors"
                      title="Delete"
                    >
                      <Trash size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          
          {products.length === 0 && (
            <div className="p-12 text-center text-gray-500">
              No products found. Add your first product to get started.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};