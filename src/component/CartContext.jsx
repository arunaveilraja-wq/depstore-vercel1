import React, { createContext, useState, useEffect } from "react";

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  // Load from localStorage if available
  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem("cart");
    return saved ? JSON.parse(saved) : [];
  });

  // Save to localStorage when cart changes
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  // Add to Cart
  const addToCart = (product) => {
    setCart((prevCart) => {
    const existingItem = prevCart.find((item) => item.id === product.id);

    if (existingItem) {
      return prevCart.map((item) =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );
    } else {
      return [...prevCart, { ...product, quantity: 1 }];
    }
  });
}
  const removeFromCart = (id) => 
    setCart(cart.filter((item) => item.id !== id));

  const increaseQuantity =(id) => {
    setCart(
      cart.map((item) =>
      item.id === id? { ...item,quantity:item.quantity +1} : item)
    );
  }
    
  const decreaseQuantity =(id)=> {
    setCart(
      cart.map((item) => item.id === id? { ...item,quantity:item.quantity -1} :item
    ).filter((item) => item.quantity>0)
    );
  }
  const clearCart = () => 
    setCart([]);

  return (
    <CartContext.Provider 
    value={{ cart, addToCart, removeFromCart,
    increaseQuantity,decreaseQuantity, clearCart }}>
      {children}
    </CartContext.Provider>
  );
};
