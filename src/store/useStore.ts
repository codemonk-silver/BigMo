import { create } from 'zustand';
import type { StoreState, CartItem } from '../types';

export const useStore = create<StoreState>((set, get) => ({
  cart: [],
  
  addToCart: (item: CartItem): void => {
    const existing = get().cart.find(
      (i: CartItem) => 
        i.product.id === item.product.id && 
        i.selectedLength === item.selectedLength && 
        i.selectedTexture === item.selectedTexture
    );
    
    if (existing) {
      existing.quantity += item.quantity;
      set({ cart: [...get().cart] });
    } else {
      set({ cart: [...get().cart, item] });
    }
  },
  
  removeFromCart: (id: string, length: string, texture: string): void => {
    set({ 
      cart: get().cart.filter(
        (i: CartItem) => !(i.product.id === id && i.selectedLength === length && i.selectedTexture === texture)
      ) 
    });
  },
  
  updateQuantity: (id: string, length: string, texture: string, delta: number): void => {
    const item = get().cart.find(
      (i: CartItem) => i.product.id === id && i.selectedLength === length && i.selectedTexture === texture
    );
    
    if (item) {
      item.quantity = Math.max(1, item.quantity + delta);
      set({ cart: [...get().cart] });
    }
  },
  
  clearCart: (): void => set({ cart: [] }),
  
  totalItems: (): number => get().cart.reduce((acc: number, item: CartItem) => acc + item.quantity, 0),
  
  totalPrice: (): number => get().cart.reduce((acc: number, item: CartItem) => acc + (item.price * item.quantity), 0),
}));