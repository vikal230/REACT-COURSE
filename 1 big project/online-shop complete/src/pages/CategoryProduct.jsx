// Category ke according products show karta hai

import axios from "axios";
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import ProductListView from "../components/ProductListView";
import { Link } from "react-router-dom";
import { FcPrevious } from "react-icons/fc";

const CategoryProduct = () => {
  const [searchData, SetSearchData] = useState([]);
  const params = useParams();
  const category = params.category;
  // console.log(category);

  const getFilterData = async () => {
    try {
      const res = await axios.get(
        `https://dummyjson.com/products/category/${params.category}`
      );
      // const data = res.data.products;
      SetSearchData(res.data.products);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getFilterData();
  }, []);
  return (
    <div>
      {searchData.length > 0 ? (
        <div className="max-w-6xl mx-auto mt-10 mb-10 px-4">
          <Link to={'/'} className="bg-gray-400 px-5 py-3 w-20 rounded-md cursor-pointer flex gap-1 items-center">
           <FcPrevious />
          </Link>
          
          {searchData.map((products, index) => {
            return <ProductListView key={index} products={products} />;
          })}
        </div>
      ) : (
        <div className="min-h-[60vh] flex items-center justify-center">
          <div className="w-[420px] p-6 rounded-xl border border-blue-200 bg-white shadow-sm">
            <div className="flex gap-4 animate-pulse">
              {/* Image circle */}
              <div className="w-14 h-14 rounded-full bg-gray-200"></div>

              {/* Text lines */}
              <div className="flex-1 space-y-3">
                <div className="h-4 w-3/4 bg-gray-200 rounded"></div>
                <div className="h-3 w-full bg-gray-200 rounded"></div>
                <div className="h-3 w-2/3 bg-gray-200 rounded"></div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CategoryProduct;
