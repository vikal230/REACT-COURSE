// Single product card UI

import React from "react";
import { IoCartOutline } from "react-icons/io5";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
// import Products from "../pages/Products";
// import SingalProduct from "../pages/SingalProduct";

// show the all product in this program products page 
const ProductCard = ({ product }) => {
  const navigate = useNavigate()
  const {addToCart,cartItem} = useCart();
  //  console.log(cartItem)
  // console.log(navigate);
  return (
    <div className="border relative border-gray-100 rounded-2xl cursor-pointer hover:shadow-2xl hover:scale-105 transition-all p-2 h-max">
      <img
        src={product.images[0]}
        className="w-full h-48 object-contain bg-gray-100 rounded-xl"
      onClick={() => navigate(`/products/${product.id}`)}
      
      />

      <h1 className="line-clamp-2 h-12 font-semibold p-1 font-semibold ">
        {product.title}
      </h1>

      <p className="text-sm text-gray-500 line-clamp-2 px-1 mb-2">
        {product.description}
      </p>

      <p className="my-1 text-lg text-gray-800 font-bold">${product.price}</p>

      <button onClick={() => addToCart(product)} className="bg-red-500 px-3 py-2 text-lg rounded-md text-white w-full cursor-pointer flex gap-2 items-center font-semibold justify-center">
        <IoCartOutline className="w-6 h-6" />
        Add to Cart
      </button>
    </div>
  );
};

export default ProductCard;