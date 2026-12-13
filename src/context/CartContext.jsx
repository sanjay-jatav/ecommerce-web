import React, { createContext, useState, useEffect, useContext } from 'react';
import API from '../api/axios';
import { AuthContext } from './AuthContext';

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const { user } = useContext(AuthContext);
  const [cartItems, setCartItems] = useState([]);
  const [total, setTotal] = useState(0);

  const fetchCart = async () => {
    if (!user) {
      setCartItems([]);
      setTotal(0);
      return;
    }
    try {
      const res = await API.get('/cart');
      setCartItems(res.data.cartItems || []);
      setTotal(res.data.total || 0);
    } catch (err) {
      console.error('Failed to fetch cart', err);
    }
  };

  useEffect(() => {
    fetchCart();
  }, [user]);

  const addToCart = async (productId, quantity = 1) => {
    await API.post('/cart', { productId, quantity });
    await fetchCart();
  };

  const updateQuantity = async (cartItemId, quantity) => {
    await API.put(`/cart/${cartItemId}`, { quantity });
    await fetchCart();
  };

  const removeFromCart = async (cartItemId) => {
    await API.delete(`/cart/${cartItemId}`);
    await fetchCart();
  };

  const clearCartState = () => {
    setCartItems([]);
    setTotal(0);
  };

  return (
    <CartContext.Provider value={{ cartItems, total, addToCart, updateQuantity, removeFromCart, fetchCart, clearCartState }}>
      {children}
    </CartContext.Provider>
  );
};
