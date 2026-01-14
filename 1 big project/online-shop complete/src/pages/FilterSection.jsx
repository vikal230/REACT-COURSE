// Price, brand aur category filter UI

import React from "react";
import { getData } from "../context/DataContext";
const FilterSection = ({
  search,
  setSearch,
  brand,
  setBrand,
  priceRange,
  setPriceRange,
  category,
  setCategory,
  handleCategoryChange,
  handleBrandChange,
}) => {
  const { categoryOnlyData, brandOnlyData } = getData();

  return (
    <div className="bg-gray-200 mt-10 p-2 rounded-md h-max hidden md:block">
      <input
        type="text"
        placeholder="Search Here"
        onChange={(e) => setSearch(e.target.value)}
        className="bg-white p-2 rounded-md border-gray-400 border-2"
      />
      {/* {Search Items Category} */}
      <h1 className="mt-5 font-semibold text-xl">Category Items</h1>
      <div className="flex flex-col gap-2 mt-3">
        {
          /* Dynamically Category from Data Context */
          [...categoryOnlyData]?.map((item, index) => {
            return (
              <div key={index} className="flex gap-2">
                <input
                  type="checkbox"
                  name={item}
                  checked={category === item}
                  value={item}
                  onChange={handleCategoryChange}
                />
                <button className="cursor-pointer uppercase"> {item}</button>
              </div>
            );
          })
        }
      </div>

      <h1 className="mt-5 font-semibold text-xl">Brand</h1>
      <select
        name=""
        id=""
        className="bg-white w-full p-2 border-gray-200 rounded-md"
        value={brand}
        onChange={handleBrandChange}
      >
        {brandOnlyData?.map((item, index) => {
          return (
            <option className="uppercase" key={index} value={item}>
              {item}
            </option>
          );
        })}
      </select>
      <h1 className="mt-5 font-semibold text-xl">Price Range</h1>
      <div className="flex flex-col gap-2">
        <label htmlFor="">
          price range: ${priceRange[0]} - ${priceRange[1]}
        </label>
        <input
          type="range"
          id=""
          name=""
          min={"0"}
          max={"5000"}
          value={priceRange[1]}
          onChange={(e) =>
            setPriceRange([priceRange[0], Number(e.target.value)])
          }
        />
      </div>

      <button
        className="bg-red-500 rounded-md shadow-2xl w-full mt-5 h-10 text-2xl font-semibold text-white"
        onClick={() => {
          setSearch("");
          setCategory("All");
          setBrand("All");
          setPriceRange([0, 5000]);
        }}
      >
        Reset Filters
      </button>
    </div>
  );
};

export default FilterSection;