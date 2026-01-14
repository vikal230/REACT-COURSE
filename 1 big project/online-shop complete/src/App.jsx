// Application routing aur main layout handle karta hai

import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./App.css";
import Home from "./pages/Home";
import Products from "./pages/Products";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Cart from "./pages/Cart";
import Navbar from "./components/Navbar";
import { useState, useEffect } from "react";
import axios from "axios";
import Footer from "./components/Footer.jsx";
import SingalProduct from "./pages/SingalProduct.jsx";
import CategoryProduct from "./pages/CategoryProduct.jsx";
import { useCart } from "./context/CartContext.jsx";
import ProtectedRoute from "./components/protectedRoute.jsx";
// import { ToastContainer } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";

function App() {
  const [location, setLocation] = useState();
  const [openDropdown, setOpenDropdown] = useState(false);
  const { cartItem, setCartItem } = useCart();

  const getLocation = async () => {
    navigator.geolocation.getCurrentPosition(async (position) => {
      const { latitude, longitude } = position.coords;
      // console.log("latitude", latitude);
      // console.log("longitude", longitude);

      // const url = `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${latitude}&longitude=${longitude}&localityLanguage=en`;
      // fetch(url)
      //   .then((res) => res.json())
      //   .then((data) => {
      //     console.log("data", data);
      //   });

      const url = `https://nominatim.openstreetmap.org/reverse?lat=${latitude}&lon=${longitude}&format=json`;
      try {
        const location = await axios.get(url);
        const exatLocation = location.data.address;
        setLocation(exatLocation);
        // console.log("exatLocation", exatLocation);
        setOpenDropdown(false);
      } catch (error) {
        // console.log("error", error);
      }
    });
  };
  useEffect(() => {
    getLocation();
  }, []);
  //load card from local storage on initial render
  useEffect(() => {
    const storedCart = localStorage.getItem("cartItem");
    if (storedCart) {
      setCartItem(JSON.parse(storedCart));
    }
  }, []);
  //save cart to local storage whenever to change
  useEffect(() => {
    localStorage.setItem("cartItem", JSON.stringify(cartItem));
  }, [cartItem]);
  return (
    <>
      <BrowserRouter>
        <Navbar
          location={location}
          getLocation={getLocation}
          openDropdown={openDropdown}
          setOpenDropdown={setOpenDropdown}
        />
        
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/products/:id" element={<SingalProduct />} />
          <Route
            path="/category/:category"
            element={<CategoryProduct />}
          ></Route>
          <Route path="/About" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route
            path="/Cart"
            element={
              <ProtectedRoute>
                {" "}
                <Cart location={location} getLocation={getLocation} />
              </ProtectedRoute>
            }
          />
        </Routes>
        <Footer />
      </BrowserRouter>
    </>
  );
}

export default App;
