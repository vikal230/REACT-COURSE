// Product list layout (grid / list view)

import React from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

const ProductListView = ({ products }) => {
  const navigate = useNavigate();
  const {addToCart} = useCart()

  const originalPrice = Math.round(
    products.price / (1 - products.discountPercentage / 100)
  );

  return (
    <div className="mt-2 rounded-md">
      {/* Container ko flex banaya gaya hai taaki image aur text ek line mein aayein */}
      <div className="bg-[#f3f4f6] flex flex-row gap-6 items-start p-6 rounded-md shadow-sm">
        {/* Left Side Product Image */}
        <div className="flex-shrink-0 bg-white p-2 rounded-md mt-">
          <img
            src={products.images[0]}
            alt={products.title}
            className="md:h-60 md:w-60 h-25 w-25 h-75
             object-contain cursor-pointer"
            onClick={() => navigate(`/products/${products.id}`)}
          />
        </div>

        {/* Right Side Product Details */}
        <div className="flex flex-col gap-2">
          <h2 className="text-lg font-semibold text-gray-800">
            {products.title}
          </h2>

          <p className="text-gray-600 text-sm leading-relaxed max-w-2xl">
            {products.description}
          </p>

          <p className="text-red-500 text-xl font-bold">
            ${products.price}
            <span className="line-through text-gray-500 ml-2">
              ${originalPrice}
            </span>
            <span className="ml-2 bg-yellow-200 px-4 py-1 rounded">
              {products.discountPercentage}% off
            </span>
          </p>
           <button className="bg-red-500 text-white w-40 mt-5 py-2 rounded-md" onClick={() => addToCart(products)}>Add to Cart</button>
        </div>
      </div>
    </div>
  );
};

export default ProductListView;
