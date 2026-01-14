import React from "react";
import { useCart } from "../context/CartContext";
import { RiDeleteBin6Line } from "react-icons/ri";
import Delivery from "../components/Delivery";
import EmptyCart from "../components/EmptyCart"

const Cart = ({ location, getLocation }) => {
  const { cartItem, updateQuantity, deleteItem } = useCart();
  console.log(cartItem);

  return (
    <div className="mt-10 max-w-6xl mx-auto mb-5">
      {cartItem.length > 0 ? (
        <div>
          <h1 className="font-bold text-2xl">My Cart ({cartItem.length})</h1>
          <div>
            <div className="mt-10">
              {cartItem.map((item, index) => {
                return (
                  <div
                    key={index}
                    className="bg-gray-100 p-5 rounded-md flex items-center mt-3 w-full"
                  >
                    <div className="flex items-center gap-4">
                      <img
                        src={item.images?.[0]}
                        alt={item.title}
                        className="w-50 h-50 rounded-md bg-white"
                      />
                      <div>
                        <h1 className=" line-clamp-2">{item.title}</h1>
                        <p className="text-gray-700">{item.description}</p>
                        <h1 className="text-red-500 font-semibold text-lg ">
                          ${item.price}
                        </h1>

                        <div className="bg-gray-400 text-white flex items-center gap-4 p-2 rounded-md font-bold text-lg w-fit">
                          <button
                            onClick={() => updateQuantity(item.id, "decrease")}
                            className="px-3 py-1 bg-white text-red-500 rounded"
                          >
                            -
                          </button>

                          <span className="px-2">{item.quantity}</span>

                          <button
                            onClick={() => updateQuantity(item.id, "increase")}
                            className="px-3 py-1 bg-white text-red-500 rounded items-center"
                          >
                            +
                          </button>
                          <span onClick = {() => deleteItem(item.id)} className="bg-white text-red-500 rounded px-3 py-2">
                            <RiDeleteBin6Line />
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
            <Delivery location={location} getLocation={getLocation} />
          </div>
        </div>
      ) : (
        <div><EmptyCart/></div>
      )}
    </div>
  );
};

export default Cart;
