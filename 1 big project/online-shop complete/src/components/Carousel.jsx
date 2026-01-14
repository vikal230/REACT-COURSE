// Homepage banner slider

import { getData } from "../context/DataContext.jsx";
import { useEffect } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Category from "./Category.jsx";
import { Link } from "react-router-dom";

const Carousel = () => {
  const { data, fetchAllProducts } = getData();
  // console.log(data);

  useEffect(() => {
    fetchAllProducts();
  }, []);

  var settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true, //  add
    autoplaySpeed: 1000, //  1 seconds
  };

  return (
    <div>
      {data?.length > 0 && (
        <Slider {...settings} key={data.length}>
          {data?.slice(30, 37)?.map((item, index) => {
            // console.log(item);
            // console.log(item.image);
            return (
              <div
                key={index}
                className="bg-gradient-to-r from-[#232042]
  via-[#423b92] to-[#a7a7bd] -z-10"
              >
                <div className="flex flex-col md:flex-row gap-10 justify-center md:h-[450px] py-30 items-center px-4">
                  <div className="w-1/2">
                    <h2 className="text-3xl font-bold mb-4 text-white">
                      {item.title}
                    </h2>
                    <p className="text-white mb-6">{item.description}</p>

                    <Link
                      to={"/Products"}
                      className="bg-gradient-to-r from-red-500 to-purple-500 text-white px-3 py-2 rounded-md cursor-pointer mt-2"
                    >
                      Shop Now
                    </Link>
                  </div>
                  <div>
                    <img
                      src={item.images[0]}
                      alt={item.title}
                      className="rounded-full w-[400px] hover:scale-105 transition-all shadow-2xl shadow-red-400"
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </Slider>
      )}
      <Category />
    </div>
  );
};

export default Carousel;
