// Product data, category, brand aur filter logic manage karta hai

import React from 'react';
import axios from 'axios';
import { createContext, useState } from 'react';
import { useContext } from 'react';

export const DataContext = createContext(null);
export const DataProvider = ({ children }) => {
  const [data, setData] = useState([]);

   const fetchAllProducts = async () => {
    try {
      // const res = await axios.get('https://fakestoreapi.com/products')
      const res = await axios.get('https://dummyjson.com/products?limit=200')
      setData(res);
      const productsData = res.data.products;
      setData(productsData);
    } catch (error) {
      console.log("error while fetching products", error);
    }
  };

  const getUniqueCategories = (data, property) => {
    let newVal = data?.map((currElem) => {
      return currElem[property];
    });
    return ['All', ...new Set(newVal)];
  };
  const categoryOnlyData = getUniqueCategories(data, "category");
  const brandOnlyData = getUniqueCategories(data, "brand");
  
  return (
    <DataContext.Provider value={{ data, setData, fetchAllProducts, categoryOnlyData, brandOnlyData }}>
      {children}
    </DataContext.Provider>
  );
};

export default DataProvider;

export const getData = () => 
   useContext(DataContext); 
