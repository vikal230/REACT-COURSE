// Cart items, quantity update aur checkout UI

import React from "react";
import { useCart } from "../context/CartContext";
import { RiDeleteBin6Line } from "react-icons/ri";
import Delivery from "../components/Delivery";
import EmptyCart from "../components/EmptyCart";

const Cart = ({ location, getLocation }) => {
  const { cartItem, updateQuantity, deleteItem } = useCart();

  return (
    <div className="mt-10 max-w-6xl mx-auto mb-5 px-3 overflow-x-hidden">
      {cartItem.length > 0 ? (
        <div>
          <h1 className="font-bold text-2xl">My Cart ({cartItem.length})</h1>

          {/* CART ITEMS */}
          <div className="mt-8 space-y-4">
            {cartItem.map((item, index) => (
              <div
                key={index}
                className="bg-gray-100 p-4 rounded-md flex flex-col md:flex-row gap-4 w-full"
              >
                {/* IMAGE */}
                <div className="flex justify-center md:justify-start">
                  <img
                    src={item.images?.[0]}
                    alt={item.title}
                    className="w-[150px] h-auto rounded-md bg-white"
                  />
                </div>

                {/* DETAILS */}
                <div className="flex-1 w-full">
                  <h1 className="text-xl md:text-3xl md:w-[300px] md:line-clamp-2">
                    {item.title}
                  </h1>

                  <p className="text-gray-700 text-sm md:text-base line-clamp-3 mt-1">
                    {item.description}
                  </p>

                  <h1 className="text-red-500 font-semibold text-lg mt-2">
                    ${item.price}
                  </h1>

                  {/* QUANTITY + DELETE */}
                  <div className="bg-gray-400 text-white flex items-center gap-3 p-2 rounded-md font-bold text-base md:text-lg w-fit mt-3">
                    <button
                      onClick={() => updateQuantity(item.id, "decrease")}
                      className="px-3 py-1 bg-white text-red-500 rounded"
                    >
                      -
                    </button>

                    <span className="px-2">{item.quantity}</span>

                    <button
                      onClick={() => updateQuantity(item.id, "increase")}
                      className="px-3 py-1 bg-white text-red-500 rounded"
                    >
                      +
                    </button>

                    <button
                      onClick={() => deleteItem(item.id)}
                      className="bg-white text-red-500 rounded px-3 py-2"
                    >
                      <RiDeleteBin6Line />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* DELIVERY + BILL */}
          <Delivery location={location} getLocation={getLocation} />
        </div>
      ) : (
        <EmptyCart />
      )}
    </div>
  );
};

export default Cart;
