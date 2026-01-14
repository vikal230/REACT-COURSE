import React from "react";
import { FcAcceptDatabase } from "react-icons/fc";
import { FcInTransit } from "react-icons/fc";
import { useCart } from "../context/CartContext";
import { FaHandHoldingUsd } from "react-icons/fa";
import { useUser } from "@clerk/clerk-react";
import { useState, useEffect } from "react";

const Delivery = ({ location, getLocation }) => {
  const { cartItem } = useCart();
  const { user } = useUser();

  const [address, setAddress] = useState({
    county: "",
    state: "",
    postcode: "",
    country: "",
  });

  useEffect(() => {
    if (location) {
      setAddress({
        county: location.county || "",
        state: location.state || "",
        postcode: location.postcode || "",
        country: location.country || "",
      });
    }
  }, [location]);

  const totalPrice = cartItem.reduce((total, item) => total + item.price, 0);

  return (
    <div className="grid grid-cols-2 gap-20">
      <div className="bg-gray-100 rounded-md p-7 mt-4 space-y-2">
        <h1 className="text-gray-800 font-bold text-xl">Delivery Info</h1>
        <div className="flex flex-col space-y-1">
          <label htmlFor="">Full Name</label>
          <input
            type="text"
            value={user?.fullName || ""}
            readOnly
            placeholder="Enter Your Name"
            className="p-2 rounded-md"
          />
        </div>
        <div className="flex flex-col space-y-1">
          <label htmlFor="">Address</label>
          <input
            type="text"
            value={address.county}
            onChange={(e) => setAddress({ ...address, county: e.target.value })}
            placeholder="Enter Your Address"
            className="p-2 rounded-md"
          />
        </div>
        <div className="flex w-full gap-5">
          <div className="flex flex-col space-y-1 w-full">
            <label htmlFor="">State</label>
            <input
              type="text"
              value={address.state}
              onChange={(e) =>
                setAddress({ ...address, state: e.target.value })
              }
              readOnly
              placeholder="Enter Your State"
              className="p-2 rounded-md w-full"
            />
          </div>
          <div className="flex flex-col space-y-1 w-full">
            <label htmlFor="">PostCode</label>
            <input
              type="text"
              value={address.postcode}
              onChange={(e) =>
                setAddress({ ...address, postcode: e.target.value })
              }
              readOnly
              placeholder="Enter Your PostCode"
              className="p-2 rounded-md w-full"
            />
          </div>
        </div>

        <div className="flex w-full gap-5">
          <div className="flex flex-col space-y-1 w-full">
            <label htmlFor="">Country</label>
            <input
              type="text"
              value={address.country}
              onChange={(e) =>
                setAddress({ ...address, country: e.target.value })
              }
              placeholder="Enter Your Country"
              className="p-2 rounded-md w-full"
            />
          </div>
          <div className="flex flex-col space-y-1 w-full">
            <label htmlFor="">Phone No.</label>
            <input
              type="text"
              placeholder="Enter Your Phone No."
              className="p-2 rounded-md w-full"
            />
          </div>
        </div>
        <button className="bg-red-500 text-white px-3 py-1 rounded-md mt-3 cursor-pointer">
          submit
        </button>

        <div className="flex items-center justify-center w-full text-gray-700">
          ----------OR----------
        </div>
        <div className="flex justify-center ">
          <button
            onClick={getLocation}
            className="bg-red-500 text-white py-2 px-3 rounded-md"
          >
            Detect Location
          </button>
        </div>
      </div>

      <div className="bg-white border border-gray-100 shadow-xl rounded-md p-7 mt-4 space-y-2 h-max">
        <h1 className="text-gray-800 font-bold text-xl">Bill Details</h1>
        <div className="flex justify-between items-center">
          <h1 className="flex gap-1 items-center text-gray-700">
            <span>
              <FcAcceptDatabase />
            </span>
            Items Total
          </h1>
          <p>${totalPrice}</p>
        </div>
        <div className="flex justify-between items-center">
          <h1 className="flex gap-1 items-center text-gray-700">
            <span>
              <FcInTransit />
            </span>
            Delivery Charge
          </h1>
          <p className="text-red-500 font-semibold">
            <span className="text-gray-600 line-through">$25</span>Free
          </p>
        </div>

        <div className="flex justify-between items-center">
          <h1 className="flex gap-1 items-center text-gray-700">
            <span>
              <FaHandHoldingUsd />
            </span>
            Handling Charge
          </h1>
          <p className="text-red-500 font-semibold">$5</p>
        </div>
        <hr />
        <div className="flex justify-between items-center ">
          <h1 className="font-semibold text-lg ">Grand Total</h1>
          <p className="font-semibold text-lg">${totalPrice + 5}</p>
        </div>
        <div>
          <h1 className="font-semibold text-gray-700 mb-3 mt-7">
            Apply Promo Code
          </h1>
          <div className="flex gap-3">
            <input
              type="text"
              placeholder="Enter Code"
              className="p-2 rounded-md w-full"
            />
            <button className="bg-white text-black border border-gray-200 px-4 cursor-pointer py-1 rounded-md">
              Apply
            </button>
          </div>
        </div>
        <button className="bg-red-500 text-white px-3 py-2 rounded-md w-full">
          Proceed to CheckOut
        </button>
      </div>
    </div>
  );
};

export default Delivery;
