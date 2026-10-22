import { createContext, useContext, useEffect, useState } from "react";
import { addItem, changeQty, readCart, removeItem, summarize, writeCart } from "../lib/cart";

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [items, setItems] = useState(readCart);

  useEffect(() => {
    writeCart(items);
  }, [items]);

  const value = {
    items,
    ...summarize(items),
    addItem: (dish) => setItems((current) => addItem(current, dish)),
    updateQty: (id, qty) => setItems((current) => changeQty(current, id, qty)),
    removeItem: (id) => setItems((current) => removeItem(current, id)),
    clear: () => setItems([]),
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used within CartProvider");
  return context;
}
