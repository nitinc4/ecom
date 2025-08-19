import React from 'react';
import { useState } from 'react';
import { CartProvider } from './contexts/CartContext';
import Header from './components/Header';
import Hero from './components/Hero';
import Features from './components/Features';
import ProductGrid from './components/ProductGrid';
import CollectionsPage from './components/CollectionsPage';
import AllProductsCollection from './components/AllProductsCollection';
import Newsletter from './components/Newsletter';
import Footer from './components/Footer';

function App() {
  const [currentPage, setCurrentPage] = useState<'home' | 'collections' | 'products'>('home');

  return (
    <CartProvider>
      <div className="min-h-screen">
        <Header currentPage={currentPage} setCurrentPage={setCurrentPage} />
        {currentPage === 'home' ? (
          <main>
            <Hero onNavigateToProducts={() => setCurrentPage('products')} />
            <Features />
            <ProductGrid />
            <Newsletter />
          </main>
        ) : currentPage === 'collections' ? (
          <main>
            <CollectionsPage />
          </main>
        ) : (
          <main>
            <div className="min-h-screen bg-gray-50">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <AllProductsCollection />
              </div>
            </div>
          </main>
        )}
        <Footer />
      </div>
    </CartProvider>
  );
}

export default App;