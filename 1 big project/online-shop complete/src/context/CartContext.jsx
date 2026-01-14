// Cart items, add/remove quantity aur total price handle karta hai

import { createContext, useActionState, useContext, useState } from "react";
import { toast } from "react-toastify";

export const CartContext = createContext(null);
export const CartProvider = ({ children }) => {
const [cartItem, setCartItem] = useState([]);

  const addToCart = (Product) => {
    const itemInCart = cartItem.find((item) => item.id === Product.id);
    if (itemInCart) {
      //increase quantity if alerady in cart
      const updatedCart = cartItem.map((item) =>
        item.id === Product.id ? { ...item, quantity: item.quantity + 1 } : item
      );
      setCartItem(updatedCart);
      toast.success("Product Quantity Increase");
    } else {
      // add new item with quanttity 1
      setCartItem([...cartItem, { ...Product, quantity: 1 }]);
      toast.success("Product is Added to Cart!");
    }
  };

  const updateQuantity = (ProductId, action) => {
    const updatedCart = cartItem
      .map((item) => {
        if (item.id === ProductId) {
          let newUnit = item.quantity;
          if (action === "increase") {
            newUnit += 1;
            toast.success("Quantity is Increased!");
          } else if (action === "decrease") {
            newUnit -= 1;
            toast.success("Quantity is Decreased!");
          }
          return newUnit > 0 ? { ...item, quantity: newUnit } : null;
        }
        return item;
      })
      .filter((item) => item != null);

    setCartItem(updatedCart);
  };

  const deleteItem = (ProductId) => {
    setCartItem(cartItem.filter((item) => item.id != ProductId));
    toast.success("Item Removed from Cart Successfully");
  };

  const getTotalPrice = () => {
    return cartItem.reduce((total, item) => {
      return total + item.price * item.quantity;
    }, 0);
  };

  return (
    <CartContext.Provider
      value={{ cartItem, setCartItem, addToCart, updateQuantity, deleteItem,  getTotalPrice}}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  return useContext(CartContext);
};
