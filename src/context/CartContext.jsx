import { createContext, useState } from "react";

export const CartContext = createContext();

export function CartProvider({ children }) {
  const [cart, setCart] = useState([]);

  // Agregar producto
  const addItem = (product, quantity) => {
    setCart([
      ...cart,
      {
        ...product,
        quantity,
      },
    ]);
  };

  // Eliminar producto
  const removeItem = (id) => {
    setCart(cart.filter((product) => product.id !== id));
  };

  // Cantidad total
  const getTotalQuantity = () => {
    return cart.reduce((total, product) => total + product.quantity, 0);
  };

  // Total a pagar
  const getTotal = () => {
    return cart.reduce(
      (total, product) => total + product.price * product.quantity,
      0,
    );
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        addItem,
        removeItem,
        getTotal,
        getTotalQuantity,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}
