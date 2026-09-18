import React, { useEffect, useState } from "react";
import Slider from "react-slick";
import axios from "axios";
import { Link } from "react-router-dom";
import { FaChevronRight } from "react-icons/fa";
import { useTranslation } from "../Context/LanguageContext";

export default function BrandsSlider() {
  const [brands, setBrands] = useState([]);
  const { t } = useTranslation();

  async function getRecentbrands() {
    try {
      let { data } = await axios.get(
        "https://ecommerce.routemisr.com/api/v1/brands"
      );
      setBrands(data.data);
    } catch (err) {
      console.error("Error fetching brands slider:", err);
    }
  }

  useEffect(() => {
    getRecentbrands();
  }, []);

  const settings = {
    dots: false,
    infinite: true,
    speed: 1500,
    slidesToShow: 6,
    slidesToScroll: 2,
    arrows: false,
    autoplay: true,
    autoplaySpeed: 2500,
    pauseOnHover: true,
    responsive: [
      {
        breakpoint: 1280,
        settings: {
          slidesToShow: 5,
          slidesToScroll: 2,
        },
      },
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 4,
          slidesToScroll: 2,
        },
      },
      {
        breakpoint: 640,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 440,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
        },
      },
    ],
  };

  return (
    <div className="my-10">
      <div className="flex items-center justify-between mb-4 border-b border-gray-100 pb-3">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-gray-900">
            {t("brandPartners")}
          </h2>
          <p className="text-xs sm:text-sm text-gray-500 mt-0.5">
            {t("brandPartnersSub")}
          </p>
        </div>
        <Link
          to="/brands"
          className="text-xs sm:text-sm font-semibold text-green-600 hover:text-green-700 flex items-center gap-1 group"
        >
          <span>{t("viewAll")}</span>
          <FaChevronRight className="text-[10px] rtl:rotate-180 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5 transition-transform" />
        </Link>
      </div>

      <Slider {...settings} className="brand-slider -mx-2">
        {brands?.map((brand) => (
          <div key={brand._id} className="px-2 py-2">
            <Link
              to={`/brandsItem/${brand._id}`}
              className="group block bg-white rounded-2xl p-4 border border-gray-100 shadow-sm hover:shadow-lg hover:border-green-200 transition-all duration-300 text-center"
            >
              <div className="w-full h-20 sm:h-24 flex items-center justify-center p-2 bg-gray-50/50 rounded-xl group-hover:bg-gray-50 transition-colors">
                <img
                  src={brand.image}
                  className="max-w-full max-h-full object-contain group-hover:scale-105 transition-transform duration-300"
                  alt={brand.name}
                  loading="lazy"
                />
              </div>
              <p className="text-xs font-semibold text-gray-700 mt-2 line-clamp-1 group-hover:text-green-600 transition-colors">
                {brand.name}
              </p>
            </Link>
          </div>
        ))}
      </Slider>
    </div>
  );
}

