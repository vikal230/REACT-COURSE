// Top navigation bar with links & cart icon

import React, { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { MapPin } from "lucide-react";
import { FaCaretDown } from "react-icons/fa";
import { IoCartOutline } from "react-icons/io5";
import {
  SignedIn,
  SignedOut,
  UserButton,
  SignInButton,
} from "@clerk/clerk-react";
import { CgClose } from "react-icons/cg";
import { useCart } from "../context/CartContext";
import { HiMenuAlt3 } from "react-icons/hi";
import { HiMenuAlt1 } from "react-icons/hi";
import ResponsiveMenu from './ResponsiveMenu'
const navbar = ({ location, getLocation, openDropdown, setOpenDropdown }) => {
  const { cartItem } = useCart();
  const [openNav, setOpenNav] = useState(false);

  const toggleDropdown = () => {
    setOpenDropdown(!openDropdown);
  };

  return (
    <div className="bg-white w-full py-3 shadow-2xl px-4 md:px-0">
      <div className="max-w-6xl mx-auto flex justify-between items-center">
        {/* Logo Section */}
        <div className="flex items-center gap-7">
          <Link to={"/"}>
            <h1 className="font-bold text-3xl">
              <span className="text-red-500 font-serif">Z</span>shop
            </h1>
          </Link>

          <div className="md:flex gap-1 cursor-pointer text-gray-700 items-center hidden">
            <MapPin className="text-red-500" />
            <span className="font-semibold">
              <span className="font-semibold">
                {location ? (
                  <div className="-space-y-2">
                    {/* <p>
                      {location.location?.city
                        ? location.location?.city
                        : location.location?.town}{" "}
                      {location.location?.state}
                    </p>
                    <p className="text-sm font-normal">
                      {location.location?.country}
                    </p> */}

                    <p>{location.city}</p>
                    <p>{location.state}</p>
                    <p>{location.country}</p>
                  </div>
                ) : (
                  "Add Address"
                )}
              </span>
            </span>
            <FaCaretDown onClick={toggleDropdown} />

            {openDropdown ? (
              <div className="w-[250px] h-max shadow-2xl z-50 bg-white fixed top-16 left-60 border-2 p-5 border-gray-100 rounded-md">
                <h1 className="font-semibold mb-4 text-xl flex justify-between">
                  {" "}
                  Change Location
                  <span onClick={toggleDropdown}>
                    <CgClose />
                  </span>
                </h1>
                <button
                  onClick={getLocation}
                  className="bg-red-500 text-white px-3 py-1 rounded-md cursor-pointer hover:bg-red-400 "
                >
                  Detect My Location
                </button>
              </div>
            ) : null}
          </div>
        </div>

        {/* {menu section} */}
        <nav className="flex gap-10">
          <ul className="md:flex gap-10 items-center text-xl font-semibold hidden">
            <NavLink
              to={"/"}
              className={
                "hover:border-b-3 transition-all cursor-pointer border-red-400"
              }
            >
              {" "}
              <li>Home</li>
            </NavLink>
            <NavLink
              to={"/Products"}
              className={
                "hover:border-b-3 transition-all cursor-pointer border-red-400"
              }
            >
              {""}
              <li>Products</li>
            </NavLink>
            <NavLink
              to={"/About"}
              className={
                "hover:border-b-3 transition-all cursor-pointer border-red-400"
              }
            >
              {" "}
              <li>About</li>
            </NavLink>
            <NavLink
              to={"/Contact"}
              className={
                "hover:border-b-3 transition-all cursor-pointer border-red-400"
              }
            >
              {" "}
              <li>Contact</li>
            </NavLink>
          </ul>

          <Link
            to={"./Cart"}
            className="relative
        "
          >
            <IoCartOutline className="h-8 w-8" />
            <span className="bg-red-400 px-2 rounded-full absolute -top-2 -right-3 text-white">
              {cartItem.length}
            </span>
          </Link>

          <div className="hidden md:block">
            <SignedOut>
              <SignInButton className="bg-red-500 text-white px-3 py-1 cursor-pointer rounded-md" />
            </SignedOut>
            <SignedIn>
              <UserButton />
            </SignedIn>
          </div>

          {openNav ? (
            <HiMenuAlt3 onClick={() =>setOpenNav(false)} className="w-7 h-7 md:hidden" />
          ) : (
            <HiMenuAlt1 onClick={() => setOpenNav(true)} className="w-7 h-7 md:hidden" />
          )}
        </nav>
      </div>
      <ResponsiveMenu openNav={openNav} setOpenNav={setOpenNav}/>
    </div>
  );
};

export default navbar;