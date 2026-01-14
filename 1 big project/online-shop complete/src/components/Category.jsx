// Category cards / buttons display

import { useEffect } from "react";
import { getData } from "../context/DataContext.jsx";
import { useNavigate } from "react-router-dom";

function Category() {
  // const { categoryOnlyData } = getData();
  const {data} = getData() 
   const getUniqueCategories = (data, property) => {
    let newVal = data?.map((currElem) => {
      return currElem[property];
    });
    return [...new Set(newVal)];
  };
  const categoryOnlyData = getUniqueCategories(data, "category");

  const navigate = useNavigate();

  return (
    <div className="bg-[#101829]">
      {/* <div className="max-w-7xl mx-auto flex gap-2 grid-cols-2 items-center justify-around py-7 px-4"> */}
      <div className="max-w-7xl mx-auto flex flex-wrap gap-3 items-center justify-center py-7 px-4">
        {[...categoryOnlyData]?.map((item, index) => {
          return (
            <div key={index}>
              <button
                key={index}
                onClick={() => navigate(`/category/${item}`)}
                className="text-center bg-gradient-to-br from-purple-600 via-pink-400 to-orange-400 
                   text-black font-bold py-2 px-1 rounded-lg shadow-[0_0_10px_rgba(236,72,153,0.5)] 
                   hover:shadow-[0_0_20px_rgba(236,72,153,0.8)] hover:scale-110 
                   transition-all duration-300 text-[11px] uppercase tracking-tighter whitespace-nowrap"
              >
                {item}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default Category;
