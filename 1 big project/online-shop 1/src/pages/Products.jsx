import React from "react";
import { getData } from "../context/DataContext";
import FilterSection from "./FilterSection";
import ProductCard from "../components/ProductCard";
import { useEffect, useState } from "react";
import Pagination from "../components/Pagination";
import Lotie from "lottie-react";
import nodata from "../assets/nodata.json"


const Products = () => {
  const { data, fetchAllProducts } = getData();
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [brand, setBrand] = useState("All");
  const [priceRange, setPriceRange] = useState([0, 5000]);
  const [page, setPage] = useState(1);

  useEffect(() => {
    fetchAllProducts();
    window.scrollTo(0,0)
  }, []);

  const handleCategoryChange = (e) => {
    setCategory(e.target.value);
    setPage(1)
  };

  const handleBrandChange = (e) => {
    setBrand(e.target.value);
    setPage(1)
  };

  const pagehandler = (selectedPage) => {
    setPage(selectedPage);
  };

  const filterData = data?.filter(
    (item) =>
      item.title.toLowerCase().includes(search.toLowerCase()) &&
      (category === "All" || item.category === category) &&
      (brand === "All" || item.brand === brand) &&
      item.price >= priceRange[0] &&
      item.price <= priceRange[1]
  );

  const dynamicPage = Math.ceil(filterData?.length / 12);

  return (
    <div>
      <div className="max-w-6xl mx-auto px-4 mb-10">
        {data?.length > 0 ? (
          <>
            <div className="flex gap-8">
              <FilterSection
                search={search}
                setSearch={setSearch}
                category={category}
                setCategory={setCategory}
                brand={brand}
                setBrand={setBrand}
                priceRange={priceRange}
                setPriceRange={setPriceRange}
                handleCategoryChange={handleCategoryChange}
                handleBrandChange={handleBrandChange}
              />
              {filterData?.length > 0 ? (
                <div className="flex flex-col justify-center items-center">
                  <div className="grid grid-cols-4 gap-7 mt-10">
                    {filterData
                      ?.slice(page * 12 - 12, page * 12)
                      .map((product, index) => {
                        return (
                          <ProductCard
                            key={index}
                            product={product}
                            dynamicPage={dynamicPage}
                          />
                        );
                      })}
                  </div>
                  <Pagination pagehandler={pagehandler} page={page} />
                </div>
              ) : (
                <div className="flex justify-center items-center md:h-[500px] md:w-[500px] mt-20 ml-50">
               <Lotie animationData={nodata} classID="w-[500px]"/>
                </div>
              )}
            </div>
          </>
        ) : (
          <div>
            <div className="flex items-center justify-center h-[400px]">
              <div className="mx-auto w-full max-w-sm rounded-md border border-blue-300 p-4">
                <div className="flex animate-pulse space-x-4">
                  <div className="size-10 rounded-full bg-gray-200"></div>
                  <div className="flex-1 space-y-6 py-1">
                    <div className="h-2 rounded bg-gray-200"></div>
                    <div className="space-y-3">
                      <div className="grid grid-cols-3 gap-4">
                        <div className="col-span-2 h-2 rounded bg-gray-200"></div>
                        <div className="col-span-1 h-2 rounded bg-gray-200"></div>
                      </div>
                      <div className="h-2 rounded bg-gray-200"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Products;
