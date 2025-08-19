import React, { useState, useEffect } from 'react';
import { getCollections, getCollectionProducts } from '../lib/shopify';
import ProductCard from './ProductCard';
import { Loader2, ArrowLeft, Grid, List } from 'lucide-react';

const CollectionsPage: React.FC = () => {
  const [collections, setCollections] = useState([]);
  const [selectedCollection, setSelectedCollection] = useState<any>(null);
  const [collectionProducts, setCollectionProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [productsLoading, setProductsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  useEffect(() => {
    const fetchCollections = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await getCollections(20);
        setCollections(data.collections.edges.map((edge: any) => edge.node));
      } catch (err) {
        console.error('Error fetching collections:', err);
        setError('Failed to load sports collections. Please check your Shopify connection.');
      } finally {
        setLoading(false);
      }
    };

    fetchCollections();
  }, []);

  const handleCollectionClick = async (collection: any) => {
    try {
      setProductsLoading(true);
      setSelectedCollection(collection);
      const data = await getCollectionProducts(collection.handle, 20);
      setCollectionProducts(data.collection.products.edges.map((edge: any) => edge.node));
    } catch (err) {
      console.error('Error fetching collection products:', err);
      setError('Failed to load products for this collection.');
    } finally {
      setProductsLoading(false);
    }
  };

  const handleBackToCollections = () => {
    setSelectedCollection(null);
    setCollectionProducts([]);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="flex justify-center items-center py-20">
            <Loader2 className="animate-spin h-8 w-8 text-athletic-600" />
          </div>
        </div>
      </div>
    );
  }

  if (selectedCollection) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Collection Header */}
          <div className="mb-8">
            <button
              onClick={handleBackToCollections}
              className="flex items-center space-x-2 text-athletic-600 hover:text-athletic-700 mb-4 transition-colors"
            >
              <ArrowLeft size={20} />
              <span>Back to All Sports</span>
            </button>
            
            <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
              {selectedCollection.image && (
                <div className="h-48 bg-gradient-to-r from-athletic-100 to-energy-100 relative overflow-hidden">
                  <img
                    src={selectedCollection.image.url}
                    alt={selectedCollection.image.altText || selectedCollection.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-black bg-opacity-30"></div>
                  <div className="absolute bottom-6 left-6 text-white">
                    <h1 className="text-3xl font-bold mb-2">{selectedCollection.title}</h1>
                    {selectedCollection.description && (
                      <p className="text-lg opacity-90">{selectedCollection.description}</p>
                    )}
                  </div>
                </div>
              )}
              {!selectedCollection.image && (
                <div className="p-8 bg-gradient-to-r from-athletic-100 to-energy-100">
                  <h1 className="text-3xl font-bold text-athletic-900 mb-2">{selectedCollection.title}</h1>
                  {selectedCollection.description && (
                    <p className="text-lg text-athletic-700">{selectedCollection.description}</p>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* View Toggle */}
          <div className="flex justify-between items-center mb-6">
            <p className="text-gray-600">
              {collectionProducts.length} products in {selectedCollection.title}
            </p>
            <div className="flex items-center space-x-2">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 rounded-lg transition-colors ${
                  viewMode === 'grid' 
                    ? 'bg-athletic-600 text-white' 
                    : 'bg-white text-gray-600 hover:bg-gray-50'
                }`}
              >
                <Grid size={20} />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-2 rounded-lg transition-colors ${
                  viewMode === 'list' 
                    ? 'bg-athletic-600 text-white' 
                    : 'bg-white text-gray-600 hover:bg-gray-50'
                }`}
              >
                <List size={20} />
              </button>
            </div>
          </div>

          {/* Products Grid */}
          {productsLoading ? (
            <div className="flex justify-center items-center py-20">
              <Loader2 className="animate-spin h-8 w-8 text-athletic-600" />
            </div>
          ) : (
            <div className={`grid gap-6 ${
              viewMode === 'grid' 
                ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4' 
                : 'grid-cols-1'
            }`}>
              {collectionProducts.map((product: any) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}

          {collectionProducts.length === 0 && !productsLoading && (
            <div className="text-center py-20">
              <p className="text-gray-600 text-lg">No products found in this collection.</p>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {error && (
          <div className="mb-8 p-4 bg-amber-50 border border-amber-200 rounded-lg">
            <p className="text-amber-800 text-sm">{error}</p>
          </div>
        )}

        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-athletic-900 mb-4">All Sports Collections</h1>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            Explore our specialized sports collections, each curated for peak athletic performance and training excellence.
          </p>
        </div>

        {collections.length === 0 ? (
          <div className="text-center py-20">
            <div className="bg-white rounded-2xl shadow-sm p-12 max-w-md mx-auto">
              <div className="w-16 h-16 bg-athletic-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-athletic-600 text-2xl">🏃‍♂️</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">No Collections Found</h3>
              <p className="text-gray-600 mb-4">
                Create collections in your Shopify admin to organize your sports products by category.
              </p>
              <a
                href={`https://${import.meta.env.VITE_SHOPIFY_DOMAIN}/admin/collections`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-4 py-2 bg-athletic-600 text-white rounded-lg hover:bg-athletic-700 transition-colors"
              >
                Manage Collections
              </a>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {collections.map((collection: any) => (
              <div
                key={collection.id}
                onClick={() => handleCollectionClick(collection)}
                className="bg-white rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300 cursor-pointer group overflow-hidden transform hover:scale-105"
              >
                <div className="aspect-video bg-gradient-to-br from-athletic-100 to-energy-100 relative overflow-hidden">
                  {collection.image ? (
                    <img
                      src={collection.image.url}
                      alt={collection.image.altText || collection.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <span className="text-4xl text-athletic-600">🏃‍♂️</span>
                    </div>
                  )}
                  <div className="absolute inset-0 bg-black bg-opacity-20 group-hover:bg-opacity-30 transition-all"></div>
                  <div className="absolute bottom-4 left-4 text-white">
                    <h3 className="text-xl font-bold mb-1">{collection.title}</h3>
                    <p className="text-sm opacity-90">
                      {collection.products.edges.length} products
                    </p>
                  </div>
                </div>
                
                <div className="p-6">
                  {collection.description && (
                    <p className="text-gray-600 text-sm line-clamp-2 mb-4">
                      {collection.description}
                    </p>
                  )}
                  
                  {collection.products.edges.length > 0 && (
                    <div className="flex -space-x-2 mb-4">
                      {collection.products.edges.slice(0, 4).map((productEdge: any, index: number) => {
                        const product = productEdge.node;
                        const image = product.images.edges[0]?.node;
                        return (
                          <div
                            key={product.id}
                            className="w-8 h-8 rounded-full border-2 border-white overflow-hidden bg-gray-100"
                            style={{ zIndex: 4 - index }}
                          >
                            {image && (
                              <img
                                src={image.url}
                                alt={image.altText || product.title}
                                className="w-full h-full object-cover"
                              />
                            )}
                          </div>
                        );
                      })}
                      {collection.products.edges.length > 4 && (
                        <div className="w-8 h-8 rounded-full border-2 border-white bg-athletic-100 flex items-center justify-center text-xs font-semibold text-athletic-600">
                          +{collection.products.edges.length - 4}
                        </div>
                      )}
                    </div>
                  )}
                  
                  <button className="w-full bg-gradient-to-r from-athletic-600 to-athletic-700 text-white py-3 px-4 rounded-lg font-semibold hover:from-athletic-700 hover:to-athletic-800 transition-all transform group-hover:scale-105">
                    Explore Collection
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default CollectionsPage;