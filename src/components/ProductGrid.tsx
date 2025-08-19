import React, { useState, useEffect } from 'react';
import { getProducts } from '../lib/shopify';
import ProductCard from './ProductCard';
import { Loader2 } from 'lucide-react';

const ProductGrid: React.FC = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await getProducts(12);
        setProducts(data.products.edges.map((edge: any) => edge.node));
      } catch (err) {
        console.error('Error fetching products:', err);
        setError('Failed to load products. Using demo data.');
        // Demo data for when Shopify isn't connected
        setProducts([
          {
            id: '1',
            title: 'Pro Running Shoes',
            handle: 'pro-running-shoes',
            description: 'Lightweight performance running shoes with advanced cushioning and breathable mesh upper.',
            images: {
              edges: [
                {
                  node: {
                    id: '1',
                    url: 'https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg?auto=compress&cs=tinysrgb&w=400',
                    altText: 'Pro Running Shoes'
                  }
                }
              ]
            },
            priceRange: {
              minVariantPrice: {
                amount: '159.99',
                currencyCode: 'USD'
              }
            },
            variants: {
              edges: [
                {
                  node: {
                    id: 'variant-1',
                    availableForSale: true
                  }
                }
              ]
            }
          },
          {
            id: '2',
            title: 'Athletic Performance Shorts',
            handle: 'athletic-performance-shorts',
            description: 'Moisture-wicking training shorts with 4-way stretch fabric and secure pockets.',
            images: {
              edges: [
                {
                  node: {
                    id: '2',
                    url: 'https://images.pexels.com/photos/7991579/pexels-photo-7991579.jpeg?auto=compress&cs=tinysrgb&w=400',
                    altText: 'Athletic Performance Shorts'
                  }
                }
              ]
            },
            priceRange: {
              minVariantPrice: {
                amount: '49.99',
                currencyCode: 'USD'
              }
            },
            variants: {
              edges: [
                {
                  node: {
                    id: 'variant-2',
                    availableForSale: true
                  }
                }
              ]
            }
          },
          {
            id: '3',
            title: 'Wireless Sports Earbuds',
            handle: 'wireless-sports-earbuds',
            description: 'Sweat-resistant wireless earbuds with secure fit and premium sound quality.',
            images: {
              edges: [
                {
                  node: {
                    id: '3',
                    url: 'https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg?auto=compress&cs=tinysrgb&w=400',
                    altText: 'Wireless Sports Earbuds'
                  }
                }
              ]
            },
            priceRange: {
              minVariantPrice: {
                amount: '129.99',
                currencyCode: 'USD'
              }
            },
            variants: {
              edges: [
                {
                  node: {
                    id: 'variant-3',
                    availableForSale: true
                  }
                }
              ]
            }
          },
          {
            id: '4',
            title: 'Advanced Fitness Tracker',
            handle: 'smart-fitness-tracker',
            description: 'Multi-sport GPS fitness tracker with heart rate monitoring and performance analytics.',
            images: {
              edges: [
                {
                  node: {
                    id: '4',
                    url: 'https://images.pexels.com/photos/393047/pexels-photo-393047.jpeg?auto=compress&cs=tinysrgb&w=400',
                    altText: 'Advanced Fitness Tracker'
                  }
                }
              ]
            },
            priceRange: {
              minVariantPrice: {
                amount: '249.99',
                currencyCode: 'USD'
              }
            },
            variants: {
              edges: [
                {
                  node: {
                    id: 'variant-4',
                    availableForSale: true
                  }
                }
              ]
            }
          },
          {
            id: '5',
            title: 'Performance Training Gloves',
            handle: 'performance-training-gloves',
            description: 'Durable weightlifting gloves with superior grip and wrist support.',
            images: {
              edges: [
                {
                  node: {
                    id: '5',
                    url: 'https://images.pexels.com/photos/4162449/pexels-photo-4162449.jpeg?auto=compress&cs=tinysrgb&w=400',
                    altText: 'Performance Training Gloves'
                  }
                }
              ]
            },
            priceRange: {
              minVariantPrice: {
                amount: '34.99',
                currencyCode: 'USD'
              }
            },
            variants: {
              edges: [
                {
                  node: {
                    id: 'variant-5',
                    availableForSale: true
                  }
                }
              ]
            }
          },
          {
            id: '6',
            title: 'Protein Shaker Bottle',
            handle: 'protein-shaker-bottle',
            description: 'BPA-free shaker bottle with mixing ball and measurement markings.',
            images: {
              edges: [
                {
                  node: {
                    id: '6',
                    url: 'https://images.pexels.com/photos/4162588/pexels-photo-4162588.jpeg?auto=compress&cs=tinysrgb&w=400',
                    altText: 'Protein Shaker Bottle'
                  }
                }
              ]
            },
            priceRange: {
              minVariantPrice: {
                amount: '19.99',
                currencyCode: 'USD'
              }
            },
            variants: {
              edges: [
                {
                  node: {
                    id: 'variant-6',
                    availableForSale: true
                  }
                }
              ]
            }
          }
        ]);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center py-20">
        <Loader2 className="animate-spin h-8 w-8 text-navy-900" />
      </div>
    );
  }

  return (
    <div className="py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {error && (
          <div className="mb-8 p-4 bg-amber-50 border border-amber-200 rounded-lg">
            <p className="text-amber-800 text-sm">
              {error} To connect your Shopify store, update the environment variables in your project.
            </p>
          </div>
        )}
        
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Performance Gear</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Discover our carefully curated selection of premium sports equipment designed for peak athletic performance.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {products.map((product: any) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProductGrid;