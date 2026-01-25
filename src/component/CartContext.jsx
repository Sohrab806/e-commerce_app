import { createContext, useContext, useState } from "react";

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartOpen, setCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState([]);

  const addToCart = (product) => {
    setCartItems((prev) => {
      const exist = prev.find((p) => p._id === product._id);
      if (exist) {
        return prev.map((p) =>
          p._id === product._id ? { ...p, qty: p.qty + 1 } : p
        );
      }
      return [...prev, { ...product, qty: 1 }];
    });
    setCartOpen(true); // 👉 open cart when product selected
  };

  const removeFromCart = (id) => {
    setCartItems((prev) => prev.filter((p) => p._id !== id));
  };
   

const deductFromCart = (item) => {
  setCartItems((prev) => {
    return prev
      .map((p) =>
        p._id === item._id ? { ...p, qty: p.qty - 1 } : p
      )
      .filter((p) => p.qty > 0); // remove if qty is 0
  });
};


  return (
    <CartContext.Provider
      value={{ deductFromCart, cartOpen, setCartOpen, cartItems, addToCart, removeFromCart }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
