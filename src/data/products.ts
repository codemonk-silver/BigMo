import type { Product } from '../types';

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Brazilian Straight',
    category: 'Brazilian',
    basePrice: 60,
    image: 'https://images.unsplash.com/photo-1590156546946-ce55a12a6a5d?auto=format&fit=crop&q=80&w=800',
    rating: 4.8,
    textures: ['Straight', 'Body Wave', 'Deep Wave'],
    lengths: ['12"', '14"', '16"', '18"', '20"', '22"', '24"']
  },
  {
    id: '2',
    name: 'Peruvian Curly',
    category: 'Peruvian',
    basePrice: 75,
    image: 'https://images.unsplash.com/photo-1620126579979-8b3b064e8614?auto=format&fit=crop&q=80&w=800',
    rating: 4.9,
    textures: ['Kinky Curly', 'Jerry Curl'],
    lengths: ['10"', '12"', '14"', '16"', '18"']
  },
  {
    id: '3',
    name: 'HD Lace Frontal Wig',
    category: 'Wig',
    basePrice: 250,
    image: 'https://images.unsplash.com/photo-1580618672591-eb180b1a973f?auto=format&fit=crop&q=80&w=800',
    rating: 5.0,
    textures: ['Straight', 'Bob Cut', 'Layered'],
    lengths: ['14"', '16"', '18"', '20"']
  },
  {
    id: '4',
    name: 'Malaysian Body Wave',
    category: 'Bundle',
    basePrice: 55,
    image: 'https://images.unsplash.com/photo-1560869713-7d0a29430803?auto=format&fit=crop&q=80&w=800',
    rating: 4.7,
    textures: ['Body Wave', 'Loose Wave'],
    lengths: ['12"', '14"', '16"', '18"', '20"']
  },
  {
    id: '5',
    name: 'Raw Indian Hair',
    category: 'Bundle',
    basePrice: 90,
    image: 'https://images.unsplash.com/photo-1522337660859-02fbefca4702?auto=format&fit=crop&q=80&w=800',
    rating: 4.9,
    textures: ['Natural Straight', 'Natural Wavy'],
    lengths: ['16"', '18"', '20"', '22"', '24"', '26"']
  },
  {
    id: '6',
    name: 'Blonde 613 Bundles',
    category: 'Brazilian',
    basePrice: 85,
    image: 'https://images.unsplash.com/photo-1605980776566-0486c3ac7613?auto=format&fit=crop&q=80&w=800',
    rating: 4.6,
    textures: ['Straight', 'Body Wave'],
    lengths: ['12"', '14"', '16"', '18"', '20"']
  },
];