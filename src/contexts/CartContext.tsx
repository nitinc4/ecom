import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { createCart, addToCart as addToCartAPI } from '../lib/shopify';

interface CartItem {
  id: string;
  quantity: number;
  merchandise: {
    id: string;
    title: string;
    price: {
      amount: string;
      currencyCode: string;
    };
    product: {
      title: string;
      handle: string;
      images: {
        edges: Array<{
          node: {
            url: string;
            altText: string;
          };
        }>;
      };
    };
  };
}

interface CartState {
  id: string | null;
  items: CartItem[];
  totalQuantity: number;
  totalAmount: {
    amount: string;
    currencyCode: string;
  };
  isLoading: boolean;
  checkoutUrl: string | null;
}

type CartAction =
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'SET_CART'; payload: any }
  | { type: 'ADD_ITEM_SUCCESS'; payload: any }
  | { type: 'CLEAR_CART' };

const initialState: CartState = {
  id: null,
  items: [],
  totalQuantity: 0,
  totalAmount: { amount: '0', currencyCode: 'INR' },
  isLoading: false,
  checkoutUrl: null,
};

const cartReducer = (state: CartState, action: CartAction): CartState => {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, isLoading: action.payload };
    case 'SET_CART':
      return {
        ...state,
        id: action.payload.id,
        items: action.payload.lines.edges.map((edge: any) => edge.node),
        totalQuantity: action.payload.totalQuantity,
        totalAmount: action.payload.cost.totalAmount,
        checkoutUrl: action.payload.checkoutUrl,
        isLoading: false,
      };
    case 'ADD_ITEM_SUCCESS':
      return {
        ...state,
        id: action.payload.id,
        items: action.payload.lines.edges.map((edge: any) => edge.node),
        totalQuantity: action.payload.totalQuantity,
        totalAmount: action.payload.cost.totalAmount,
        isLoading: false,
      };
    case 'CLEAR_CART':
      return initialState;
    default:
      return state;
  }
};

interface CartContextType {
  state: CartState;
  addToCart: (variantId: string, quantity?: number) => Promise<void>;
  initializeCart: () => Promise<void>;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(cartReducer, initialState);

  const initializeCart = async () => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true });
      const storedCartId = localStorage.getItem('shopify-cart-id');
      
      if (!storedCartId) {
        const response = await createCart();
        const cart = response.cartCreate.cart;
        localStorage.setItem('shopify-cart-id', cart.id);
        dispatch({ type: 'SET_CART', payload: cart });
      }
    } catch (error) {
      console.error('Failed to initialize cart:', error);
      dispatch({ type: 'SET_LOADING', payload: false });
    }
  };

  const addToCart = async (variantId: string, quantity: number = 1) => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true });
      
      let cartId = state.id;
      if (!cartId) {
        const response = await createCart();
        cartId = response.cartCreate.cart.id;
        localStorage.setItem('shopify-cart-id', cartId);
      }

      const response = await addToCartAPI(cartId, variantId, quantity);
      dispatch({ type: 'ADD_ITEM_SUCCESS', payload: response.cartLinesAdd.cart });
    } catch (error) {
      console.error('Failed to add to cart:', error);
      dispatch({ type: 'SET_LOADING', payload: false });
    }
  };

  useEffect(() => {
    initializeCart();
  }, []);

  return (
    <CartContext.Provider value={{ state, addToCart, initializeCart }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};