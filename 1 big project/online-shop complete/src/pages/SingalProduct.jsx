// Single product details aur Add to Cart

import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Breadcrums from "../components/Breadcrums";
import axios from "axios";
import { IoCartOutline } from "react-icons/io5";
import { useCart } from "../context/CartContext";

// check only single product at a time use of this program

const SingalProduct = () => {
  const [SingalProduct, SetSingalProduct] = useState();
  const params = useParams();
  // console.log(params);
  const { addToCart } = useCart();

  const [qty, setQty] = useState(1);
  const getSingalProduct = async () => {
    try {
      const res = await axios.get(
        `https://dummyjson.com/products/${params.id}`
      );
      // const product = res.data.product;
      SetSingalProduct(res.data);
    } catch (error) {
      console.log("error: ", error);
    }
  };

  useEffect(() => {
    getSingalProduct();
  }, []);

  const originalPrice = SingalProduct
    ? Math.round(
        SingalProduct.price +
          (SingalProduct.price * SingalProduct.discountPercentage) / 100
      )
    : 0;

  // console.log(originalPrice);
  return (
    <div>
      <>
        {SingalProduct ? (
          <div className="px-4 pb-4 md:px-0">
            <Breadcrums
              title={SingalProduct.title}
              description={SingalProduct.description}
            />
            <div className="max-w-6xl mx-auto md:p-6 grid grid-cols-1 md:grid-cols-2 gap-10">
              {/* product images */}
              <div className="w-full">
                <img
                  src={SingalProduct.images}
                  alt={SingalProduct.title}
                  className="rounded-2xl w-fullobject-cover"
                />
              </div>
              {/* product details */}
              <div className="flex flex-col gap-6">
                <h1 className="md:text-4xl text-5xl font-bold text-gray-800">
                  {SingalProduct.title}
                </h1>
                <div className="text-gray-700">
                  {/* {SingalProduct.brand?.toUpperCase()} /{" "}
                  {SingalProduct.category?.toUpperCase()} /{" "}
                  {SingalProduct.model} */}
                  <p className="text-red-500 font-bold">
                    ${SingalProduct.price}{" "}
                    <span className="line-through text-gray-700">
                      ${originalPrice}
                    </span>
                    <span className="ml-2 bg-yellow-400 px-2 py-1 rounded">
                      {SingalProduct.discountPercentage}% OFF
                    </span>
                  </p>
                </div>
                <p>{SingalProduct.description}</p>

                {/* quantity selecter */}
                <div className="flex items-center gap-4">
                  <label
                    htmlFor=""
                    className="text-sm font-medium text-gray-700"
                  >
                    Quantity:
                  </label>
                  <input
                    type="number"
                    min={1}
                    value={qty}
                    onChange={(e) => setQty(e.target.value)}
                    className="w-20 border border-gray-300 rounded-lg px-3 py-1"
                  />
                </div>

                <div className="flex gap-4 mt-4">
                  <button
                    className="px-6 flex gap-2 py-2 text-lg bg-red-500 text-white rounded-md"
                    onClick={() => addToCart(SingalProduct)}
                  >
                    <IoCartOutline className="w-6 h-7" />
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div>
            <div className="flex items-center justify-center h-[400px]">
              <div class="mx-auto w-full max-w-sm rounded-md border border-blue-300 p-4">
                <div class="flex animate-pulse space-x-4">
                  <div class="size-10 rounded-full bg-gray-200"></div>
                  <div class="flex-1 space-y-6 py-1">
                    <div class="h-2 rounded bg-gray-200"></div>
                    <div class="space-y-3">
                      <div class="grid grid-cols-3 gap-4">
                        <div class="col-span-2 h-2 rounded bg-gray-200"></div>
                        <div class="col-span-1 h-2 rounded bg-gray-200"></div>
                      </div>
                      <div class="h-2 rounded bg-gray-200"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </>
    </div>
  );
};

export default SingalProduct;
