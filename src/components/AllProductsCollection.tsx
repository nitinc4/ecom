import React, { useState, useEffect } from 'react';
import { getCollectionProducts } from '../lib/shopify';
import ProductCard from './ProductCard';
import { Loader2 } from 'lucide-react';

const AllProductsCollection: React.FC = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchAllCollection = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await getCollectionProducts('all', 50);
        if (data.collection) {
          setProducts(data.collection.products.edges.map((edge: any) => edge.node));
        } else {
          throw new Error('Collection "all" not found');
        }
      } catch (err) {
        console.error('Error fetching "all" collection:', err);
        setError('Collection "all" not found. Please create a collection named "all" in your Shopify admin to display all products here.');
      } finally {
        setLoading(false);
      }
    };

    fetchAllCollection();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center py-20">
        <Loader2 className="animate-spin h-8 w-8 text-athletic-600" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-20">
        <div className="bg-white rounded-2xl shadow-sm p-12 max-w-2xl mx-auto">
          <div className="w-16 h-16 bg-athletic-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-athletic-600 text-2xl">📦</span>
          </div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">Collection "all" Not Found</h3>
          <p className="text-gray-600 mb-6">
            To display all your products here, create a collection named "all" in your Shopify admin and add all your products to it.
          </p>
          <div className="bg-gray-50 rounded-lg p-4 text-left">
            <h4 className="font-semibold text-gray-900 mb-2">How to create the "all" collection:</h4>
            <ol className="text-sm text-gray-600 space-y-1 list-decimal list-inside">
              <li>Go to your Shopify Admin → Products → Collections</li>
              <li>Click "Create collection"</li>
              <li>Set the title as "all" (lowercase)</li>
              <li>Set collection type to "Automated"</li>
              <li>Add condition: "Product price is greater than $0"</li>
              <li>Save the collection</li>
            </ol>
          </div>
          <a
            href={`https://${import.meta.env.VITE_SHOPIFY_DOMAIN}/admin/collections`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center px-6 py-3 bg-athletic-600 text-white rounded-lg hover:bg-athletic-700 transition-colors mt-6"
          >
            Open Shopify Collections
          </a>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-athletic-900 mb-4">All Sports Equipment</h1>
        <p className="text-gray-600 max-w-2xl mx-auto text-lg">
          Discover our complete range of premium sports gear and athletic equipment designed for peak performance.
        </p>
        <p className="text-sm text-gray-500 mt-2">
          {products.length} products available
        </p>
      </div>

      {products.length === 0 ? (
        <div className="text-center py-20">
          <div className="bg-white rounded-2xl shadow-sm p-12 max-w-md mx-auto">
            <div className="w-16 h-16 bg-athletic-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-athletic-600 text-2xl">🏃‍♂️</span>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No Products in Collection</h3>
            <p className="text-gray-600 mb-4">
              The "all" collection exists but has no products. Add products to this collection in your Shopify admin.
            </p>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {products.map((product: any) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </>
  );
};

export default AllProductsCollection;