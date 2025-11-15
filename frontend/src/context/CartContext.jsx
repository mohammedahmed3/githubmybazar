// context/CartContext.js
import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { supabase } from '../services/supabase-client';
import { useAuth } from './AuthContext';

const CartContext = createContext();

// Cart actions
const CART_ACTIONS = {
  SET_CART: 'SET_CART',
  ADD_ITEM: 'ADD_ITEM',
  REMOVE_ITEM: 'REMOVE_ITEM',
  UPDATE_QUANTITY: 'UPDATE_QUANTITY',
  CLEAR_CART: 'CLEAR_CART',
  SET_LOADING: 'SET_LOADING',
  SET_ERROR: 'SET_ERROR'
};

// Cart reducer
const cartReducer = (state, action) => {
  switch (action.type) {
    case CART_ACTIONS.SET_CART:
      return {
        ...state,
        items: action.payload.items || [],
        cartId: action.payload.cartId,
        isLoading: false,
        error: null
      };
    
    case CART_ACTIONS.ADD_ITEM:
      const existingItemIndex = state.items.findIndex(
        item => item.product_id === action.payload.product_id
      );
      
      if (existingItemIndex >= 0) {
        // Update quantity if item exists
        const updatedItems = state.items.map((item, index) =>
          index === existingItemIndex
            ? { 
                ...item, 
                quantity: item.quantity + action.payload.quantity 
              }
            : item
        );
        return { ...state, items: updatedItems, error: null };
      } else {
        // Add new item with product data and unit_price
        return { 
          ...state, 
          items: [...state.items, {
            product_id: action.payload.product_id,
            quantity: action.payload.quantity,
            product: action.payload.product,
            unit_price: action.payload.unit_price // Store price snapshot
          }],
          error: null
        };
      }
    
    case CART_ACTIONS.REMOVE_ITEM:
      return {
        ...state,
        items: state.items.filter(item => item.product_id !== action.payload.product_id),
        error: null
      };
    
    case CART_ACTIONS.UPDATE_QUANTITY:
      return {
        ...state,
        items: state.items.map(item =>
          item.product_id === action.payload.product_id
            ? { ...item, quantity: action.payload.quantity }
            : item
        ),
        error: null
      };
    
    case CART_ACTIONS.CLEAR_CART:
      return { 
        ...state, 
        items: [], 
        cartId: null, 
        error: null 
      };
    
    case CART_ACTIONS.SET_LOADING:
      return { ...state, isLoading: action.payload };
    
    case CART_ACTIONS.SET_ERROR:
      return { ...state, error: action.payload, isLoading: false };
    
    default:
      return state;
  }
};

const initialState = {
  items: [],
  cartId: null,
  isLoading: false,
  error: null
};

export const CartProvider = ({ children }) => {
  const [state, dispatch] = useReducer(cartReducer, initialState);
  const { user } = useAuth();

  const fetchCart = async () => {
    if (!user) return;
    
    dispatch({ type: CART_ACTIONS.SET_LOADING, payload: true });
    
    try {
      // Use image_url instead of images/thumbnail
      let { data: cart, error } = await supabase
        .from('carts')
        .select(`
          id, 
          cart_items!fk_cart_items_carts(
            product_id, 
            quantity,
            products!fk_cart_items_products(
                id,
                name,
                description,
                price,
                currency,
                sku,
                image_url,
                category_id,
                created_at,
                updated_at
              )
          )
        `)
        .eq('customer_id', user.id)
        .single();
  
      if (error && error.code === 'PGRST116') {
        // Create cart if it doesn't exist
        const { data: newCart, error: createError } = await supabase
          .from('carts')
          .insert([{ customer_id: user.id }])
          .select()
          .single();
  
        if (createError) throw createError;
        cart = newCart;
      } else if (error) {
        throw error;
      }
  
      // Transform the data
      const cartItems = cart?.cart_items?.map(item => ({
        product_id: item.product_id,
        quantity: item.quantity,
        product: item.products,
        unit_price: item.products?.price || 0
      })) || [];
  
      console.log('Fetched cart items:', cartItems);
  
      dispatch({
        type: CART_ACTIONS.SET_CART,
        payload: { 
          items: cartItems, 
          cartId: cart?.id 
        }
      });
  
    } catch (error) {
      console.error('Error fetching cart:', error);
    } finally {
      dispatch({ type: CART_ACTIONS.SET_LOADING, payload: false });
    }
  };

  // Sync cart to Supabase
  const syncCartToSupabase = async (items) => {
    if (!user || !state.cartId) {
      console.log('Cannot sync: missing user or cartId', { user: !!user, cartId: state.cartId });
      return;
    }
  
    try {
      console.log('Syncing cart to database:', items);
  
      // Clear existing cart items
      const { error: deleteError } = await supabase
        .from('cart_items')
        .delete()
        .eq('cart_id', state.cartId);
  
      if (deleteError) {
        console.error('Error clearing cart items:', deleteError);
        throw deleteError;
      }
  
      // Add current items
      if (items.length > 0) {
        const cartItems = items.map(item => ({
          cart_id: state.cartId,
          product_id: item.product_id,
          quantity: item.quantity
        }));
  
        const { error: insertError } = await supabase
          .from('cart_items')
          .insert(cartItems);
  
        if (insertError) {
          console.error('Error inserting cart items:', insertError);
          throw insertError;
        }
      }
  
      // Update cart timestamp
      await supabase
        .from('carts')
        .update({ updated_at: new Date().toISOString() })
        .eq('id', state.cartId);
  
      console.log('Cart synced successfully to database');
  
    } catch (error) {
      console.error('Error syncing cart to Supabase:', error);
      dispatch({ 
        type: CART_ACTIONS.SET_ERROR, 
        payload: 'Failed to sync cart to database' 
      });
    }
  };

  // Fetch product data by ID
  const fetchProductData = async (productId) => {
    try {
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .eq('id', productId)
        .single();

      if (error) throw error;
      return data;
    } catch (error) {
      console.error('Error fetching product:', error);
      throw error;
    }
  };

  // Cart actions
  const addToCart = async (productId, quantity = 1, productData = null) => {
    if (!user) {
      dispatch({ 
        type: CART_ACTIONS.SET_ERROR, 
        payload: 'Please login to add items to cart' 
      });
      return false;
    }

    try {
      let product = productData;
      
      // Fetch product data if not provided
      if (!product) {
        product = await fetchProductData(productId);
      }

      if (!product) {
        dispatch({ 
          type: CART_ACTIONS.SET_ERROR, 
          payload: 'Product not found' 
        });
        return false;
      }

      // Check inventory if available
      const { data: inventory } = await supabase
        .from('inventory')
        .select('quantity')
        .eq('product_id', productId)
        .single();

      if (inventory && quantity > inventory.quantity) {
        dispatch({ 
          type: CART_ACTIONS.SET_ERROR, 
          payload: `Only ${inventory.quantity} items available in stock` 
        });
        return false;
      }

      dispatch({
        type: CART_ACTIONS.ADD_ITEM,
        payload: { 
          product_id: productId, 
          quantity,
          product,
          unit_price: product.price // Critical: store price snapshot
        }
      });

      return true;
    } catch (error) {
      console.error('Error adding to cart:', error);
      dispatch({ 
        type: CART_ACTIONS.SET_ERROR, 
        payload: 'Failed to add item to cart' 
      });
      return false;
    }
  };

  const removeFromCart = async (productId) => {
    dispatch({
      type: CART_ACTIONS.REMOVE_ITEM,
      payload: { product_id: productId }
    });
  };

  const updateQuantity = async (productId, quantity) => {
    if (quantity < 1) {
      removeFromCart(productId);
      return;
    }

    try {
      // Check inventory if available
      const { data: inventory } = await supabase
        .from('inventory')
        .select('quantity')
        .eq('product_id', productId)
        .single();

      if (inventory && quantity > inventory.quantity) {
        dispatch({ 
          type: CART_ACTIONS.SET_ERROR, 
          payload: `Only ${inventory.quantity} items available in stock` 
        });
        return;
      }

      dispatch({
        type: CART_ACTIONS.UPDATE_QUANTITY,
        payload: { product_id: productId, quantity }
      });
    } catch (error) {
      console.error('Error updating quantity:', error);
      dispatch({ 
        type: CART_ACTIONS.SET_ERROR, 
        payload: 'Failed to update quantity' 
      });
    }
  };

  const clearCart = async () => {
    dispatch({ type: CART_ACTIONS.CLEAR_CART });
  };

  const clearError = () => {
    dispatch({ type: CART_ACTIONS.SET_ERROR, payload: null });
  };

  // Calculate cart totals
  const getCartTotal = () => {
    return state.items.reduce((total, item) => {
      // Use unit_price (price snapshot) for consistent pricing
      const price = item.unit_price || (item.product?.price || 0);
      return total + (item.quantity * price);
    }, 0);
  };

  const getCartItemsCount = () => {
    return state.items.reduce((total, item) => total + item.quantity, 0);
  };

  // Check if product is in cart
  const isInCart = (productId) => {
    return state.items.some(item => item.product_id === productId);
  };

  // Get item quantity in cart
  const getItemQuantity = (productId) => {
    const item = state.items.find(item => item.product_id === productId);
    return item ? item.quantity : 0;
  };

  // Effects
  useEffect(() => {
    if (user) {
      fetchCart();
    } else {
      dispatch({ type: CART_ACTIONS.CLEAR_CART });
    }
  }, [user]);

  // Sync to Supabase when items change (with debounce)
  useEffect(() => {
    if (state.items.length > 0 && state.cartId) {
      const timeoutId = setTimeout(() => {
        syncCartToSupabase(state.items);
      }, 500); // Debounce to avoid too many syncs

      return () => clearTimeout(timeoutId);
    }
  }, [state.items, state.cartId]);

  const value = {
    // State
    items: state.items,
    cartId: state.cartId,
    isLoading: state.isLoading,
    error: state.error,
    
    // Actions
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    clearError,
    refreshCart: fetchCart,
    
    // Computed values
    total: getCartTotal(),
    itemsCount: getCartItemsCount(),
    
    // Utilities
    isInCart,
    getItemQuantity
  };

  return (
    <CartContext.Provider value={value}>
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