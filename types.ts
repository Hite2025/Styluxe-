
export interface Product {
  id: number;
  name: string;
  category: 'Men' | 'Women' | 'Kids';
  price: number;
  image: string;
  images: string[];
  sizes: number[];
  colors: string[];
  description: string;
  tagline: string;
}

export interface CartItem extends Product {
  quantity: number;
  selectedSize: number;
}
