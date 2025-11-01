import { ShoppingCart, Heart } from 'lucide-react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { useState } from 'react';
import { formatPrice } from '../utils/currency';

export interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  image: string;
  isNew?: boolean;
}

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
}

export function ProductCard({ product, onAddToCart }: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [isFavorited, setIsFavorited] = useState(false);

  return (
    <div 
      className="group relative"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative aspect-[3/4] overflow-hidden rounded-lg bg-gray-100">
        <ImageWithFallback
          src={product.image}
          alt={product.name}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        {product.isNew && (
          <Badge className="absolute top-3 left-3 bg-black text-white">New</Badge>
        )}
        <button
          onClick={() => setIsFavorited(!isFavorited)}
          className="absolute top-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 backdrop-blur transition-all hover:bg-white"
        >
          <Heart className={`h-4 w-4 ${isFavorited ? 'fill-red-500 text-red-500' : 'text-gray-700'}`} />
        </button>
        {isHovered && (
          <div className="absolute inset-x-3 bottom-3 opacity-0 animate-in fade-in slide-in-from-bottom-2 duration-200 group-hover:opacity-100">
            <Button 
              className="w-full bg-white text-black hover:bg-gray-100"
              onClick={() => onAddToCart(product)}
            >
              <ShoppingCart className="mr-2 h-4 w-4" />
              Add to Cart
            </Button>
          </div>
        )}
      </div>
      <div className="mt-4 space-y-1">
        <p className="text-sm text-gray-500">{product.category}</p>
        <h3 className="text-base">{product.name}</h3>
        <p className="text-base">{formatPrice(product.price)}</p>
      </div>
    </div>
  );
}
