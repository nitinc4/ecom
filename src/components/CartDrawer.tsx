import React from 'react';
import { X, Plus, Minus, ExternalLink } from 'lucide-react';
import { useCart } from '../contexts/CartContext';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

const CartDrawer: React.FC<CartDrawerProps> = ({ isOpen, onClose }) => {
  const { state } = useCart();

  const formatPrice = (amount: string, currencyCode: string) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: currencyCode,
    }).format(parseFloat(amount));
  };

  return (
    <>
      {/* Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-50 transition-opacity"
          onClick={onClose}
        />
      )}

      {/* Drawer */}
      <div
        className={`fixed right-0 top-0 h-full w-96 max-w-full bg-white shadow-2xl z-50 transform transition-transform duration-300 ease-in-out ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex justify-between items-center p-6 border-b border-gray-200">
            <h2 className="text-xl font-semibold text-gray-900">Shopping Cart</h2>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <X size={20} />
            </button>
          </div>

          {/* Cart Items */}
          <div className="flex-1 overflow-y-auto">
            {state.items.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full text-gray-500">
                <div className="text-center">
                  <p className="text-lg mb-2">Your cart is empty</p>
                  <p className="text-sm">Add some items to get started</p>
                </div>
              </div>
            ) : (
              <div className="p-6 space-y-6">
                {state.items.map((item) => {
                  const image = item.merchandise.product.images.edges[0]?.node;
                  return (
                    <div key={item.id} className="flex space-x-4">
                      <div className="w-20 h-20 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
                        {image && (
                          <img
                            src={image.url}
                            alt={image.altText || item.merchandise.product.title}
                            className="w-full h-full object-cover"
                          />
                        )}
                      </div>
                      <div className="flex-1">
                        <h3 className="font-medium text-gray-900">
                          {item.merchandise.product.title}
                        </h3>
                        <p className="text-sm text-gray-600 mt-1">
                          {item.merchandise.title}
                        </p>
                        <div className="flex items-center justify-between mt-3">
                          <div className="flex items-center space-x-2">
                            
                            <span className="w-8 text-center">{item.quantity}</span>
                            
                          </div>
                          <p className="font-semibold text-gray-900">
                            {formatPrice(item.merchandise.price.amount, item.merchandise.price.currencyCode)}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Footer */}
          {state.items.length > 0 && (
            <div className="border-t border-gray-200 p-6 space-y-4">
              <div className="flex justify-between items-center text-lg font-semibold">
                <span>Total</span>
                <span>{formatPrice(state.totalAmount.amount, state.totalAmount.currencyCode)}</span>
              </div>
              <button
                onClick={() => {
                  if (state.checkoutUrl) {
                    window.open(state.checkoutUrl, '_blank');
                  }
                }}
                className="w-full bg-gradient-to-r from-athletic-600 to-athletic-700 text-white py-3 px-4 rounded-lg font-semibold hover:from-athletic-700 hover:to-athletic-800 transition-all transform hover:scale-105 flex items-center justify-center space-x-2 shadow-lg"
              >
                <span>Checkout</span>
                <ExternalLink size={16} />
              </button>
              <button
                onClick={onClose}
                className="w-full bg-gray-100 text-gray-900 py-3 px-4 rounded-lg font-semibold hover:bg-gray-200 transition-colors"
              >
                Continue Shopping
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default CartDrawer;