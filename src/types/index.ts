export type Category = 'Brazilian' | 'Peruvian' | 'Wig' | 'Bundle';

export interface Product {
  id: string;
  name: string;
  category: Category;
  basePrice: number;
  image: string;
  rating: number;
  textures: string[];
  lengths: string[];
}

export interface CartItem {
  product: Product;
  selectedLength: string;
  selectedTexture: string;
  quantity: number;
  price: number;
}

export interface StoreState {
  cart: CartItem[];
  addToCart: (item: CartItem) => void;
  removeFromCart: (id: string, length: string, texture: string) => void;
  updateQuantity: (id: string, length: string, texture: string, delta: number) => void;
  clearCart: () => void;
  totalItems: () => number;
  totalPrice: () => number;
}