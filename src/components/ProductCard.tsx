import React, { useState } from 'react';
import { Heart, ShoppingCart } from 'lucide-react';
import { useCart } from '../contexts/CartContext';

interface Product {
  id: string;
  title: string;
  handle: string;
  description: string;
  images: {
    edges: Array<{
      node: {
        id: string;
        url: string;
        altText: string;
      };
    }>;
  };
  priceRange: {
    minVariantPrice: {
      amount: string;
      currencyCode: string;
    };
  };
  variants: {
    edges: Array<{
      node: {
        id: string;
        availableForSale: boolean;
      };
    }>;
  };
}

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const [isLiked, setIsLiked] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const { addToCart } = useCart();

  const formatPrice = (amount: string, currencyCode: string) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: currencyCode,
    }).format(parseFloat(amount));
  };

  const handleAddToCart = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    const firstAvailableVariant = product.variants.edges.find(
      edge => edge.node.availableForSale
    );
    
    if (firstAvailableVariant) {
      await addToCart(firstAvailableVariant.node.id);
    }
  };

  const primaryImage = product.images.edges[0]?.node;
  const secondaryImage = product.images.edges[1]?.node;

  return (
    <div
      className="group relative bg-white rounded-xl shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden border border-gray-100"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Image Container */}
      <div className="aspect-square overflow-hidden bg-gray-100 relative">
        {primaryImage && (
          <>
            <img
              src={primaryImage.url}
              alt={primaryImage.altText || product.title}
              className={`w-full h-full object-cover transition-opacity duration-300 ${
                isHovered && secondaryImage ? 'opacity-0' : 'opacity-100'
              }`}
            />
            {secondaryImage && (
              <img
                src={secondaryImage.url}
                alt={secondaryImage.altText || product.title}
                className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-300 ${
                  isHovered ? 'opacity-100' : 'opacity-0'
                }`}
              />
            )}
          </>
        )}
        
        {/* Overlay Actions */}
        <div className={`absolute inset-0 bg-black bg-opacity-20 flex items-center justify-center transition-opacity duration-300 ${
          isHovered ? 'opacity-100' : 'opacity-0'
        }`}>
          <button
            onClick={handleAddToCart}
            className="bg-gradient-to-r from-athletic-600 to-athletic-700 text-white px-6 py-3 rounded-lg font-semibold hover:from-athletic-700 hover:to-athletic-800 transition-all transform hover:scale-105 flex items-center space-x-2 shadow-lg"
          >
            <ShoppingCart size={18} />
            <span>Add to Gear</span>
          </button>
        </div>

        {/* Like Button */}
        <button
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            setIsLiked(!isLiked);
          }}
          className={`absolute top-3 right-3 p-2 rounded-full transition-all duration-200 ${
            isLiked 
              ? 'bg-energy-500 text-white shadow-lg' 
              : 'bg-white text-gray-600 hover:bg-gray-50'
          }`}
        >
          <Heart size={16} className={isLiked ? 'fill-current' : ''} />
        </button>
      </div>

      {/* Product Info */}
      <div className="p-4">
        <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2">
          {product.title}
        </h3>
        <p className="text-sm text-gray-600 mb-3 line-clamp-2">
          {product.description}
        </p>
        <div className="flex items-center justify-between">
          <p className="text-lg font-bold text-gray-900">
            {formatPrice(
              product.priceRange.minVariantPrice.amount,
              product.priceRange.minVariantPrice.currencyCode
            )}
          </p>
          <div className="text-xs text-gray-500">
            {product.variants.edges.some(edge => edge.node.availableForSale) 
              ? 'In Stock' 
              : 'Out of Stock'
            }
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;