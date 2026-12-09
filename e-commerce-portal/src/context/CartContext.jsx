import React, { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';

const CartContext = createContext();

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used within a CartProvider");
  return context;
};

export const CartProvider = ({ children }) => {
  // 1. Cart State
  const [cartItems, setCartItems] = useState(() => {
    const saved = localStorage.getItem('shopmanager_cart');
    return saved ? JSON.parse(saved) : [];
  });

  // 2. Global Product State (Source of Truth)
  const [products, setProducts] = useState([]);
  const [loadingProducts, setLoadingProducts] = useState(true);
  const [error, setError] = useState(null);

  const API_URL = 'http://localhost:8000/products'; // Ensure this matches your JSON Server port

  // Fetch Products on Initial Load
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await axios.get(API_URL);
        
        // Transform data: Add 'originalStock' (DB value) and 'currentStock' (UI value)
        const initialProducts = response.data.map(p => ({
          ...p,
          originalStock: Number(p.stock), 
          currentStock: Number(p.stock)   
        }));
        
        setProducts(initialProducts);
      } catch (err) {
        setError(err.message || "Failed to load products");
      } finally {
        setLoadingProducts(false);
      }
    };

    fetchProducts();
  }, []);

  // Sync Stock whenever Cart Changes
  useEffect(() => {
    localStorage.setItem('shopmanager_cart', JSON.stringify(cartItems));
    
    // Recalculate available stock based on what's in the cart
    setProducts(prevProducts => {
      return prevProducts.map(product => {
        const cartItem = cartItems.find(item => item.id === product.id);
        const reservedQty = cartItem ? cartItem.quantity : 0;
        
        // Available = Original - Reserved
        const available = Math.max(0, product.originalStock - reservedQty);
        
        return {
          ...product,
          currentStock: available
        };
      });
    });
  }, [cartItems]);

  // --- CART ACTIONS ---

  const addToCart = (productToAdd, quantity = 1) => {
    // Find the latest state of the product from global context
    const currentProduct = products.find(p => p.id === productToAdd.id);
    
    if (!currentProduct) {
      alert("Product not found");
      return;
    }

    // Check if we have enough AVAILABLE stock
    if (quantity > currentProduct.currentStock) {
      alert(`Only ${currentProduct.currentStock} items left in stock!`);
      return;
    }

    setCartItems((prev) => {
      const existingItem = prev.find(item => item.id === productToAdd.id);
      if (existingItem) {
        return prev.map(item => 
          item.id === productToAdd.id 
            ? { ...item, quantity: item.quantity + quantity } 
            : item
        );
      } else {
        return [...prev, { ...productToAdd, quantity }];
      }
    });
  };

  const updateQuantity = (productId, newQuantity) => {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    // Validate against ORIGINAL stock limit
    if (newQuantity > product.originalStock) {
       alert(`Cannot exceed total inventory (${product.originalStock})`);
       return;
    }

    setCartItems((prev) => {
      if (newQuantity <= 0) {
        return prev.filter(item => item.id !== productId);
      }
      return prev.map(item =>
        item.id === productId ? { ...item, quantity: newQuantity } : item
      );
    });
  };

  const removeFromCart = (productId) => {
    setCartItems((prev) => prev.filter(item => item.id !== productId));
  };

  const clearCart = () => setCartItems([]);

  // Computed Values
  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  return (
    <CartContext.Provider value={{ 
      cartItems, 
      products,       // Export global products
      loadingProducts,
      error,
      addToCart, 
      updateQuantity, 
      removeFromCart, 
      clearCart, 
      totalItems, 
      totalPrice 
    }}>
      {children}
    </CartContext.Provider>
  );
};