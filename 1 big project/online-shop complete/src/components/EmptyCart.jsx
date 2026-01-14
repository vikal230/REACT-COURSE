// Cart empty hone par UI show karta hai

import { useNavigate } from "react-router-dom";
const EmptyCart = () => {
  const navigate = useNavigate()
    return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] p-4 text-center">
      {/* 3D-style Icon/Image Container */}
      <div className="relative mb-6">
        <div className="w-48 h-48 bg-gray-100 rounded-full flex items-center justify-center shadow-inner">
          {/* Aap yahan koi bhi 3D cart image ya Lottie animation daal sakte hain */}
          <span className="text-8xl">🛒</span>
        </div>
        {/* Subtle shadow effect */}
        <div className="mt-4 w-32 h-4 bg-gray-200 rounded-[100%] blur-md mx-auto"></div>
      </div>

      {/* Text Content */}
      <h2 className="text-2xl font-bold text-gray-800 mb-2">
        Aapka Cart Khali Hai!
      </h2>
      <p className="text-gray-500 max-w-xs mb-8">
        Lagta hai aapne abhi tak kuch select nahi kiya. Chaliye, kuch behtareen items dhundte hain!
      </p>

      {/* Action Button */}
      <button onClick={() => navigate('/products')} className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-8 rounded-full transition duration-300 shadow-lg transform hover:scale-105">
        Shopping Shuru Karein
      </button>
    </div>
  );
};

export default EmptyCart;